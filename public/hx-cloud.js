// HX.PROTOTYPE — persistencia en la nube (Firebase Auth + Firestore).
// Dos modos sin romperse:
//  - Sin config (window.HX_FIREBASE_CONFIG = null): modo local actual.
//  - Con config: Auth (Google + correo) y Firestore como fuente de verdad,
//    accesible desde cualquier dispositivo. Ver docs/FIREBASE.md.
//
// Modelo Firestore:
//  users/{uid}                 privado: perfil, alergias, entrevista, staff
//  allies/{uid}                nombre, whatsapp, tieneLineaActiva, staffEmails
//  allies/{uid}/lines/{cat}    línea de verificación (pública solo ACTIVE)
//  allies/{uid}/services/{id}  servicio (público solo ACTIVE)
//  allies/{uid}/media/{id}     una foto por documento (límite 1 MiB/doc)
//  passes/{folio}              pase QR (explorador crea; dueño/staff marca usado)
//  admins/{uid}                solo consola; habilita el panel One By Pro
//  audit/{id}                  solo admin
//  trips/{id}                  viaje HYPE TAXI en tiempo real
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXCloud = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const ACTIVE = 'ACTIVE';
  const MAX_DOC_BYTES = 900000; // Firestore: 1 MiB por documento
  const PUBLIC_ANSWER_KEYS = ['serviceName', 'businessName', 'brand', 'schedule', 'scheduleDays', 'scheduleFrom', 'scheduleTo', 'schedule24Confirmed', 'dock', 'zone', 'venue', 'capacity', 'pinLat', 'pinLng'];

  const clone = (v) => JSON.parse(JSON.stringify(v == null ? null : v));
  const byteLen = (v) => {
    const s = typeof v === 'string' ? v : JSON.stringify(v || '');
    return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s).length : s.length;
  };
  const isDataImage = (s) => typeof s === 'string' && s.startsWith('data:image/');
  const isBlobUrl = (s) => typeof s === 'string' && s.startsWith('blob:');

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
      interview[line.categoryId] = { answers: line.answers || {}, evidence: line.evidence || {} };
      const answersPublic = {};
      for (const k of PUBLIC_ANSWER_KEYS) if (line.answers && line.answers[k]) answersPublic[k] = line.answers[k];
      lines[line.categoryId] = {
        categoryId: line.categoryId,
        status: line.status || 'DRAFT',
        submittedAt: line.submittedAt || '',
        activatedAt: line.activatedAt || '',
        declineReason: line.declineReason || '',
        commissionPct: line.commissionPct != null ? line.commissionPct : null,
        answersPublic
      };
    }
    const mediaDocs = [];
    for (const [categoryId, list] of Object.entries(acc.media || {})) {
      for (const m of list || []) {
        if (!isDataImage(m.dataUrl)) { droppedMedia.push(m.id || m.name || categoryId); continue; }
        if (byteLen(m.dataUrl) > MAX_DOC_BYTES) { droppedMedia.push(m.id || m.name); continue; }
        mediaDocs.push({ id: m.id, categoryId, serviceId: '', kind: 'image', name: m.name || 'foto.jpg', dataUrl: m.dataUrl, cover: !!m.cover });
      }
    }
    const services = {};
    for (const svc of acc.services || []) {
      const mediaIds = [];
      (svc.media || []).forEach((m, i) => {
        if (m.kind === 'video' || isBlobUrl(m.src)) { droppedMedia.push(svc.id + ':video'); return; }
        if (isDataImage(m.src)) {
          if (byteLen(m.src) > MAX_DOC_BYTES) { droppedMedia.push(svc.id + ':' + i); return; }
          const id = svc.id + '-media-' + i;
          mediaDocs.push({ id, categoryId: svc.categoryId, serviceId: svc.id, kind: 'image', name: m.name || 'foto.jpg', dataUrl: m.src, cover: i === 0 });
          mediaIds.push(id);
        } else if (m.src) {
          mediaIds.push('ext:' + m.src);
        }
      });
      const { media, ...rest } = svc;
      services[svc.id] = { ...rest, ownerId: uid, mediaIds };
    }
    const profile = { ...(acc.profile || {}) };
    if (profile.photo && byteLen(profile.photo) > MAX_DOC_BYTES) { droppedMedia.push('profile-photo'); profile.photo = ''; }
    const tieneLineaActiva = Object.values(lines).some(l => l.status === ACTIVE)
      || Object.values(services).some(s => s.status === ACTIVE);
    return {
      uid,
      user: {
        name: acc.name || '', email: acc.email || '', whatsapp: acc.whatsapp || '',
        profile, staff: acc.staff || [], audit: acc.audit || [], interview,
        menuItems: (acc.menuItems || []).map(m => (m.photo && byteLen(m.photo) > MAX_DOC_BYTES) ? { ...m, photo: '' } : m),
        termsVersion: acc.termsVersion || '', termsAcceptedAt: acc.termsAcceptedAt || '',
        marketingOptIn: !!acc.marketingOptIn,
        migratedFromLocalId: o.migratedFromLocalId || acc.migratedFromLocalId || '',
        updatedAt: o.now || new Date().toISOString()
      },
      ally: {
        ownerUid: uid, name: acc.name || '', whatsapp: acc.whatsapp || '',
        tieneLineaActiva,
        menuItems: (lines['mesas-clubes'] && lines['mesas-clubes'].status === ACTIVE) ? (acc.menuItems || []) : [],
        staffEmails: (acc.staff || []).map(s => s.email).filter(Boolean),
        updatedAt: o.now || new Date().toISOString()
      },
      lines, services, media: mediaDocs,
      passes: (acc.passes || []).map(p => passToCloudDoc(p, acc)),
      droppedMedia
    };
  }

  function passToCloudDoc(pass, explorerAccount) {
    const p = clone(pass) || {};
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
        (media[m.categoryId] = media[m.categoryId] || []).push({ id: m.id, name: m.name, dataUrl: m.dataUrl, cover: !!m.cover });
      }
    }
    const lines = {};
    for (const line of Object.values(d.lines || {})) {
      const priv = (user.interview || {})[line.categoryId] || {};
      lines[line.categoryId] = {
        categoryId: line.categoryId, status: line.status || 'DRAFT',
        answers: { ...(line.answersPublic || {}), ...(priv.answers || {}) },
        evidence: priv.evidence || {},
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
        return m ? { kind: 'image', src: m.dataUrl, name: m.name || '' } : null;
      }).filter(Boolean);
      return { ...rest, ownerId: uid, media: mediaList };
    });
    return {
      id: uid,
      name: user.name || ally.name || '',
      email: user.email || '',
      passwordHash: '',
      whatsapp: user.whatsapp || ally.whatsapp || '',
      lines, media, services,
      passes: (d.passes || []).map(p => ({ ...p, explorerId: p.explorerUid || p.explorerId, _cloudSynced: true })),
      staff: user.staff || [],
      menuItems: user.menuItems || ally.menuItems || [],
      profile: user.profile || { photo: '', birthday: '', phone: '', allergies: [] },
      termsVersion: user.termsVersion || '',
      termsAcceptedAt: user.termsAcceptedAt || '',
      marketingOptIn: !!user.marketingOptIn,
      audit: user.audit || [],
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
      const acc = cloudDocsToAccount(entry.uid, {
        user: { name: (entry.ally || {}).name || '', whatsapp: (entry.ally || {}).whatsapp || '', menuItems: (entry.ally || {}).menuItems || [] },
        ally: entry.ally, lines,
        services: Object.fromEntries(services.map(s => [s.id, s])),
        media: entry.media || [], passes: []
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
    cloud.lines = cloud.lines || {};
    for (const [cat, line] of Object.entries(local.lines || {})) {
      if (!cloud.lines[cat]) cloud.lines[cat] = { ...line };
      else {
        // Respuestas/evidencia locales completan; estado y comisión: nube.
        cloud.lines[cat].answers = { ...(line.answers || {}), ...(cloud.lines[cat].answers || {}) };
        cloud.lines[cat].evidence = { ...(line.evidence || {}), ...(cloud.lines[cat].evidence || {}) };
      }
    }
    cloud.media = cloud.media || {};
    for (const [cat, list] of Object.entries(local.media || {})) {
      const existing = new Set((cloud.media[cat] || []).map(m => m.id));
      cloud.media[cat] = (cloud.media[cat] || []).concat((list || []).filter(m => !existing.has(m.id)));
    }
    const svcIds = new Set((cloud.services || []).map(s => s.id));
    cloud.services = (cloud.services || []).concat(
      (local.services || []).filter(s => !svcIds.has(s.id)).map(s => ({ ...s, ownerId: cloud.id })));
    const staffKeys = new Set((cloud.staff || []).map(s => s.email || s.whatsapp));
    cloud.staff = (cloud.staff || []).concat(
      (local.staff || []).filter(s => !staffKeys.has(s.email || s.whatsapp)));
    cloud.passes = mergePasses(cloud.passes || [], local.passes || [], cloud.id);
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
      const merged = { ...(prev || {}), ...p };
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
  function canSetCommission(actor, ownerUid) {
    return !!actor && actor.isAdmin; // ni el dueño se fija su comisión
  }
  function canMarkPassUsed(actor, pass, staffEmails) {
    if (!actor || !pass) return false;
    if (actor.isAdmin || actor.uid === pass.ownerId) return true;
    return !!actor.email && (staffEmails || []).includes(actor.email);
  }

  // ---------- Motor de sincronización (navegador, Firebase compat) ----------
  const cloud = {
    enabled: false, auth: null, db: null, user: null, isAdmin: false,
    status: 'local', listeners: [], saveTimer: null, pendingSave: null,
    setStatus(s) { this.status = s; this.listeners.forEach(fn => { try { fn(s); } catch (_) {} }); },
    onStatus(fn) { this.listeners.push(fn); },
    init(config) {
      if (!config || typeof window === 'undefined' || !window.firebase) {
        this.enabled = false; this.setStatus('local'); return false;
      }
      try {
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
      return cred.user;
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
      return this.db.collection('driverLocations')
        .where('publicVisible', '==', true)
        .onSnapshot((snap) => {
          const rows = [];
          snap.forEach(doc => rows.push({ id: doc.id, ...doc.data() }));
          onChange(rows);
        }, () => {});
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
      return this.db.collection('trips').where('explorerUid', '==', this.user.uid)
        .onSnapshot((snap) => {
          const rows = []; snap.forEach(d => rows.push({ id: d.id, ...d.data() }));
          onChange(rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)));
        }, () => {});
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
      const sub = (key, query) => query.onSnapshot((snap) => {
        const rows = []; snap.forEach(d => rows.push({ id: d.id, ...d.data() }));
        buckets[key] = rows; emit();
      }, () => {});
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
    async acceptTrip(tripId, driverName, coords) {
      if (!this.enabled || !this.user) return { ok: false, reason: 'local' };
      const ref = this.db.collection('trips').doc(tripId);
      let result = { ok: false, reason: 'taken' };
      await this.db.runTransaction(async (tx) => {
        const snap = await tx.get(ref);
        if (!snap.exists) { result = { ok: false, reason: 'missing' }; return; }
        const trip = snap.data();
        if (trip.status !== 'SOLICITADO' || trip.driverUid) { result = { ok: false, reason: 'taken' }; return; }
        const now = Date.now();
        tx.update(ref, {
          status: 'EN_CAMINO', driverUid: this.user.uid,
          driverName: String(driverName || '').slice(0, 80),
          driverLat: coords && Number.isFinite(Number(coords.lat)) ? Number(coords.lat) : null,
          driverLng: coords && Number.isFinite(Number(coords.lng)) ? Number(coords.lng) : null,
          driverLocationAt: coords ? now : 0, acceptedAt: now, updatedAt: now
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
      }));
      return catalogAccountsFromDocs([...byUid.values()]);
    },

    async loadAccount(uid) {
      const [userSnap, allySnap, linesSnap, svcSnap, mediaSnap, myPassesSnap, issuedSnap] = await Promise.all([
        this.db.collection('users').doc(uid).get(),
        this.db.collection('allies').doc(uid).get(),
        this.db.collection('allies').doc(uid).collection('lines').get(),
        this.db.collection('allies').doc(uid).collection('services').get(),
        this.db.collection('allies').doc(uid).collection('media').get(),
        this.db.collection('passes').where('explorerUid', '==', uid).get(),
        this.db.collection('passes').where('ownerId', '==', uid).get()
      ]);
      const lines = {}; linesSnap.forEach(d => { lines[d.id] = d.data(); });
      const services = {}; svcSnap.forEach(d => { services[d.id] = d.data(); });
      const media = []; mediaSnap.forEach(d => media.push({ id: d.id, ...d.data() }));
      const passes = []; myPassesSnap.forEach(d => passes.push(d.data()));
      const issued = []; issuedSnap.forEach(d => issued.push(d.data()));
      const account = cloudDocsToAccount(uid, {
        user: userSnap.exists ? userSnap.data() : null,
        ally: allySnap.exists ? allySnap.data() : null,
        lines, services, media, passes
      });
      account._issuedPasses = issued;
      account._existsInCloud = userSnap.exists || allySnap.exists;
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
      const docs = accountToCloudDocs(account, { uid: account.id, migratedFromLocalId: o.migratedFromLocalId });
      const batch = this.db.batch();
      batch.set(this.db.collection('users').doc(account.id), docs.user, { merge: true });
      // tieneLineaActiva lo controla admin en reglas; el dueño no lo cambia:
      // se escribe solo si es admin o si el documento aún no existe.
      const allyRef = this.db.collection('allies').doc(account.id);
      if (this.isAdmin || o.allyIsNew) batch.set(allyRef, docs.ally, { merge: true });
      else {
        const { tieneLineaActiva, ...allyRest } = docs.ally;
        batch.set(allyRef, allyRest, { merge: true });
      }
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
        } catch (_) { if (local) local._cloudSynced = true; }
      }
      for (const p of account._issuedPasses || []) {
        if (p.status === 'Usado') {
          try {
            await this.db.collection('passes').doc(p.folio)
              .update({ status: 'Usado', usedAt: p.usedAt || new Date().toISOString() });
          } catch (_) { /* ya estaba usado */ }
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
      } catch (_) {}
      return { ok: true, droppedMedia: docs.droppedMedia };
    },

    // Escrituras con debounce + cola: un solo guardado tras la ráfaga.
    queueSave(getAccounts) {
      if (!this.enabled || !this.user) return;
      this.pendingSave = getAccounts;
      this.setStatus('guardando');
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(async () => {
        const accounts = this.pendingSave ? this.pendingSave() : [];
        this.pendingSave = null;
        // Una cuenta que falle no corta a las demás: la aceptación del
        // admin se guarda aunque otra cuenta del registro dé error.
        let failed = false;
        for (const acc of accounts) {
          try { await this.saveAccount(acc); } catch (_) { failed = true; }
        }
        this.setStatus(failed || (typeof navigator !== 'undefined' && navigator.onLine === false)
          ? 'sin-conexion' : 'guardado');
      }, 800);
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
    mergeLocalIntoCloud, mergePasses, findLocalToMigrate, passToCloudDoc, prepareForFirstCloudSave, accountsToSave,
    canReadUserDoc, canReadOffer, canOwnerSetStatus, canSetCommission, canMarkPassUsed,
    cloud
  };
});
