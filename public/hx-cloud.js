// HX.PROTOTYPE — persistencia en la nube (Firebase Auth + Firestore).
// Dos modos sin romperse:
//  - Sin config (window.HX_FIREBASE_CONFIG = null): modo local actual.
//  - Con config: Auth (Google + correo) y Firestore como fuente de verdad,
//    accesible desde cualquier dispositivo. Ver docs/FIREBASE.md.
//
// Modelo Firestore:
//  users/{uid}                 privado: perfil, alergias, entrevista, staff
//  allies/{uid}                ficha pública: nombre, menú, tieneLineaActiva
//  allies/{uid}/private/staff  correos staff (solo dueño/admin, etapa 5)
//  allies/{uid}/lines/{cat}    línea de verificación (pública solo ACTIVE)
//  allies/{uid}/services/{id}  servicio (público solo ACTIVE)
//  allies/{uid}/media/{id}     una foto por documento (límite 1 MiB/doc)
//  passes/{folio}              pase QR (explorador crea; dueño/staff marca usado)
//  allies/{uid}/reviews/{folio} reseña verificada (solo pase usado del explorador)
//  admins/{uid}                solo consola; habilita el panel One By Pro
//  audit/{id}                  solo admin
//  trips/{id}                  viaje HYPE TAXI en tiempo real
//  allies/{uid}/fleetWorkers/{email} trabajador legacy/compatibilidad
//  staffInvites/{sha256(token)} invitación compartible de un solo uso
//  staffInvites/{id}/private/secret contacto exacto + hash del código
//  staffInviteCodes/{sha256(código)} alias para entrar con código corto
//  staffMemberships/{inviteId} membresía aceptada vinculada a uid/correo
//  allies/{uid}/staffAccess/{staffUid} resumen determinista para reglas
//  users/{uid}/devices/{id}    token FCM privado del dispositivo
//  funnelEvents/{id}           embudo sin datos sensibles
//  tripEvents/{id}             QR/no-show/calificación auditables
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXCloud = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const ACTIVE = 'ACTIVE';
  const MAX_DOC_BYTES = 900000; // Firestore: 1 MiB por documento
  const PUBLIC_ANSWER_KEYS = ['serviceName', 'businessName', 'brand', 'schedule', 'scheduleDays', 'scheduleFrom', 'scheduleTo', 'schedule24Confirmed', 'dock', 'zone', 'venue', 'capacity', 'pinLat', 'pinLng', 'boardingPoints'];

  const clone = (v) => JSON.parse(JSON.stringify(v == null ? null : v));
  const byteLen = (v) => {
    const s = typeof v === 'string' ? v : JSON.stringify(v || '');
    return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s).length : s.length;
  };
  const isDataImage = (s) => typeof s === 'string' && s.startsWith('data:image/');
  const isBlobUrl = (s) => typeof s === 'string' && s.startsWith('blob:');

  // Solo campos públicos del abordaje: id, nombre, zona y coordenadas.
  // Cualquier campo extra que venga en un documento viejo no se republica.
  function sanitizeBoardingPoints(points) {
    if (!Array.isArray(points)) return [];
    return points.slice(0, 2).map((point, i) => {
      const p = point || {};
      const label = String(p.label || p.name || '').trim().slice(0, 160);
      const lat = p.lat != null && p.lat !== '' && Number.isFinite(Number(p.lat)) ? Number(p.lat) : null;
      const lng = p.lng != null && p.lng !== '' && Number.isFinite(Number(p.lng)) ? Number(p.lng) : null;
      const valid = lat != null && lng != null && lat !== 0 && lng !== 0
        && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
      return {
        id: i === 0 ? 'boarding-1' : 'boarding-2',
        label,
        name: label,
        zone: String(p.zone || '').trim().slice(0, 120),
        lat: valid ? lat : null,
        lng: valid ? lng : null
      };
    });
  }
  function boardingCompleteness(points) {
    return sanitizeBoardingPoints(points)
      .filter(p => p.label.length >= 2 && p.lat != null && p.lng != null).length;
  }
  function sanitizePassBoarding(pass) {
    const p = { ...(pass || {}) };
    const point = p.boardingPoint ? sanitizeBoardingPoints([p.boardingPoint])[0] : null;
    const hasPoint = point && (point.label || point.lat != null);
    p.boardingPoint = hasPoint ? {
      ...point,
      id: p.boardingPointId === 'boarding-2' ? 'boarding-2' : 'boarding-1'
    } : null;
    p.boardingPointId = p.boardingPoint ? p.boardingPoint.id : String(p.boardingPointId || '');
    p.boardingPointLabel = String(p.boardingPointLabel || (p.boardingPoint ? p.boardingPoint.label : '')).slice(0, 160);
    p.boardingPointZone = String(p.boardingPointZone || (p.boardingPoint ? p.boardingPoint.zone : '')).slice(0, 120);
    p.boardingPointLat = p.boardingPoint ? p.boardingPoint.lat : null;
    p.boardingPointLng = p.boardingPoint ? p.boardingPoint.lng : null;
    return p;
  }

  // ---------- Mapeo puro cuenta local <-> documentos nube ----------
  // Nunca sube passwordHash. Los videos blob: viven solo en la sesión del
  // dispositivo (Storage es el siguiente paso); se reportan en droppedMedia.
  function accountToCloudDocs(account, opts) {
    const o = opts || {};
    const acc = clone(account) || {};
    const uid = o.uid || acc.id;
    const droppedMedia = [];
    const interview = {};
    const lines = {};
    for (const line of Object.values(acc.lines || {})) {
      if (line.answers && Array.isArray(line.answers.boardingPoints)) {
        line.answers.boardingPoints = sanitizeBoardingPoints(line.answers.boardingPoints);
      }
      interview[line.categoryId] = { answers: line.answers || {}, evidence: line.evidence || {},
        evidenceFiles: line.evidenceFiles || {} };
      const answersPublic = {};
      for (const k of PUBLIC_ANSWER_KEYS) {
        if (!line.answers || !line.answers[k]) continue;
        answersPublic[k] = k === 'boardingPoints'
          ? sanitizeBoardingPoints(line.answers[k]) : line.answers[k];
      }
      lines[line.categoryId] = {
        categoryId: line.categoryId,
        status: line.status || 'DRAFT',
        submittedAt: line.submittedAt || '',
        activatedAt: line.activatedAt || '',
        declineReason: line.declineReason || '',
        commissionPct: line.commissionPct != null ? line.commissionPct : null,
        answersUpdatedAt: line.answersUpdatedAt || '',
        answersPublic
      };
    }
    const mediaDocs = [];
    for (const [categoryId, list] of Object.entries(acc.media || {})) {
      for (const m of list || []) {
        const src = m.url || m.src || m.dataUrl || '';
        const kind = m.kind === 'video' ? 'video' : 'image';
        if (isBlobUrl(src) || !src) { droppedMedia.push(m.id || m.name || categoryId); continue; }
        if (isDataImage(src) && byteLen(src) > MAX_DOC_BYTES) { droppedMedia.push(m.id || m.name); continue; }
        if (!isDataImage(src) && !/^https?:\/\//.test(src)) { droppedMedia.push(m.id || m.name || categoryId); continue; }
        mediaDocs.push({ id: m.id, categoryId, serviceId: '', kind,
          name: m.name || (kind === 'video' ? 'video.mp4' : 'foto.jpg'),
          dataUrl: isDataImage(src) ? src : '', url: /^https?:\/\//.test(src) ? src : '',
          path: m.path || '', cover: !!m.cover });
      }
    }
    const services = {};
    for (const svc of acc.services || []) {
      const mediaIds = [];
      (svc.media || []).forEach((m, i) => {
        const src = m.url || m.src || '';
        const kind = m.kind === 'video' ? 'video' : 'image';
        if (isBlobUrl(src) || !src) { droppedMedia.push(svc.id + ':' + kind); return; }
        if (isDataImage(src)) {
          if (byteLen(src) > MAX_DOC_BYTES) { droppedMedia.push(svc.id + ':' + i); return; }
          const id = svc.id + '-media-' + i;
          mediaDocs.push({ id, categoryId: svc.categoryId, serviceId: svc.id, kind: 'image',
            name: m.name || 'foto.jpg', dataUrl: src, url: '', path: m.path || '', cover: i === 0 });
          mediaIds.push(id);
        } else if (/^https?:\/\//.test(src)) {
          const id = svc.id + '-media-' + i;
          mediaDocs.push({ id, categoryId: svc.categoryId, serviceId: svc.id, kind,
            name: m.name || (kind === 'video' ? 'video.mp4' : 'foto.jpg'),
            dataUrl: '', url: src, path: m.path || '', cover: i === 0 });
          mediaIds.push(id);
        }
      });
      const { media, ...rest } = svc;
      services[svc.id] = { ...rest, boardingPoints: sanitizeBoardingPoints(rest.boardingPoints),
        ownerId: uid, mediaIds };
    }
    const profile = { ...(acc.profile || {}) };
    if (profile.photo && byteLen(profile.photo) > MAX_DOC_BYTES) { droppedMedia.push('profile-photo'); profile.photo = ''; }
    const tieneLineaActiva = Object.values(lines).some(l => l.status === ACTIVE)
      || Object.values(services).some(s => s.status === ACTIVE);
    const staffMemberships = (acc.staffMemberships || []).filter(m => m && m.ownerUid === uid);
    const activeMemberships = staffMemberships.filter(m => m.status === 'active' && m.active !== false);
    const legacyActiveStaff = (acc.staff || []).filter(st => st.active !== false && st.status !== 'revoked');
    const staffEmailSet = new Set([
      ...legacyActiveStaff.map(st => String(st.email || '').toLowerCase()).filter(Boolean),
      ...activeMemberships.map(m => String(m.staffEmail || '').toLowerCase()).filter(Boolean)
    ]);
    const scanStaffEmailSet = new Set([
      ...legacyActiveStaff.filter(st => (st.role || 'staff-escaneo') === 'staff-escaneo')
        .map(st => String(st.email || '').toLowerCase()).filter(Boolean),
      ...activeMemberships.filter(m => m.role === 'staff-escaneo')
        .map(m => String(m.staffEmail || '').toLowerCase()).filter(Boolean)
    ]);
    const fleetWorkerByEmail = new Map();
    for (const st of acc.staff || []) {
      if (!st.email) continue;
      const email = String(st.email).toLowerCase();
      fleetWorkerByEmail.set(email, {
        id: email, ownerUid: uid, ownerName: acc.name || '', businessName: acc.name || '',
        email, name: st.name || '', role: st.role || 'staff-escaneo',
        scopeType: st.scopeType || 'all', categoryId: st.categoryId || '',
        categoryTitle: st.categoryTitle || '', serviceId: st.serviceId || '',
        serviceName: st.serviceName || '', serviceType: st.serviceType || 'HYPE GO',
        unitId: st.unitId || '', vehicle: st.vehicle || '', plates: st.plates || '',
        active: st.active !== false && st.status !== 'revoked',
        status: st.status || (st.active === false ? 'paused' : 'active'),
        legacyStaffId: st.id || '', updatedAt: o.now || new Date().toISOString()
      });
    }
    for (const m of staffMemberships) {
      if (!m.staffEmail) continue;
      const email = String(m.staffEmail).toLowerCase();
      fleetWorkerByEmail.set(email, {
        id: email, ownerUid: uid, ownerName: m.ownerName || acc.name || '',
        businessName: m.businessName || acc.name || '', email,
        name: m.staffName || '', role: m.role || 'staff-escaneo',
        scopeType: m.scopeType || 'all', categoryId: m.categoryId || '',
        categoryTitle: m.categoryTitle || '', serviceId: m.serviceId || '',
        serviceName: m.serviceName || '', serviceType: m.serviceType || 'HYPE GO',
        unitId: m.unitId || '', vehicle: m.vehicle || '', plates: m.plates || '',
        active: m.status === 'active' && m.active !== false,
        status: m.status || 'active', staffUid: m.staffUid || '',
        membershipId: m.id || m.inviteId || '', legacyStaffId: m.legacyStaffId || '',
        lastAccessAt: m.lastAccessAt || 0, updatedAt: o.now || new Date().toISOString()
      });
    }
    return {
      uid,
      user: {
        name: acc.name || '', email: acc.email || '', whatsapp: acc.whatsapp || '',
        profile, staff: acc.staff || [], audit: acc.audit || [], dataRequests: acc.dataRequests || [], interview,
        favorites: acc.favorites || [], driverProfile: acc.driverProfile || {},
        payoutSchedule: acc.payoutSchedule || '',
        menuItems: (acc.menuItems || []).map(m => (m.photo && byteLen(m.photo) > MAX_DOC_BYTES) ? { ...m, photo: '' } : m),
        termsVersion: acc.termsVersion || '', termsAcceptedAt: acc.termsAcceptedAt || '',
        marketingOptIn: !!acc.marketingOptIn,
        migratedFromLocalId: o.migratedFromLocalId || acc.migratedFromLocalId || '',
        updatedAt: o.now || new Date().toISOString()
      },
      // Ficha pública (legible sin sesión si hay línea activa): solo
      // oferta. WhatsApp vive en users/{uid} privado y los correos staff
      // en allies/{uid}/private/staff (etapa 5 Ciberseguridad 2026-12-28).
      ally: {
        ownerUid: uid, name: acc.name || '',
        tieneLineaActiva,
        menuItems: (['mesas-clubes','playa-day-pass'].some(id => lines[id] && lines[id].status === ACTIVE)) ? (acc.menuItems || []) : [],
        updatedAt: o.now || new Date().toISOString()
      },
      allyPrivate: {
        ownerUid: uid,
        staffEmails: [...staffEmailSet],
        scanStaffEmails: [...scanStaffEmailSet],
        updatedAt: o.now || new Date().toISOString()
      },
      lines, services, media: mediaDocs,
      fleetWorkers: [...fleetWorkerByEmail.values()],
      staffMemberships,
      passes: (acc.passes || []).map(p => passToCloudDoc(p, acc)),
      reviews: (acc.reviews || []).filter(r => r && r.folio && r.ownerId)
        .map(r => ({ ...r, explorerUid: acc.id })),
      droppedMedia
    };
  }

  function passToCloudDoc(pass, explorerAccount) {
    const p = sanitizePassBoarding(clone(pass) || {});
    return { ...p, explorerUid: p.explorerId, explorerName: (explorerAccount && explorerAccount.name) || p.explorerName || '' };
  }

  function cloudDocsToAccount(uid, docs) {
    const d = docs || {};
    const user = d.user || {};
    const ally = d.ally || {};
    const mediaByService = {};
    const media = {};
    for (const m of d.media || []) {
      if (m.serviceId) {
        (mediaByService[m.serviceId] = mediaByService[m.serviceId] || []).push(m);
      } else {
        (media[m.categoryId] = media[m.categoryId] || []).push({ id: m.id, name: m.name,
          kind: m.kind || 'image', src: m.url || m.dataUrl || '', url: m.url || '',
          path: m.path || '', dataUrl: m.dataUrl || '', cover: !!m.cover });
      }
    }
    const lines = {};
    for (const line of Object.values(d.lines || {})) {
      const priv = (user.interview || {})[line.categoryId] || {};
      const answers = { ...(line.answersPublic || {}), ...(priv.answers || {}) };
      if (Array.isArray(answers.boardingPoints)) {
        answers.boardingPoints = sanitizeBoardingPoints(answers.boardingPoints);
      }
      lines[line.categoryId] = {
        categoryId: line.categoryId, status: line.status || 'DRAFT',
        answers,
        answersUpdatedAt: line.answersUpdatedAt || '',
        evidence: priv.evidence || {}, evidenceFiles: priv.evidenceFiles || {},
        submittedAt: line.submittedAt || '', activatedAt: line.activatedAt || '',
        declineReason: line.declineReason || '',
        commissionPct: line.commissionPct != null ? line.commissionPct : null
      };
    }
    const services = Object.values(d.services || {}).map(svc => {
      const { mediaIds, ...rest } = svc;
      const mediaList = (mediaIds || []).map(id => {
        if (String(id).startsWith('ext:')) return { kind: 'image', src: String(id).slice(4), name: '' };
        const m = (mediaByService[svc.id] || []).find(x => x.id === id);
        return m ? { kind: m.kind || 'image', src: m.url || m.dataUrl || '', url: m.url || '',
          path: m.path || '', name: m.name || '' } : null;
      }).filter(Boolean);
      return { ...rest, boardingPoints: sanitizeBoardingPoints(rest.boardingPoints),
        ownerId: uid, media: mediaList };
    });
    return {
      id: uid,
      name: user.name || ally.name || '',
      email: user.email || '',
      passwordHash: '',
      whatsapp: user.whatsapp || ally.whatsapp || '',
      lines, media, services,
      passes: (d.passes || []).map(p => ({ ...sanitizePassBoarding(p),
        explorerId: p.explorerUid || p.explorerId, _cloudSynced: true })),
      reviews: d.reviews || [],
      _publicReviews: d.publicReviews || [],
      staff: user.staff || [],
      staffMemberships: d.staffMemberships || [],
      _staffMembershipsLoaded: !!d.staffMembershipsLoaded,
      favorites: user.favorites || [], driverProfile: user.driverProfile || {},
      payoutSchedule: user.payoutSchedule || '',
      menuItems: user.menuItems || ally.menuItems || [],
      profile: user.profile || { photo: '', birthday: '', phone: '', allergies: [] },
      termsVersion: user.termsVersion || '',
      termsAcceptedAt: user.termsAcceptedAt || '',
      marketingOptIn: !!user.marketingOptIn,
      audit: user.audit || [], dataRequests: user.dataRequests || [],
      migratedFromLocalId: user.migratedFromLocalId || ''
    };
  }

  // Catálogo público: cuentas parciales solo con oferta ACTIVE. Sin perfil,
  // sin alergias, sin entrevista privada. Lo que no está ACTIVE no entra.
  function catalogAccountsFromDocs(allies) {
    const accounts = [];
    for (const entry of allies || []) {
      const lines = {};
      for (const line of Object.values(entry.lines || {})) {
        if (line.status !== ACTIVE) continue;
        lines[line.categoryId] = {
          categoryId: line.categoryId, status: ACTIVE,
          answers: line.answersPublic || {}, evidence: {},
          submittedAt: line.submittedAt || '', activatedAt: line.activatedAt || '',
          declineReason: '', commissionPct: line.commissionPct != null ? line.commissionPct : null
        };
      }
      const services = Object.values(entry.services || {}).filter(s => s.status === ACTIVE);
      if (!Object.keys(lines).length && !services.length) continue;
      // Ni una ficha heredada filtra datos privados al catálogo público.
      const { whatsapp, staffEmails, scanStaffEmails, ...publicAlly } = entry.ally || {};
      const acc = cloudDocsToAccount(entry.uid, {
        user: { name: publicAlly.name || '', whatsapp: '', menuItems: publicAlly.menuItems || [] },
        ally: publicAlly, lines,
        services: Object.fromEntries(services.map(s => [s.id, s])),
        media: entry.media || [], passes: [], publicReviews: entry.reviews || []
      });
      acc._cloudPartial = true;
      accounts.push(acc);
    }
    return accounts;
  }

  // Migración local -> nube sin duplicar: unión por id/folio. Un pase Usado
  // nunca vuelve a Activo. La nube manda en estado/comisión de lo ya subido;
  // lo local aporta lo que la nube aún no tiene (fotos, servicios, pases).
  function mergeLocalIntoCloud(cloudAccount, localAccount) {
    const cloud = clone(cloudAccount);
    const local = clone(localAccount) || {};
    if (!cloud.name && local.name) cloud.name = local.name;
    if (!cloud.whatsapp && local.whatsapp) cloud.whatsapp = local.whatsapp;
    if (!cloud.termsVersion && local.termsVersion) {
      cloud.termsVersion = local.termsVersion;
      cloud.termsAcceptedAt = local.termsAcceptedAt || '';
      cloud.marketingOptIn = !!local.marketingOptIn;
    }
    cloud.profile = cloud.profile || { photo: '', birthday: '', phone: '', allergies: [] };
    const lp = local.profile || {};
    if (!cloud.profile.photo && lp.photo) cloud.profile.photo = lp.photo;
    if (!cloud.profile.birthday && lp.birthday) cloud.profile.birthday = lp.birthday;
    if (!cloud.profile.phone && lp.phone) cloud.profile.phone = lp.phone;
    if (!(cloud.profile.allergies || []).length && (lp.allergies || []).length) cloud.profile.allergies = lp.allergies.slice();
    if (!(cloud.menuItems || []).length && (local.menuItems || []).length) cloud.menuItems = local.menuItems;
    cloud.favorites = [...new Set([...(cloud.favorites || []), ...(local.favorites || [])])];
    const reqIds = new Set((cloud.dataRequests || []).map(r => r.id));
    cloud.dataRequests = (cloud.dataRequests || []).concat((local.dataRequests || []).filter(r => !reqIds.has(r.id)));
    cloud.driverProfile = { ...(local.driverProfile || {}), ...(cloud.driverProfile || {}) };
    if (!cloud.payoutSchedule && local.payoutSchedule) cloud.payoutSchedule = local.payoutSchedule;
    cloud.lines = cloud.lines || {};
    for (const [cat, line] of Object.entries(local.lines || {})) {
      if (!cloud.lines[cat]) cloud.lines[cat] = { ...line };
      else {
        // Respuestas/evidencia locales completan; estado y comisión: nube.
        // El registro más reciente manda: una edición local de abordaje,
        // nombre o datos no se pierde contra la copia vieja de la nube.
        const localNewer = String(line.answersUpdatedAt || '') > String(cloud.lines[cat].answersUpdatedAt || '');
        cloud.lines[cat].answers = localNewer
          ? { ...(cloud.lines[cat].answers || {}), ...(line.answers || {}) }
          : { ...(line.answers || {}), ...(cloud.lines[cat].answers || {}) };
        if (localNewer) cloud.lines[cat].answersUpdatedAt = line.answersUpdatedAt;
        const localPoints = sanitizeBoardingPoints((line.answers || {}).boardingPoints);
        const cloudPoints = sanitizeBoardingPoints(cloud.lines[cat].answers.boardingPoints);
        cloud.lines[cat].answers.boardingPoints =
          localNewer || boardingCompleteness(localPoints) > boardingCompleteness(cloudPoints) ? localPoints : cloudPoints;
        cloud.lines[cat].evidence = { ...(line.evidence || {}), ...(cloud.lines[cat].evidence || {}) };
        cloud.lines[cat].evidenceFiles = { ...(line.evidenceFiles || {}), ...(cloud.lines[cat].evidenceFiles || {}) };
      }
    }
    cloud.media = cloud.media || {};
    for (const [cat, list] of Object.entries(local.media || {})) {
      const existing = new Set((cloud.media[cat] || []).map(m => m.id));
      cloud.media[cat] = (cloud.media[cat] || []).concat((list || []).filter(m => !existing.has(m.id)));
    }
    const svcIds = new Set((cloud.services || []).map(s => s.id));
    cloud.services = (cloud.services || []).map(svc => {
      const localSvc = (local.services || []).find(s => s.id === svc.id);
      if (!localSvc) return { ...svc, boardingPoints: sanitizeBoardingPoints(svc.boardingPoints) };
      const localPoints = sanitizeBoardingPoints(localSvc.boardingPoints);
      const cloudPoints = sanitizeBoardingPoints(svc.boardingPoints);
      const localNewer = String(localSvc.updatedAt || '') > String(svc.updatedAt || '');
      const mediaByKey = new Map();
      for (const m of [...(svc.media || []), ...(localSvc.media || [])]) {
        const key = m.url || m.src || m.path || m.name;
        if (key && !mediaByKey.has(key)) mediaByKey.set(key, m);
      }
      const base = localNewer ? { ...svc, ...localSvc } : { ...localSvc, ...svc };
      return { ...base, status: svc.status, commissionPct: svc.commissionPct,
        media: [...mediaByKey.values()].slice(0, 6),
        boardingPoints:
        localNewer || boardingCompleteness(localPoints) > boardingCompleteness(cloudPoints) ? localPoints : cloudPoints };
    }).concat(
      (local.services || []).filter(s => !svcIds.has(s.id)).map(s => ({
        ...s, boardingPoints: sanitizeBoardingPoints(s.boardingPoints), ownerId: cloud.id
      })));
    const staffKeys = new Set((cloud.staff || []).map(s => s.id || s.email || s.whatsapp));
    cloud.staff = (cloud.staff || []).concat(
      (local.staff || []).filter(s => !staffKeys.has(s.id || s.email || s.whatsapp)));
    if (!(cloud.staffMemberships || []).length && (local.staffMemberships || []).length) {
      cloud.staffMemberships = local.staffMemberships;
    }
    cloud.passes = mergePasses(cloud.passes || [], local.passes || [], cloud.id);
    const reviewByFolio = new Map();
    for (const r of [...(local.reviews || []), ...(cloud.reviews || [])])
      if (r && r.folio) reviewByFolio.set(r.folio, r);
    cloud.reviews = [...reviewByFolio.values()];
    const auditKeys = new Set((cloud.audit || []).map(a => a.at + a.categoryId + a.decision));
    cloud.audit = (cloud.audit || []).concat(
      (local.audit || []).filter(a => !auditKeys.has(a.at + a.categoryId + a.decision)));
    return cloud;
  }

  function mergePasses(cloudPasses, localPasses, explorerUid) {
    const byFolio = new Map();
    for (const p of localPasses || []) byFolio.set(p.folio, { ...p, explorerId: explorerUid || p.explorerId });
    for (const p of cloudPasses || []) {
      const prev = byFolio.get(p.folio);
      const merged = sanitizePassBoarding({ ...(prev || {}), ...p,
        boardingPoint: p.boardingPoint || (prev && prev.boardingPoint) || null,
        boardingPointId: p.boardingPointId || (prev && prev.boardingPointId) || '',
        boardingPointLabel: p.boardingPointLabel || (prev && prev.boardingPointLabel) || '',
        boardingPointZone: p.boardingPointZone || (prev && prev.boardingPointZone) || '' });
      if ((prev && prev.status === 'Usado') || p.status === 'Usado') {
        merged.status = 'Usado';
        merged.usedAt = p.usedAt || (prev && prev.usedAt) || '';
      }
      byFolio.set(p.folio, merged);
    }
    return [...byFolio.values()];
  }


  // Primera subida de una cuenta local: nadie se autoactiva ni se fija
  // comisión en la nube. Lo que en local estaba ACTIVE y en la nube aún no,
  // entra PENDING_REVIEW para que One By Pro lo reactive una vez; la
  // comisión manual local se descarta (la fija admin en la nube).
  function prepareForFirstCloudSave(account, cloudExisting, isAdmin) {
    const acc = clone(account);
    if (isAdmin) return { account: acc, downgraded: [] };
    const downgraded = [];
    const cloudLines = (cloudExisting && cloudExisting.lines) || {};
    for (const line of Object.values(acc.lines || {})) {
      const inCloud = cloudLines[line.categoryId];
      if (inCloud) {
        // La nube manda: un local viejo en revisión nunca degrada lo ya
        // validado por admin, ni resetea su comisión manual.
        line.status = inCloud.status || line.status;
        line.activatedAt = inCloud.activatedAt || line.activatedAt || '';
        line.declineReason = inCloud.declineReason || '';
      } else if (line.status === ACTIVE) {
        line.status = 'PENDING_REVIEW'; downgraded.push('linea:' + line.categoryId);
      }
      if (inCloud) line.commissionPct = inCloud.commissionPct != null ? inCloud.commissionPct : null;
      else {
        if (line.commissionPct != null) downgraded.push('comision-linea:' + line.categoryId);
        line.commissionPct = null;
      }
    }
    const cloudSvc = new Map(((cloudExisting && cloudExisting.services) || []).map(s => [s.id, s]));
    for (const svc of acc.services || []) {
      const inCloud = cloudSvc.get(svc.id);
      const lineActive = acc.lines[svc.categoryId] && acc.lines[svc.categoryId].status === ACTIVE;
      if (inCloud) {
        svc.status = inCloud.status || svc.status;
        svc.activatedAt = inCloud.activatedAt || svc.activatedAt || '';
      } else if (svc.status === ACTIVE && !lineActive) {
        svc.status = 'PENDING_REVIEW'; downgraded.push('servicio:' + svc.id);
      }
      if (inCloud) svc.commissionPct = inCloud.commissionPct != null ? inCloud.commissionPct : null;
      else {
        if (svc.commissionPct != null) downgraded.push('comision-servicio:' + svc.id);
        svc.commissionPct = null;
      }
    }
    return { account: acc, downgraded };
  }

  // Migración local→nube: SOLO la cuenta local con el mismo correo.
  // Nunca por sesión local: en el teléfono del admin la sesión local puede
  // ser de otra persona (p. ej. una colaboradora) y fusionarla en la cuenta
  // del admin mezcla datos ajenos y tumba el guardado por reglas.
  function findLocalToMigrate(registry, uid, email) {
    const target = String(email || '').toLowerCase();
    if (!target) return null;
    return (registry || []).find(a => a && !a._cloudPartial && a.id !== uid
      && String(a.email || '').toLowerCase() === target) || null;
  }

  // Simulación pura de las reglas (espejo de firestore.rules) para tests.
  // actor: { uid, email, isAdmin } | null. Devuelve true/false.
  function canReadUserDoc(actor, uid) {
    return !!actor && (actor.uid === uid || actor.isAdmin);
  }
  function canReadOffer(actor, ownerUid, status) {
    return status === ACTIVE || (!!actor && (actor.uid === ownerUid || actor.isAdmin));
  }
  function canOwnerSetStatus(actor, ownerUid, from, to, lineActive) {
    if (!actor) return false;
    if (actor.isAdmin) return true;
    if (actor.uid !== ownerUid) return false;
    if (to === ACTIVE) return from === ACTIVE || !!lineActive; // no autoactivarse
    // Lo validado por admin no vuelve a revisión por un guardado del dueño
    // (ni viejo ni nuevo): solo puede pausarlo (SUSPENDED).
    if (from === ACTIVE) return to === 'SUSPENDED';
    return true; // DRAFT/PENDING_REVIEW/SUSPENDED
  }

  // Qué cuentas puede subir esta sesión. Admin NO sube cuentas locales
  // viejas (ids locales sin documento en nube): Firestore las rechaza y
  // antes eso cortaba la cola, así que la aceptación nunca se guardaba y
  // al volver a entrar todo reaparecía PENDING_REVIEW.
  function accountsToSave(registry, uid, isAdmin) {
    const list = (registry || []).filter(a => a && !a._cloudPartial
      && !String(a.id).startsWith('cloud-issued-'));
    if (!isAdmin) return list.filter(a => a.id === uid);
    return list.filter(a => a.id === uid || a._existsInCloud);
  }
  // Huella de lo que se subiría de una cuenta. Sirve para guardar SOLO
  // lo que cambió: como admin, re-subir todas las cuentas en nube en
  // cada guardado hacía que un solo documento ajeno rechazado marcara
  // error global y el reintento repitiera el lote entero para siempre
  // (punto naranja permanente de Pedro, 2026-12-27).
  function accountSaveHash(account) {
    if (!account) return '';
    try {
      const docs = accountToCloudDocs(account, { uid: account.id });
      // Sin marcas de tiempo generadas al mapear: la huella debe ser
      // estable si el contenido no cambió.
      const strip = (v) => Array.isArray(v) ? v.map(strip)
        : (v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'updatedAt').map(([k, x]) => [k, strip(x)]))
          : v);
      return JSON.stringify(strip({ user: docs.user, ally: docs.ally, allyPrivate: docs.allyPrivate, lines: docs.lines,
        services: docs.services, media: docs.media, fleetWorkers: docs.fleetWorkers,
        passes: (docs.passes || []).map(x => [x.folio, x.status, x.decisionStatus || '']),
        issued: (account._issuedPasses || []).map(x => [x.folio, x.status, x.decisionStatus || '']),
        reviews: (docs.reviews || []).map(x => [x.folio, x.stars]) }));
    } catch (_) { return ''; }
  }
  // Plan de guardado: cuentas permitidas cuyo contenido cambió desde la
  // última subida confirmada (savedHashes: id -> huella). Sin huella
  // previa se guarda (primera vez); con huella igual no se toca la nube.
  function accountsChanged(registry, uid, isAdmin, savedHashes) {
    const hashes = savedHashes || {};
    return accountsToSave(registry, uid, isAdmin)
      .filter(a => hashes[a.id] !== accountSaveHash(a));
  }
  function canSetCommission(actor, ownerUid) {
    return !!actor && actor.isAdmin; // ni el dueño se fija su comisión
  }
  function staffAccessCanPass(actor, pass, access) {
    if (!actor || !pass || !access) return false;
    const list = Array.isArray(access) ? access : [access];
    return list.some(item => {
      if (!item || item.status !== 'active' || item.active === false) return false;
      // Resumen determinista allies/{owner}/staffAccess/{staffUid}.
      if (Array.isArray(item.roles)) {
        return item.ownerUid === pass.ownerId && item.staffUid === actor.uid
          && item.roles.includes('staff-escaneo')
          && (!!item.scanAll || (item.scanCategoryIds || []).includes(pass.categoryId)
            || (item.scanServiceIds || []).includes(pass.serviceId));
      }
      // Membresía individual.
      if (item.role !== 'staff-escaneo' || item.ownerUid !== pass.ownerId
          || item.staffUid !== actor.uid) return false;
      if ((item.scopeType || 'all') === 'all') return true;
      if (item.scopeType === 'category') return item.categoryId === pass.categoryId;
      if (item.scopeType === 'service') return item.serviceId === pass.serviceId;
      return false;
    });
  }
  function canMarkPassUsed(actor, pass, staffEmails, staffAccess) {
    if (!actor || !pass) return false;
    if (actor.isAdmin || actor.uid === pass.ownerId) return true;
    if (staffAccessCanPass(actor, pass, staffAccess)) return true;
    // Compatibilidad: staff legacy por correo, alcance total del dueño.
    // Solo con correo verificado: sin verificar, registrar el correo de
    // otro no da acceso (las reglas Firestore exigen lo mismo).
    return !!actor.email && actor.emailVerified === true
      && (staffEmails || []).includes(String(actor.email).toLowerCase());
  }

  function canDecideReservation(actor, pass, staffEmails, staffAccess) {
    if (!actor || !pass || pass.decisionStatus !== 'pendiente') return false;
    return !!actor.isAdmin || actor.uid === pass.ownerId
      || staffAccessCanPass(actor, pass, staffAccess)
      || (!!actor.email && actor.emailVerified === true
          && (staffEmails || []).includes(String(actor.email).toLowerCase()));
  }
  function canFleetAction(actor, action, assignment) {
    if (!actor) return false;
    if (actor.isAdmin || actor.isFleetOwner) return true;
    if (!assignment || assignment.active === false || assignment.status === 'paused'
        || assignment.status === 'revoked') return false;
    if (assignment.role === 'conductor-flotilla') {
      return ['ponerse-en-linea', 'aceptar-viaje', 'escanear-qr', 'ver-viajes-propios',
        'ver-ganancias-propias', 'ver-mis-datos'].includes(action);
    }
    return assignment.role === 'staff-escaneo' && action === 'escanear-qr';
  }
  function sanitizeFunnelEvent(input) {
    const i = input || {};
    if (!['entra', 'busca', 'reserva', 'paga', 'repite'].includes(i.type)) return null;
    const clean = (v, max) => String(v || '').replace(/[^\w\-:. ]/g, '').slice(0, max || 80);
    return { type: i.type, at: i.at || new Date().toISOString(),
      sessionId: clean(i.sessionId, 64), accountUid: clean(i.accountUid, 128),
      categoryId: clean(i.categoryId, 64), serviceId: clean(i.serviceId, 128),
      resultCount: Number.isFinite(Number(i.resultCount)) ? Math.max(0, Math.min(999, Number(i.resultCount))) : null,
      paymentMethod: ['efectivo', 'tarjeta'].includes(i.paymentMethod) ? i.paymentMethod : '' };
  }

  // ---------- Motor de sincronización (navegador, Firebase compat) ----------
  const cloud = {
    enabled: false, auth: null, db: null, user: null, isAdmin: false, config: null,
    status: 'local', listeners: [], saveTimer: null, pendingSave: null,
    lastSaveGetter: null, scriptPromises: {},
    // Error de lectura en vivo (etapa 4, 2026-12-27): una escucha
    // rechazada por Firestore ya no se traga en silencio. readStatus es
    // 'error-lectura' mientras alguna escucha esté caída y vuelve a 'ok'
    // solo cuando llega la primera lectura buena de esa escucha.
    readStatus: 'ok', readErrors: {}, readListeners: [], savedHashes: {}, lastForeignSaveErrors: [],
    setStatus(s) { this.status = s; this.listeners.forEach(fn => { try { fn(s); } catch (_) {} }); },
    onStatus(fn) { this.listeners.push(fn); },
    onReadStatus(fn) { this.readListeners.push(fn); },
    setReadError(key, failed) {
      if (failed) this.readErrors[key] = true; else delete this.readErrors[key];
      const next = Object.keys(this.readErrors).length ? 'error-lectura' : 'ok';
      if (next === this.readStatus) return;
      this.readStatus = next;
      this.readListeners.forEach(fn => { try { fn(next); } catch (_) {} });
    },
    // Envuelve onSnapshot: éxito limpia el error de esa escucha, rechazo
    // lo marca. Al desuscribir se limpia (cuenta nueva / reintento).
    watch(key, query, onSnap) {
      const unsub = query.onSnapshot((snap) => {
        this.setReadError(key, false);
        onSnap(snap);
      }, () => { this.setReadError(key, true); });
      return () => { this.setReadError(key, false); try { unsub(); } catch (_) {} };
    },
    init(config) {
      if (!config || typeof window === 'undefined' || !window.firebase) {
        this.enabled = false; this.setStatus('local'); return false;
      }
      try {
        this.config = config;
        if (!window.firebase.apps.length) window.firebase.initializeApp(config);
        this.auth = window.firebase.auth();
        this.db = window.firebase.firestore();
        this.enabled = true;
        this.setStatus('conectando');
        // Persistencia offline: cambios sin conexión se guardan y suben solos.
        if (this.db.enablePersistence) {
          this.db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
        }
        return true;
      } catch (_) {
        this.enabled = false; this.setStatus('local'); return false;
      }
    },
    onAuth(fn) {
      if (!this.enabled) return () => {};
      return this.auth.onAuthStateChanged(async (user) => {
        this.user = user || null;
        this.isAdmin = false;
        if (user) {
          try {
            const snap = await this.db.collection('admins').doc(user.uid).get();
            this.isAdmin = snap.exists;
          } catch (_) { this.isAdmin = false; }
        }
        fn(this.user, this.isAdmin);
      });
    },
    async signUp(email, password, name) {
      const cred = await this.auth.createUserWithEmailAndPassword(email, password);
      if (name && cred.user.updateProfile) await cred.user.updateProfile({ displayName: name });
      // Verificación de correo: sin ella el correo no sirve como identidad
      // staff (reglas). Si el envío falla, se reenvía desde Cuenta.
      try {
        if (cred.user.sendEmailVerification) await cred.user.sendEmailVerification();
      } catch (_) {}
      return cred.user;
    },
    async resendEmailVerification() {
      if (!this.enabled || !this.user) return { ok: false, reason: 'sin-sesion' };
      if (this.user.emailVerified) return { ok: true, alreadyVerified: true };
      try {
        await this.user.sendEmailVerification();
        return { ok: true };
      } catch (error) {
        return { ok: false, reason: String(error && error.code || 'verificacion') };
      }
    },
    async signIn(email, password) {
      const cred = await this.auth.signInWithEmailAndPassword(email, password);
      return cred.user;
    },
    async signInGoogle() {
      const provider = new window.firebase.auth.GoogleAuthProvider();
      const cred = await this.auth.signInWithPopup(provider);
      return cred.user;
    },
    async resetPassword(email) { await this.auth.sendPasswordResetEmail(email); },
    async signOut() { if (this.enabled) await this.auth.signOut(); },
    loadFirebaseScript(name) {
      if (typeof window === 'undefined' || !window.firebase) return Promise.reject(new Error('firebase'));
      if (window.firebase[name]) return Promise.resolve(window.firebase[name]);
      if (!this.scriptPromises[name]) {
        const files = { storage: 'firebase-storage-compat.js', messaging: 'firebase-messaging-compat.js' };
        this.scriptPromises[name] = new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://www.gstatic.com/firebasejs/10.14.1/' + files[name];
          script.onload = () => window.firebase[name] ? resolve(window.firebase[name]) : reject(new Error(name));
          script.onerror = () => reject(new Error(name));
          document.head.appendChild(script);
        });
      }
      return this.scriptPromises[name];
    },
    async uploadFile(file, opts) {
      const o = opts || {};
      if (!this.enabled || !this.user || !file) return { ok: false, reason: 'local' };
      if (!this.config || !this.config.storageBucket) return { ok: false, reason: 'sin-bucket' };
      try {
        await this.loadFirebaseScript('storage');
        const clean = (v) => String(v || '').replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100) || 'archivo';
        const visibility = o.visibility === 'public' ? 'public' : 'private';
        const path = [visibility, this.user.uid, clean(o.purpose || 'media'),
          clean(o.categoryId || 'general'), Date.now() + '-' + clean(file.name || 'archivo')].join('/');
        const ref = window.firebase.storage().ref(path);
        const snapshot = await ref.put(file, {
          contentType: file.type || 'application/octet-stream',
          customMetadata: { ownerUid: this.user.uid, visibility,
            categoryId: String(o.categoryId || ''), serviceId: String(o.serviceId || ''),
            kind: String(o.kind || '') }
        });
        const url = await snapshot.ref.getDownloadURL();
        return { ok: true, url, path, name: file.name || 'archivo', kind: o.kind || '' };
      } catch (error) {
        return { ok: false, reason: 'storage', error: String(error && error.code || error || '') };
      }
    },
    async registerPushDevice(opts) {
      const o = opts || {};
      const vapidKey = String(o.vapidKey || (typeof window !== 'undefined' && window.HX_FCM_VAPID_KEY) || '').trim();
      if (!this.enabled || !this.user) return { ok: false, reason: 'sin-sesion', message: 'Inicia sesión para activar notificaciones.' };
      if (typeof window === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
        return { ok: false, reason: 'sin-soporte', message: 'Este navegador no permite notificaciones push web.' };
      }
      if (!vapidKey) {
        return { ok: false, reason: 'falta-vapid',
          message: 'Falta configurar la clave pública VAPID Web Push en Firebase Console; todavía no se puede registrar este dispositivo.' };
      }
      try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') return { ok: false, reason: 'permiso-denegado', message: 'No se concedió permiso para notificaciones.' };
        await this.loadFirebaseScript('messaging');
        const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        const messaging = window.firebase.messaging();
        const token = await messaging.getToken({ vapidKey, serviceWorkerRegistration: registration });
        if (!token) return { ok: false, reason: 'sin-token', message: 'Firebase no entregó token para este dispositivo.' };
        let deviceId = '';
        try {
          deviceId = localStorage.getItem('hx_device_id') || '';
          if (!deviceId) {
            deviceId = 'dev-' + Math.random().toString(36).slice(2, 12);
            localStorage.setItem('hx_device_id', deviceId);
          }
        } catch (_) { deviceId = 'dev-' + Math.random().toString(36).slice(2, 12); }
        await this.db.collection('users').doc(this.user.uid).collection('devices').doc(deviceId).set({
          token, platform: 'web', enabled: true,
          userAgent: String(navigator.userAgent || '').slice(0, 180),
          createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
        }, { merge: true });
        if (messaging.onMessage) messaging.onMessage((payload) => {
          if (typeof o.onMessage === 'function') o.onMessage(payload);
        });
        return { ok: true, deviceId, message: 'Notificaciones activadas en este dispositivo.' };
      } catch (error) {
        return { ok: false, reason: 'fcm', message: 'No se pudieron activar las notificaciones en este dispositivo.' };
      }
    },
    staffApi() {
      const api = (typeof window !== 'undefined' && window.HXStaff)
        || (typeof globalThis !== 'undefined' && globalThis.HXStaff);
      if (!api) throw new Error('hx-staff-no-cargado');
      return api;
    },
    async createStaffInvite(owner, input, opts) {
      if (!this.enabled || !this.user) return { ok: false, reason: 'sin-nube', error: 'Inicia sesión en la nube para compartir una invitación segura.' };
      const S = this.staffApi();
      const o = opts || {};
      const built = S.buildInvite({
        uid: this.user.uid,
        name: (owner && owner.name) || this.user.displayName || '',
        businessName: (owner && (owner.businessName || owner.name)) || this.user.displayName || ''
      }, input, { now: o.now, legacyStaffId: o.legacyStaffId });
      if (!built.ok) return built;
      const token = o.token || S.makeToken();
      const code = o.code || S.makeCode();
      const inviteId = await S.sha256Hex(token);
      const codeHash = await S.sha256Hex(S.normalizeCode(code));
      const invitedEmailHash = built.privateData.email
        ? await S.sha256Hex(built.privateData.email) : '';
      const batch = this.db.batch();
      const inviteRef = this.db.collection('staffInvites').doc(inviteId);
      batch.set(inviteRef, built.invite);
      batch.set(inviteRef.collection('private').doc('secret'), {
        ...built.privateData, codeHash, invitedEmailHash
      });
      batch.set(this.db.collection('staffInviteCodes').doc(codeHash), {
        inviteId, ownerUid: this.user.uid, status: 'pending',
        expiresAt: built.invite.expiresAt, createdAt: built.invite.createdAt,
        updatedAt: built.invite.updatedAt
      });
      await batch.commit();
      return { ok: true, inviteId, invite: { id: inviteId, ...built.invite },
        privateData: built.privateData, token, code };
    },
    async loadStaffInviteByToken(token) {
      if (!this.enabled || !token) return null;
      const S = this.staffApi();
      const inviteId = await S.sha256Hex(token);
      const snap = await this.db.collection('staffInvites').doc(inviteId).get();
      return snap.exists ? { id: snap.id, ...snap.data() } : null;
    },
    async loadStaffInviteByCode(code) {
      if (!this.enabled || !code) return null;
      const S = this.staffApi();
      const codeHash = await S.sha256Hex(S.normalizeCode(code));
      const aliasSnap = await this.db.collection('staffInviteCodes').doc(codeHash).get();
      if (!aliasSnap.exists) return null;
      const alias = aliasSnap.data();
      if (alias.status === 'revoked' || alias.status === 'superseded') return { id: alias.inviteId, status: 'revoked' };
      const snap = await this.db.collection('staffInvites').doc(alias.inviteId).get();
      return snap.exists ? { id: snap.id, ...snap.data() } : null;
    },
    async loadOwnerStaffAccess(ownerUid) {
      if (!this.enabled || !this.user) return { invites: [], memberships: [] };
      const uid = ownerUid || this.user.uid;
      const [inviteSnap, membershipSnap] = await Promise.all([
        this.db.collection('staffInvites').where('ownerUid', '==', uid).get(),
        this.db.collection('staffMemberships').where('ownerUid', '==', uid).get()
      ]);
      const invites = [];
      inviteSnap.forEach(doc => invites.push({ id: doc.id, ...doc.data() }));
      await Promise.all(invites.map(async (invite) => {
        try {
          const secret = await this.db.collection('staffInvites').doc(invite.id)
            .collection('private').doc('secret').get();
          if (secret.exists) invite.privateData = secret.data();
        } catch (_) {}
      }));
      const memberships = [];
      membershipSnap.forEach(doc => memberships.push({ id: doc.id, ...doc.data() }));
      const byDate = (a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0);
      return { invites: invites.sort(byDate), memberships: memberships.sort(byDate) };
    },
    async loadMyStaffMemberships() {
      if (!this.enabled || !this.user) return [];
      const snap = await this.db.collection('staffMemberships')
        .where('staffUid', '==', this.user.uid).get();
      const rows = [];
      snap.forEach(doc => rows.push({ id: doc.id, ...doc.data() }));
      return rows.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    },
    async acceptStaffInvite(inviteId, opts) {
      if (!this.enabled || !this.user || !inviteId) {
        return { ok: false, reason: 'sin-sesion', error: 'Identifícate con tu propia cuenta para aceptar.' };
      }
      const S = this.staffApi();
      const o = opts || {};
      const inviteRef = this.db.collection('staffInvites').doc(inviteId);
      const membershipRef = this.db.collection('staffMemberships').doc(inviteId);
      let result = { ok: false, reason: 'invalid', error: 'Esta invitación no está disponible.' };
      await this.db.runTransaction(async (tx) => {
        const inviteSnap = await tx.get(inviteRef);
        if (!inviteSnap.exists) return;
        const invite = { id: inviteSnap.id, ...inviteSnap.data() };
        const membershipSnap = await tx.get(membershipRef);
        if (membershipSnap.exists) {
          const existing = { id: membershipSnap.id, ...membershipSnap.data() };
          result = existing.staffUid === this.user.uid
            ? { ok: true, alreadyAccepted: true, invite, membership: existing }
            : { ok: false, reason: 'usada', error: 'Esta invitación ya fue aceptada por otra cuenta.' };
          return;
        }
        const actor = { uid: this.user.uid, email: this.user.email || '', name: o.staffName || this.user.displayName || '' };
        const checked = S.canAcceptInvite(invite, actor, { now: o.now });
        if (!checked.ok) { result = checked; return; }
        const membership = S.membershipFromInvite(inviteId, invite, actor, { now: o.now, staffName: o.staffName });
        const summaryRef = this.db.collection('allies').doc(invite.ownerUid)
          .collection('staffAccess').doc(this.user.uid);
        const summarySnap = await tx.get(summaryRef);
        const summary = S.mergeAccessSummary(
          summarySnap.exists ? summarySnap.data() : null, membership, { now: membership.acceptedAt });
        const email = String(this.user.email || '').toLowerCase();
        const fleetRef = email
          ? this.db.collection('allies').doc(invite.ownerUid).collection('fleetWorkers').doc(email)
          : null;
        if (fleetRef) await tx.get(fleetRef);
        const { id, ...membershipData } = membership;
        tx.set(membershipRef, membershipData);
        tx.update(inviteRef, {
          status: 'accepted', acceptedUid: this.user.uid, acceptedEmail: email,
          acceptedAt: membership.acceptedAt, lastAccessAt: membership.acceptedAt,
          updatedAt: membership.acceptedAt
        });
        tx.set(summaryRef, summary);
        if (fleetRef) {
          tx.set(fleetRef, {
            ownerUid: invite.ownerUid, ownerName: invite.ownerName || '',
            businessName: invite.businessName || '', email,
            name: membership.staffName || '', role: membership.role,
            scopeType: membership.scopeType, categoryId: membership.categoryId,
            categoryTitle: membership.categoryTitle, serviceId: membership.serviceId,
            serviceName: membership.serviceName, serviceType: membership.serviceType,
            unitId: membership.unitId, vehicle: membership.vehicle, plates: membership.plates,
            active: true, status: 'active', staffUid: this.user.uid,
            membershipId: inviteId, legacyStaffId: membership.legacyStaffId || '',
            lastAccessAt: membership.acceptedAt, updatedAt: membership.acceptedAt
          }, { merge: true });
        }
        result = { ok: true, invite: { ...invite, status: 'accepted', acceptedUid: this.user.uid }, membership };
      });
      return result;
    },
    async updateStaffInviteStatus(invite, status) {
      if (!this.enabled || !this.user || !invite || !invite.id) return { ok: false };
      const now = Date.now();
      const batch = this.db.batch();
      batch.update(this.db.collection('staffInvites').doc(invite.id), { status, updatedAt: now });
      const codeHash = invite.privateData && invite.privateData.codeHash;
      if (codeHash) {
        batch.update(this.db.collection('staffInviteCodes').doc(codeHash), { status, updatedAt: now });
      }
      await batch.commit();
      return { ok: true, status, updatedAt: now };
    },
    async updateStaffMembershipStatus(membership, status) {
      if (!this.enabled || !this.user || !membership || !membership.id) return { ok: false };
      const S = this.staffApi();
      const now = Date.now();
      const snap = await this.db.collection('staffMemberships')
        .where('ownerUid', '==', membership.ownerUid).get();
      const memberships = [];
      snap.forEach(doc => {
        const row = { id: doc.id, ...doc.data() };
        if (row.staffUid === membership.staffUid) memberships.push(row);
      });
      const next = memberships.map(m => m.id === membership.id
        ? { ...m, status, active: status === 'active', updatedAt: now } : m);
      if (!next.some(m => m.id === membership.id)) {
        next.push({ ...membership, status, active: status === 'active', updatedAt: now });
      }
      const summary = S.accessSummaryFromMemberships(
        membership.ownerUid, membership.staffUid, membership.staffEmail, next, { now, lastMembershipId: membership.id });
      const batch = this.db.batch();
      batch.update(this.db.collection('staffMemberships').doc(membership.id), {
        status, active: status === 'active', updatedAt: now
      });
      batch.set(this.db.collection('allies').doc(membership.ownerUid)
        .collection('staffAccess').doc(membership.staffUid), summary);
      const email = String(membership.staffEmail || '').toLowerCase();
      if (email) {
        const activeForEmail = next.filter(m => m.status === 'active'
          && String(m.staffEmail || '').toLowerCase() === email)
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
        const fleetData = activeForEmail ? {
          ownerUid: membership.ownerUid, ownerName: activeForEmail.ownerName || '',
          businessName: activeForEmail.businessName || '', email,
          name: activeForEmail.staffName || '', role: activeForEmail.role,
          scopeType: activeForEmail.scopeType || 'all', categoryId: activeForEmail.categoryId || '',
          categoryTitle: activeForEmail.categoryTitle || '', serviceId: activeForEmail.serviceId || '',
          serviceName: activeForEmail.serviceName || '', serviceType: activeForEmail.serviceType || 'HYPE GO',
          unitId: activeForEmail.unitId || '', vehicle: activeForEmail.vehicle || '',
          plates: activeForEmail.plates || '', active: true, status: 'active',
          staffUid: membership.staffUid, membershipId: activeForEmail.id,
          legacyStaffId: activeForEmail.legacyStaffId || '', updatedAt: now
        } : {
          ownerUid: membership.ownerUid, email, active: false, status,
          staffUid: membership.staffUid, membershipId: membership.id, updatedAt: now
        };
        batch.set(this.db.collection('allies').doc(membership.ownerUid)
          .collection('fleetWorkers').doc(email), fleetData, { merge: true });
      }
      await batch.commit();
      return { ok: true, status, summary, updatedAt: now };
    },
    async regenerateStaffInvite(invite, owner) {
      if (!this.enabled || !this.user || !invite || !invite.id) return { ok: false };
      if (invite.status === 'accepted') {
        return { ok: false, error: 'Esta invitación ya fue aceptada. Crea una nueva para otra persona.' };
      }
      const priv = invite.privateData || {};
      const created = await this.createStaffInvite(owner || {
        name: invite.ownerName || '', businessName: invite.businessName || ''
      }, {
        role: invite.role, name: priv.name || '', email: priv.email || '',
        whatsapp: priv.whatsapp || '', scopeType: invite.scopeType,
        categoryId: invite.categoryId, categoryTitle: invite.categoryTitle,
        serviceId: invite.serviceId, serviceName: invite.serviceName,
        serviceType: invite.serviceType, unitId: invite.unitId,
        vehicle: invite.vehicle, plates: invite.plates
      }, { legacyStaffId: invite.legacyStaffId || '' });
      if (!created.ok) return created;
      await this.updateStaffInviteStatus(invite, 'revoked');
      return created;
    },
    async touchStaffAccess(membership) {
      if (!this.enabled || !this.user || !membership || !membership.id) return { ok: false };
      const now = Date.now();
      try {
        const batch = this.db.batch();
        batch.update(this.db.collection('staffMemberships').doc(membership.id),
          { lastAccessAt: now, updatedAt: now });
        if (!String(membership.id).startsWith('legacy-')) {
          batch.update(this.db.collection('staffInvites').doc(membership.id),
            { lastAccessAt: now, updatedAt: now });
        }
        batch.update(this.db.collection('allies').doc(membership.ownerUid)
          .collection('staffAccess').doc(membership.staffUid),
          { lastAccessAt: now, updatedAt: now });
        await batch.commit();
        return { ok: true, lastAccessAt: now };
      } catch (_) { return { ok: false }; }
    },
    async claimLegacyStaffAssignment(assignment, opts) {
      if (!this.enabled || !this.user || !assignment || !assignment.ownerUid) return { ok: false };
      const S = this.staffApi();
      const email = String(this.user.email || '').toLowerCase();
      // Reclamo legacy solo con correo verificado coincidente (reglas).
      if (!this.user.emailVerified) return { ok: false, reason: 'correo-sin-verificar' };
      if (!email || email !== String(assignment.email || '').toLowerCase()
          || assignment.active === false || assignment.status === 'paused'
          || assignment.status === 'revoked') return { ok: false, reason: 'legacy-no-activo' };
      const membershipId = 'legacy-' + assignment.ownerUid + '-' + this.user.uid;
      const membershipRef = this.db.collection('staffMemberships').doc(membershipId);
      const summaryRef = this.db.collection('allies').doc(assignment.ownerUid)
        .collection('staffAccess').doc(this.user.uid);
      const fleetRef = this.db.collection('allies').doc(assignment.ownerUid)
        .collection('fleetWorkers').doc(email);
      let result = { ok: false };
      await this.db.runTransaction(async (tx) => {
        const [membershipSnap, summarySnap, fleetSnap] = await Promise.all([
          tx.get(membershipRef), tx.get(summaryRef), tx.get(fleetRef)
        ]);
        if (membershipSnap.exists) {
          result = { ok: true, alreadyClaimed: true,
            membership: { id: membershipSnap.id, ...membershipSnap.data() } };
          return;
        }
        if (!fleetSnap.exists) return;
        const legacy = fleetSnap.data();
        if (legacy.active === false || legacy.status === 'paused' || legacy.status === 'revoked') return;
        const now = Number(opts && opts.now) || Date.now();
        const membership = {
          id: membershipId, inviteId: membershipId, ownerUid: assignment.ownerUid,
          ownerName: legacy.ownerName || assignment.ownerName || '',
          businessName: legacy.businessName || assignment.businessName || legacy.ownerName || '',
          staffUid: this.user.uid, staffEmail: email,
          staffName: legacy.name || this.user.displayName || '',
          role: legacy.role || 'staff-escaneo', scopeType: legacy.scopeType || 'all',
          categoryId: legacy.categoryId || '', categoryTitle: legacy.categoryTitle || '',
          serviceId: legacy.serviceId || '', serviceName: legacy.serviceName || '',
          serviceType: legacy.serviceType || 'HYPE GO', unitId: legacy.unitId || '',
          vehicle: legacy.vehicle || '', plates: legacy.plates || '',
          status: 'active', active: true, acceptedAt: now, lastAccessAt: now,
          createdAt: now, updatedAt: now, legacyStaffId: legacy.legacyStaffId || '',
          audit: [{ type: 'legacy-reclamado', at: now, actorUid: this.user.uid }]
        };
        const summary = S.mergeAccessSummary(
          summarySnap.exists ? summarySnap.data() : null, membership, { now });
        const { id, ...membershipData } = membership;
        tx.set(membershipRef, membershipData);
        tx.set(summaryRef, summary);
        tx.update(fleetRef, { staffUid: this.user.uid, membershipId,
          status: 'active', active: true, lastAccessAt: now, updatedAt: now });
        result = { ok: true, membership };
      });
      return result;
    },
    async loadFleetAssignment(email) {
      if (!this.enabled || !this.user) return null;
      const target = String(email || this.user.email || '').trim().toLowerCase();
      if (!target) return null;
      try {
        const snap = await this.db.collectionGroup('fleetWorkers').where('email', '==', target).get();
        const rows = [];
        snap.forEach(doc => rows.push({ id: doc.id, ...doc.data() }));
        return rows.find(r => r.role === 'conductor-flotilla' && r.active !== false && r.status !== 'paused' && r.status !== 'revoked')
          || rows.find(r => r.active !== false && r.status !== 'paused' && r.status !== 'revoked')
          || rows[0] || null;
      } catch (_) { return null; }
    },
    async recordFunnelEvent(event) {
      const clean = sanitizeFunnelEvent(event);
      if (!clean || !this.enabled || !this.user) return { ok: false, skipped: true };
      try {
        await this.db.collection('funnelEvents').add({ ...clean, accountUid: this.user.uid });
        return { ok: true };
      } catch (_) { return { ok: false }; }
    },
    async loadFunnelEvents(limit) {
      if (!this.enabled || !this.isAdmin) return [];
      try {
        const snap = await this.db.collection('funnelEvents')
          .orderBy('at', 'desc').limit(Math.max(1, Math.min(1000, Number(limit) || 500))).get();
        const rows = []; snap.forEach(d => rows.push({ id: d.id, ...d.data() }));
        return rows;
      } catch (_) { return []; }
    },
    async recordTripEvent(tripId, event) {
      if (!this.enabled || !this.user || !tripId) return { ok: false, skipped: true };
      const e = event || {};
      try {
        await this.db.collection('tripEvents').add({
          tripId, actorUid: this.user.uid,
          type: String(e.type || 'evento').slice(0, 64),
          reason: String(e.reason || '').slice(0, 120),
          folio: String(e.folio || '').slice(0, 32),
          at: Date.now()
        });
        return { ok: true };
      } catch (_) { return { ok: false }; }
    },

    // Conductor HYPE TAXI en línea: posición en tiempo real. publicVisible
    // solo true con línea movilidad ACTIVE (las reglas lo verifican), así
    // en revisión se prepara sin mostrarse al público.
    async publishDriverLocation(data) {
      if (!this.enabled || !this.user) return { ok: false, skipped: true };
      await this.db.collection('driverLocations').doc(this.user.uid).set({
        uid: this.user.uid,
        name: String(data.name || '').slice(0, 80),
        serviceType: data.serviceType || 'HYPE GO',
        lat: Number(data.lat), lng: Number(data.lng),
        online: true,
        publicVisible: data.publicVisible === true,
        fleetOwnerUid: String(data.fleetOwnerUid || ''),
        unitId: String(data.unitId || '').slice(0, 80),
        vehicle: String(data.vehicle || '').slice(0, 120),
        plates: String(data.plates || '').slice(0, 32),
        updatedAt: Date.now()
      }, { merge: true });
      return { ok: true };
    },
    async setDriverOffline() {
      if (!this.enabled || !this.user) return { ok: false, skipped: true };
      try {
        await this.db.collection('driverLocations').doc(this.user.uid)
          .set({ online: false, publicVisible: false, updatedAt: Date.now() }, { merge: true });
      } catch (_) {}
      return { ok: true };
    },
    subscribeDriverLocations(onChange) {
      if (!this.enabled) return () => {};
      return this.watch('driverLocations', this.db.collection('driverLocations')
        .where('publicVisible', '==', true), (snap) => {
          const rows = [];
          snap.forEach(doc => rows.push({ id: doc.id, ...doc.data() }));
          onChange(rows);
        });
    },


    // Viaje HYPE TAXI en tiempo real (colección trips). La solicitud la
    // crea el explorador; conductores en línea ACTIVE de su tipo la leen
    // por onSnapshot y aceptan en transacción (sin doble aceptación).
    async createTrip(trip) {
      if (!this.enabled || !this.user) return { ok: false, skipped: true };
      const ref = this.db.collection('trips').doc();
      await ref.set({ ...trip, explorerUid: this.user.uid });
      return { ok: true, id: ref.id };
    },
    subscribeMyTrips(onChange) {
      if (!this.enabled || !this.user) return () => {};
      return this.watch('myTrips', this.db.collection('trips').where('explorerUid', '==', this.user.uid), (snap) => {
          const rows = []; snap.forEach(d => rows.push({ id: d.id, ...d.data() }));
          onChange(rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)));
        });
    },
    subscribeDriverTrips(serviceType, onChange) {
      if (!this.enabled || !this.user) return () => {};
      const uid = this.user.uid;
      const buckets = { open: [], targeted: [], mine: [] };
      const emit = () => {
        const byId = new Map();
        for (const rows of Object.values(buckets)) for (const r of rows) byId.set(r.id, r);
        onChange([...byId.values()].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)));
      };
      const sub = (key, query) => this.watch('driverTrips-' + key, query, (snap) => {
        const rows = []; snap.forEach(d => rows.push({ id: d.id, ...d.data() }));
        buckets[key] = rows; emit();
      });
      const unsubs = [
        sub('open', this.db.collection('trips')
          .where('status', '==', 'SOLICITADO').where('serviceType', '==', serviceType)
          .where('requestedDriverUid', '==', '')),
        sub('targeted', this.db.collection('trips')
          .where('status', '==', 'SOLICITADO').where('requestedDriverUid', '==', uid)),
        sub('mine', this.db.collection('trips').where('driverUid', '==', uid))
      ];
      return () => unsubs.forEach(u => { try { u(); } catch (_) {} });
    },
    subscribeMyPasses(onChange) {
      if (!this.enabled || !this.user) return () => {};
      return this.watch('myPasses', this.db.collection('passes').where('explorerUid', '==', this.user.uid), (snap) => {
          const rows = []; snap.forEach(d => rows.push(d.data()));
          onChange(rows);
        });
    },
    subscribeIssuedPasses(onChange) {
      if (!this.enabled || !this.user) return () => {};
      return this.watch('issuedPasses', this.db.collection('passes').where('ownerId', '==', this.user.uid), (snap) => {
          const rows = []; snap.forEach(d => rows.push(d.data()));
          onChange(rows);
        });
    },
    async decideReservation(folio, decision, reason) {
      if (!this.enabled || !this.user || !folio) return { ok: false, reason: 'local' };
      const ref = this.db.collection('passes').doc(folio);
      let result = { ok: false, reason: 'invalid' };
      await this.db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists) return;
        const pass = snap.data();
        if (pass.decisionStatus !== 'pendiente') { result = { ok: false, reason: 'decided', pass }; return; }
        const patch = { decisionStatus: decision, decisionAt: new Date().toISOString(),
          decisionReason: String(reason || '').slice(0, 240) };
        if (decision === 'rechazada') patch.status = 'Cancelado';
        tx.update(ref, patch);
        result = { ok: true, pass: { ...pass, ...patch } };
      });
      return result;
    },
    async acceptTrip(tripId, driverName, coords, extra) {
      if (!this.enabled || !this.user) return { ok: false, reason: 'local' };
      const ref = this.db.collection('trips').doc(tripId);
      let result = { ok: false, reason: 'taken' };
      await this.db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists) { result = { ok: false, reason: 'missing' }; return; }
        const trip = snap.data();
        if (trip.status !== 'SOLICITADO' || trip.driverUid) { result = { ok: false, reason: 'taken' }; return; }
        const now = Date.now();
        if (trip.requestExpiresAt && now > Number(trip.requestExpiresAt)) {
          result = { ok: false, reason: 'expired' }; return;
        }
        const e = extra || {};
        const fare = trip.fare != null ? Number(trip.fare) : (Number(e.fare) > 0 ? Number(e.fare) : null);
        const commissionAmount = fare == null ? null : Math.round(fare * 5) / 100;
        tx.update(ref, {
          status: 'EN_CAMINO', driverUid: this.user.uid,
          driverName: String(driverName || '').slice(0, 80),
          driverLat: coords && Number.isFinite(Number(coords.lat)) ? Number(coords.lat) : null,
          driverLng: coords && Number.isFinite(Number(coords.lng)) ? Number(coords.lng) : null,
          driverLocationAt: coords ? now : 0, acceptedAt: now, updatedAt: now,
          fare, commissionPct: 5, commissionAmount,
          finalPrice: fare == null ? null : Math.round((fare + commissionAmount) * 100) / 100,
          fareStatus: fare == null ? 'por-confirmar' : 'confirmado',
          passFolio: String(e.passFolio || trip.passFolio || ''),
          fleetOwnerUid: String(e.fleetOwnerUid || ''),
          unitId: String(e.unitId || '').slice(0, 80),
          vehicle: String(e.vehicle || '').slice(0, 120),
          plates: String(e.plates || '').slice(0, 32)
        });
        result = { ok: true };
      });
      return result;
    },
    async rejectTrip(tripId) {
      if (!this.enabled || !this.user) return { ok: false };
      const ref = this.db.collection('trips').doc(tripId);
      let result = { ok: false };
      await this.db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists || snap.data().status !== 'SOLICITADO') return;
        const rejectedBy = [...new Set([...(snap.data().rejectedBy || []), this.user.uid])];
        tx.update(ref, { rejectedBy, requestedDriverUid: '', updatedAt: Date.now() });
        result = { ok: true };
      });
      return result;
    },
    async updateTrip(tripId, patch) {
      if (!this.enabled || !this.user) return { ok: false };
      await this.db.collection('trips').doc(tripId).update({ ...patch, updatedAt: Date.now() });
      return { ok: true };
    },
    async publishTripLocation(tripId, coords) {
      if (!this.enabled || !this.user || !coords) return { ok: false };
      try {
        await this.db.collection('trips').doc(tripId).update({
          driverLat: Number(coords.lat), driverLng: Number(coords.lng),
          driverLocationAt: Date.now(), updatedAt: Date.now()
        });
        return { ok: true };
      } catch (_) { return { ok: false }; }
    },

    async loadPublicCatalog() {
      if (!this.enabled) return [];
      const [allySnap, svcSnap, lineSnap] = await Promise.all([
        this.db.collection('allies').where('tieneLineaActiva', '==', true).get(),
        this.db.collectionGroup('services').where('status', '==', ACTIVE).get(),
        this.db.collectionGroup('lines').where('status', '==', ACTIVE).get()
      ]);
      const byUid = new Map();
      allySnap.forEach(doc => byUid.set(doc.id, { uid: doc.id, ally: doc.data(), lines: {}, services: {}, media: [] }));
      const ensure = (uid) => {
        if (!byUid.has(uid)) byUid.set(uid, { uid, ally: {}, lines: {}, services: {}, media: [] });
        return byUid.get(uid);
      };
      svcSnap.forEach(doc => { const e = ensure(doc.ref.parent.parent.id); e.services[doc.id] = doc.data(); });
      lineSnap.forEach(doc => { const e = ensure(doc.ref.parent.parent.id); e.lines[doc.id] = doc.data(); });
      // Fotos públicas de los aliados activos (una por documento).
      await Promise.all([...byUid.keys()].map(async (uid) => {
        try {
          const mediaSnap = await this.db.collection('allies').doc(uid).collection('media').get();
          mediaSnap.forEach(doc => byUid.get(uid).media.push({ id: doc.id, ...doc.data() }));
        } catch (_) {}
        try {
          const reviewSnap = await this.db.collection('allies').doc(uid).collection('reviews').get();
          byUid.get(uid).reviews = [];
          reviewSnap.forEach(doc => byUid.get(uid).reviews.push(doc.data()));
        } catch (_) { byUid.get(uid).reviews = []; }
      }));
      return catalogAccountsFromDocs([...byUid.values()]);
    },

    async loadAccount(uid) {
      const [userSnap, allySnap, linesSnap, svcSnap, mediaSnap, myPassesSnap, issuedSnap, membershipSnap, myReviewsSnap] = await Promise.all([
        this.db.collection('users').doc(uid).get(),
        this.db.collection('allies').doc(uid).get(),
        this.db.collection('allies').doc(uid).collection('lines').get(),
        this.db.collection('allies').doc(uid).collection('services').get(),
        this.db.collection('allies').doc(uid).collection('media').get(),
        this.db.collection('passes').where('explorerUid', '==', uid).get(),
        this.db.collection('passes').where('ownerId', '==', uid).get(),
        this.db.collection('staffMemberships').where('ownerUid', '==', uid).get()
          .catch(() => ({ forEach: () => {}, _failed: true })),
        this.db.collectionGroup('reviews').where('explorerUid', '==', uid).get()
          .catch(() => ({ forEach: () => {} }))
      ]);
      const lines = {}; linesSnap.forEach(d => { lines[d.id] = d.data(); });
      const services = {}; svcSnap.forEach(d => { services[d.id] = d.data(); });
      const media = []; mediaSnap.forEach(d => media.push({ id: d.id, ...d.data() }));
      const passes = []; myPassesSnap.forEach(d => passes.push(d.data()));
      const issued = []; issuedSnap.forEach(d => issued.push(d.data()));
      const myReviews = []; myReviewsSnap.forEach(d => myReviews.push(d.data()));
      const staffMemberships = [];
      membershipSnap.forEach(d => staffMemberships.push({ id: d.id, ...d.data() }));
      const account = cloudDocsToAccount(uid, {
        user: userSnap.exists ? userSnap.data() : null,
        ally: allySnap.exists ? allySnap.data() : null,
        lines, services, media, passes, reviews: myReviews, staffMemberships,
        staffMembershipsLoaded: !membershipSnap._failed
      });
      account._issuedPasses = issued;
      account._existsInCloud = userSnap.exists || allySnap.exists;
      // Migración etapa 5: si la ficha pública heredada aún trae WhatsApp
      // o correos staff, el próximo guardado los mueve/borra aunque el
      // resto no cambie (huella centinela distinta a la real).
      const allyData = allySnap.exists ? allySnap.data() : {};
      const needsPrivacyMigration = ['whatsapp', 'staffEmails', 'scanStaffEmails']
        .some(k => k in allyData);
      account._needsPrivacyMigration = needsPrivacyMigration;
      // Línea base: lo recién leído de la nube no se re-sube sin cambios.
      this.savedHashes[uid] = needsPrivacyMigration ? '__privacy-migration__' : accountSaveHash(account);
      return account;
    },

    // Admin: todas las cuentas completas para revisar/aceptar/comisionar.
    async loadAllAccounts() {
      const [usersSnap, alliesSnap, passesSnap] = await Promise.all([
        this.db.collection('users').get(),
        this.db.collection('allies').get(),
        this.db.collection('passes').get()
      ]);
      const uids = new Set();
      usersSnap.forEach(d => uids.add(d.id));
      alliesSnap.forEach(d => uids.add(d.id));
      const accounts = [];
      for (const uid of uids) accounts.push(await this.loadAccount(uid));
      const allPasses = []; passesSnap.forEach(d => allPasses.push(d.data()));
      for (const acc of accounts) {
        acc._issuedPasses = allPasses.filter(p => p.ownerId === acc.id);
        const mine = allPasses.filter(p => p.explorerUid === acc.id);
        acc.passes = mergePasses(acc.passes, mine, acc.id);
      }
      return accounts;
    },

    async saveAccount(account, opts) {
      if (!this.enabled || !this.user || !account || account._cloudPartial) return { ok: false, skipped: true };
      const o = opts || {};
      const hash = accountSaveHash(account);
      if (!o.force && hash && this.savedHashes[account.id] === hash) {
        return { ok: true, skipped: true, unchanged: true };
      }
      const docs = accountToCloudDocs(account, { uid: account.id, migratedFromLocalId: o.migratedFromLocalId });
      const batch = this.db.batch();
      batch.set(this.db.collection('users').doc(account.id), docs.user, { merge: true });
      // tieneLineaActiva lo controla admin en reglas; el dueño no lo cambia:
      // se escribe solo si es admin o si el documento aún no existe.
      const allyRef = this.db.collection('allies').doc(account.id);
      // Etapa 5: correos staff al subdocumento privado (dueño/admin) y
      // borrado de los campos heredados de la ficha pública en el mismo
      // lote, para que nunca queden expuestos ni se pierda el staff
      // legacy en la transición. El WhatsApp ya va en users/{uid}.
      batch.set(allyRef.collection('private').doc('staff'), docs.allyPrivate, { merge: true });
      const allyData = { ...docs.ally };
      const fieldValue = (typeof window !== 'undefined' && window.firebase
        && window.firebase.firestore && window.firebase.firestore.FieldValue) || null;
      if (fieldValue && typeof fieldValue.delete === 'function') {
        allyData.whatsapp = fieldValue.delete();
        allyData.staffEmails = fieldValue.delete();
        allyData.scanStaffEmails = fieldValue.delete();
      }
      if (!(this.isAdmin || o.allyIsNew)) delete allyData.tieneLineaActiva;
      batch.set(allyRef, allyData, { merge: true });
      for (const [cat, line] of Object.entries(docs.lines)) {
        const data = { ...line };
        if (!this.isAdmin) delete data.commissionPct; // la fija admin; merge la conserva
        batch.set(allyRef.collection('lines').doc(cat), data, { merge: true });
      }
      for (const [id, svc] of Object.entries(docs.services)) {
        const data = { ...svc };
        if (!this.isAdmin) delete data.commissionPct;
        batch.set(allyRef.collection('services').doc(id), data, { merge: true });
      }
      for (const m of docs.media) {
        const { id, ...rest } = m;
        batch.set(allyRef.collection('media').doc(id), rest, { merge: true });
      }
      for (const worker of docs.fleetWorkers || []) {
        const { id, ...rest } = worker;
        batch.set(allyRef.collection('fleetWorkers').doc(id), rest, { merge: true });
      }
      await batch.commit();
      // Pases fuera del batch: crear los nuevos una sola vez; si el
      // colaborador ya lo marcó usado, reescribirlo está prohibido por
      // reglas y no debe tumbar el guardado de la cuenta.
      for (const p of docs.passes) {
        const local = (account.passes || []).find(x => x.folio === p.folio);
        if (local && local._cloudSynced) continue;
        try {
          await this.db.collection('passes').doc(p.folio).set(p, { merge: true });
          if (local) local._cloudSynced = true;
        } catch (err) {
          // No marcar sincronizado lo que no se guardó: el pase (p. ej.
          // la reserva pendiente de Milk Shake) debe reintentarse y, si
          // es del propio usuario, el error se reporta en vez de perderse.
          if (account.id === this.user.uid) throw err;
        }
      }
      // Reseñas verificadas: una por folio bajo el aliado dueño. Crear una
      // sola vez; si ya existe, las reglas rechazan reescribirla y se ignora.
      for (const r of docs.reviews || []) {
        try {
          await this.db.collection('allies').doc(r.ownerId).collection('reviews').doc(r.folio).set(r);
        } catch (_) { /* ya registrada o pase aún sin sincronizar: se reintenta al guardar */ }
      }
      for (const p of account._issuedPasses || []) {
        if (p.status === 'Usado') {
          try {
            await this.db.collection('passes').doc(p.folio)
              .update({ status: 'Usado', usedAt: p.usedAt || new Date().toISOString() });
          } catch (_) { /* ya estaba usado */ }
        } else if (p.decisionStatus && p.decisionStatus !== 'pendiente') {
          try {
            const patch = { decisionStatus: p.decisionStatus,
              decisionAt: p.decisionAt || new Date().toISOString(),
              decisionReason: p.decisionReason || '' };
            if (p.decisionStatus === 'rechazada') patch.status = 'Cancelado';
            await this.db.collection('passes').doc(p.folio).update(patch);
          } catch (_) { /* ya estaba decidido */ }
        }
      }
      // Borra en la nube lo que el dueño eliminó en su panel. Solo el
      // dueño: un guardado del admin (aceptar/comisión) nunca poda líneas
      // ni servicios ajenos por venir de una copia incompleta.
      if (account.id === this.user.uid) try {
        const prune = async (sub, keepIds) => {
          const snap = await allyRef.collection(sub).get();
          const deletions = [];
          snap.forEach(doc => { if (!keepIds.has(doc.id)) deletions.push(doc.ref.delete()); });
          await Promise.all(deletions);
        };
        await prune('services', new Set(Object.keys(docs.services)));
        await prune('lines', new Set(Object.keys(docs.lines)));
        await prune('media', new Set(docs.media.map(m => m.id)));
        if (account._staffMembershipsLoaded) {
          await prune('fleetWorkers', new Set((docs.fleetWorkers || []).map(w => w.id)));
        }
      } catch (_) {}
      if (hash) this.savedHashes[account.id] = hash;
      return { ok: true, droppedMedia: docs.droppedMedia };
    },

    // Escrituras con debounce + cola: un solo guardado tras la ráfaga.
    queueSave(getAccounts) {
      if (!this.enabled || !this.user) return;
      this.pendingSave = getAccounts;
      this.lastSaveGetter = getAccounts;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        this.setStatus('sin-senal');
        return;
      }
      this.setStatus('guardando');
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(() => { this.flushSave(); }, 800);
    },
    async flushSave() {
      const getter = this.pendingSave || this.lastSaveGetter;
      if (!getter) return { ok: true };
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        this.pendingSave = getter;
        this.setStatus('sin-senal');
        return { ok: false, reason: 'sin-senal' };
      }
      this.pendingSave = null;
      this.setStatus('guardando');
      const accounts = getter() || [];
      let failed = false;
      this.lastForeignSaveErrors = [];
      for (const acc of accounts) {
        try { await this.saveAccount(acc); }
        catch (err) {
          // Un rechazo en una cuenta ajena (acción admin) se aísla: no
          // tumba el guardado propio ni marca error global. Su huella no
          // se actualiza, así que se reintenta en el próximo guardado.
          if (acc && this.user && acc.id === this.user.uid) failed = true;
          else this.lastForeignSaveErrors.push({ id: acc && acc.id, message: String(err && err.message || err) });
        }
      }
      if (failed) {
        this.pendingSave = getter;
        this.setStatus('error-guardado');
        return { ok: false, reason: 'error-guardado' };
      }
      this.setStatus('guardado');
      return { ok: true };
    },
    async retrySave() {
      if (!this.lastSaveGetter && !this.pendingSave) return { ok: true };
      this.pendingSave = this.pendingSave || this.lastSaveGetter;
      return this.flushSave();
    },

    // Escaneo en cualquier dispositivo: trae el pase por folio y lo marca
    // usado en transacción (usado no reingresa aunque dos escaneen a la vez).
    async fetchAndMarkPassUsed(folio) {
      if (!this.enabled) return { ok: false, reason: 'local' };
      const code = String(folio || '').trim().toUpperCase().replace(/^HYPE-WALLET\|/, '').split('|')[0];
      const ref = this.db.collection('passes').doc(code);
      let result = { ok: false, reason: 'invalid', pass: null };
      await this.db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists) { result = { ok: false, reason: 'invalid', pass: null }; return; }
        const pass = snap.data();
        if (pass.decisionStatus === 'pendiente') { result = { ok: false, reason: 'pending', pass }; return; }
        if (pass.decisionStatus === 'rechazada' || /cancel|rechaz/i.test(String(pass.status || ''))) {
          result = { ok: false, reason: 'cancelled', pass }; return;
        }
        if (pass.status === 'Usado') { result = { ok: false, reason: 'used', pass }; return; }
        const usedAt = new Date().toISOString();
        tx.update(ref, { status: 'Usado', usedAt });
        result = { ok: true, reason: 'verified', pass: { ...pass, status: 'Usado', usedAt } };
      });
      return result;
    }
  };

  return {
    ACTIVE, MAX_DOC_BYTES,
    accountToCloudDocs, cloudDocsToAccount, catalogAccountsFromDocs,
    mergeLocalIntoCloud, mergePasses, findLocalToMigrate, passToCloudDoc, prepareForFirstCloudSave, accountsToSave, accountSaveHash, accountsChanged,
    sanitizeBoardingPoints, sanitizePassBoarding,
    canReadUserDoc, canReadOffer, canOwnerSetStatus, canSetCommission, canMarkPassUsed,
    canDecideReservation, canFleetAction, sanitizeFunnelEvent, staffAccessCanPass,
    cloud
  };
});
