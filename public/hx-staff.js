// HX.PROTOTYPE — invitaciones y membresías de staff.
// Lógica pura compartida por navegador y pruebas. La nube guarda solo
// hashes: el token del enlace y el código corto viven en el dispositivo
// del dueño que los comparte, nunca en Firestore ni en el repositorio.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.HXStaff = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
  const ROLES = ['staff-escaneo', 'conductor-flotilla'];
  const TAXI_TYPES = ['HYPE GO', 'HYPE CONFORT', 'HYPE BY PRO'];
  const CODE_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // Crockford, sin confusos

  const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 160);
  const lower = (v) => clean(v, 254).toLowerCase();
  const isEmail = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lower(v));

  function whatsappDigits(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (digits.length === 10) digits = '52' + digits; // México
    return digits.length >= 11 && digits.length <= 15 ? digits : '';
  }
  function maskEmail(email) {
    const value = lower(email);
    if (!isEmail(value)) return '';
    const [name, domain] = value.split('@');
    return (name.slice(0, 2) || '*') + '***@' + domain;
  }
  function roleLabel(role) {
    return role === 'conductor-flotilla' ? 'Conductor de flotilla' : 'Escaneo de pases';
  }
  function statusLabel(status, invite) {
    const value = invite ? inviteStatusAt(invite) : status;
    return {
      pending: 'Pendiente', accepted: 'Aceptado', active: 'Activo',
      paused: 'Pausado', revoked: 'Revocado', expired: 'Vencido',
      superseded: 'Revocado'
    }[value] || 'Pendiente';
  }
  function scopeLabel(record) {
    const r = record || {};
    if (r.scopeType === 'service') return r.serviceName || 'Servicio asignado';
    if (r.scopeType === 'category') return r.categoryTitle || r.categoryId || 'Línea asignada';
    return 'Todos los servicios del dueño';
  }
  function permissionsFor(record) {
    const r = record || {};
    if (r.role === 'conductor-flotilla') {
      return {
        can: [
          'Entrar directo a Conductor con la unidad asignada',
          'Ponerse En línea y aceptar viajes ' + (r.serviceType || 'HYPE GO'),
          'Ver solo sus viajes, sus ganancias y Mis datos',
          'Escanear el QR del explorador al recogerlo'
        ],
        cannot: [
          'Ver ingresos de la flotilla ni precios de servicios',
          'Editar servicios, reservas financieras o datos del dueño',
          'Agregar, pausar o quitar a otro staff'
        ]
      };
    }
    return {
      can: [
        'Entrar directo a su espacio de escaneo',
        'Escanear o escribir el folio de pases de ' + scopeLabel(r).toLowerCase(),
        'Ver el resultado de verificación y marcar el pase como usado una sola vez'
      ],
      cannot: [
        'Ver precios, ingresos, comisiones ni reservas financieras',
        'Ver pases de otro dueño o fuera de su alcance',
        'Editar servicios o gestionar a otro staff'
      ]
    };
  }

  function randomBytes(length, injected) {
    if (injected) return Uint8Array.from(injected).slice(0, length);
    const bytes = new Uint8Array(length);
    const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    if (!cryptoObj || !cryptoObj.getRandomValues) throw new Error('crypto-no-disponible');
    cryptoObj.getRandomValues(bytes);
    return bytes;
  }
  function base64Url(bytes) {
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    const encoded = typeof btoa !== 'undefined'
      ? btoa(binary)
      : Buffer.from(bytes).toString('base64');
    return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
  function makeToken(injected) { return base64Url(randomBytes(32, injected)); }
  function makeCode(injected) {
    const bytes = randomBytes(12, injected);
    const chars = [...bytes].map(b => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
    return chars.slice(0, 4) + '-' + chars.slice(4, 8) + '-' + chars.slice(8, 12);
  }
  function normalizeCode(code) {
    return String(code || '').toUpperCase().replace(/[^0-9A-Z]/g, '')
      .replace(/O/g, '0').replace(/[IL]/g, '1');
  }
  async function sha256Hex(value) {
    const text = String(value || '');
    const cryptoObj = typeof globalThis !== 'undefined' ? globalThis.crypto : null;
    if (cryptoObj && cryptoObj.subtle && typeof TextEncoder !== 'undefined') {
      const digest = await cryptoObj.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Node sin Web Crypto expuesto (pruebas antiguas): mismo SHA-256.
    if (typeof require !== 'undefined') {
      return require('crypto').createHash('sha256').update(text).digest('hex');
    }
    throw new Error('sha256-no-disponible');
  }

  function normalizeScope(input) {
    const d = input || {};
    const scopeType = ['all', 'category', 'service'].includes(d.scopeType) ? d.scopeType : 'all';
    return {
      scopeType,
      categoryId: scopeType === 'all' ? '' : clean(d.categoryId, 64),
      categoryTitle: scopeType === 'all' ? '' : clean(d.categoryTitle, 120),
      serviceId: scopeType === 'service' ? clean(d.serviceId, 128) : '',
      serviceName: scopeType === 'service' ? clean(d.serviceName, 160) : ''
    };
  }
  function validateInviteInput(input) {
    const d = input || {};
    const role = ROLES.includes(d.role) ? d.role : 'staff-escaneo';
    const email = lower(d.email);
    const whatsapp = whatsappDigits(d.whatsapp);
    const scope = normalizeScope(d);
    if (d.email && !isEmail(email)) return { ok: false, error: 'Escribe un correo válido o déjalo vacío.' };
    if (d.whatsapp && !whatsapp) return { ok: false, error: 'Escribe un WhatsApp válido con lada o déjalo vacío.' };
    if (scope.scopeType === 'category' && !scope.categoryId) {
      return { ok: false, error: 'Elige la línea que podrá atender este staff.' };
    }
    if (scope.scopeType === 'service' && (!scope.serviceId || !scope.categoryId)) {
      return { ok: false, error: 'Elige el servicio que podrá atender este staff.' };
    }
    if (role === 'conductor-flotilla' && !clean(d.unitId || d.vehicle, 120)) {
      return { ok: false, error: 'Asigna una unidad o vehículo al conductor de flotilla.' };
    }
    return {
      ok: true,
      value: {
        role,
        name: clean(d.name, 100),
        email: isEmail(email) ? email : '',
        whatsapp,
        ...scope,
        serviceType: TAXI_TYPES.includes(d.serviceType) ? d.serviceType : 'HYPE GO',
        unitId: role === 'conductor-flotilla' ? clean(d.unitId, 80) : '',
        vehicle: role === 'conductor-flotilla' ? clean(d.vehicle, 120) : '',
        plates: role === 'conductor-flotilla' ? clean(d.plates, 32) : ''
      }
    };
  }

  // Documento público de invitación: su id es SHA-256(token). Sin el enlace
  // o el código no se puede localizar; el contacto exacto va aparte.
  function buildInvite(owner, input, opts) {
    const o = opts || {};
    const checked = validateInviteInput(input);
    if (!checked.ok) return checked;
    const now = Number(o.now) || Date.now();
    const value = checked.value;
    const invite = {
      ownerUid: clean(owner && (owner.uid || owner.id), 128),
      ownerName: clean(owner && owner.name, 120),
      businessName: clean((owner && (owner.businessName || owner.name)) || 'Colaborador Hype', 160),
      role: value.role,
      scopeType: value.scopeType,
      categoryId: value.categoryId,
      categoryTitle: value.categoryTitle,
      serviceId: value.serviceId,
      serviceName: value.serviceName,
      serviceType: value.serviceType,
      unitId: value.unitId,
      vehicle: value.vehicle,
      plates: value.plates,
      status: 'pending',
      emailRequired: !!value.email,
      invitedEmailMasked: maskEmail(value.email),
      createdAt: now,
      updatedAt: now,
      expiresAt: now + INVITE_TTL_MS,
      acceptedUid: '',
      acceptedEmail: '',
      acceptedAt: 0,
      lastAccessAt: 0,
      legacyStaffId: clean(o.legacyStaffId, 128),
      audit: [{ type: 'creada', at: now, actorUid: clean(owner && (owner.uid || owner.id), 128) }]
    };
    if (!invite.ownerUid) return { ok: false, error: 'Inicia sesión como colaborador para invitar staff.' };
    return {
      ok: true,
      invite,
      privateData: {
        ownerUid: invite.ownerUid,
        name: value.name,
        email: value.email,
        whatsapp: value.whatsapp,
        createdAt: now,
        updatedAt: now,
        audit: invite.audit.slice()
      }
    };
  }
  function inviteStatusAt(invite, now) {
    const inv = invite || {};
    const at = Number(now) || Date.now();
    if (inv.status === 'pending' && Number(inv.expiresAt) > 0 && at > Number(inv.expiresAt)) return 'expired';
    return inv.status || 'pending';
  }
  function canAcceptInvite(invite, actor, opts) {
    const o = opts || {};
    const inv = invite || {};
    const status = inviteStatusAt(inv, o.now);
    if (!actor || !actor.uid) return { ok: false, reason: 'sin-sesion', error: 'Identifícate con tu propia cuenta para aceptar.' };
    if (actor.uid === inv.ownerUid) return { ok: false, reason: 'dueno', error: 'Esta invitación es de tu propia cuenta; compártela con tu staff.' };
    if (status === 'accepted') return { ok: false, reason: 'usada', error: 'Esta invitación ya fue aceptada. Pide un enlace nuevo al dueño.' };
    if (status === 'paused') return { ok: false, reason: 'pausada', error: 'El dueño pausó esta invitación. Pídele que la reactive.' };
    if (status === 'revoked' || status === 'superseded') return { ok: false, reason: 'revocada', error: 'El dueño revocó esta invitación. Pide un enlace nuevo.' };
    if (status === 'expired') return { ok: false, reason: 'vencida', error: 'Esta invitación venció. Pide al dueño que regenere el enlace.' };
    if (status !== 'pending') return { ok: false, reason: 'estado', error: 'Esta invitación no está disponible.' };
    const invitedEmail = lower(o.invitedEmail);
    if (inv.emailRequired && invitedEmail && lower(actor.email) !== invitedEmail) {
      return { ok: false, reason: 'correo-distinto', error: 'Esta invitación es para otro correo. Entra con la cuenta invitada.' };
    }
    if (inv.emailRequired && !lower(actor.email)) {
      return { ok: false, reason: 'correo-requerido', error: 'Entra con la cuenta del correo invitado.' };
    }
    return { ok: true };
  }
  function membershipFromInvite(inviteId, invite, actor, opts) {
    const o = opts || {};
    const now = Number(o.now) || Date.now();
    const inv = invite || {};
    return {
      id: inviteId,
      inviteId,
      ownerUid: inv.ownerUid || '',
      ownerName: inv.ownerName || '',
      businessName: inv.businessName || '',
      staffUid: actor.uid,
      staffEmail: lower(actor.email),
      staffName: clean(o.staffName || actor.name || actor.displayName, 100),
      role: inv.role,
      scopeType: inv.scopeType || 'all',
      categoryId: inv.categoryId || '',
      categoryTitle: inv.categoryTitle || '',
      serviceId: inv.serviceId || '',
      serviceName: inv.serviceName || '',
      serviceType: inv.serviceType || 'HYPE GO',
      unitId: inv.unitId || '',
      vehicle: inv.vehicle || '',
      plates: inv.plates || '',
      status: 'active',
      active: true,
      acceptedAt: now,
      lastAccessAt: now,
      createdAt: now,
      updatedAt: now,
      legacyStaffId: inv.legacyStaffId || '',
      audit: [{ type: 'aceptada', at: now, actorUid: actor.uid }]
    };
  }
  function emptyAccessSummary(ownerUid, staffUid, staffEmail) {
    return {
      ownerUid: ownerUid || '', staffUid: staffUid || '', staffEmail: lower(staffEmail),
      status: 'revoked', active: false, roles: [], scanAll: false,
      scanCategoryIds: [], scanServiceIds: [], driverServiceTypes: [],
      membershipIds: [], lastMembershipId: '', lastAccessAt: 0, updatedAt: Date.now()
    };
  }
  function accessSummaryFromMemberships(ownerUid, staffUid, staffEmail, memberships, opts) {
    const summary = emptyAccessSummary(ownerUid, staffUid, staffEmail);
    const active = (memberships || []).filter(m => m && m.ownerUid === ownerUid
      && m.staffUid === staffUid && m.status === 'active' && m.active !== false);
    const add = (list, value) => { if (value && !list.includes(value)) list.push(value); };
    for (const m of active) {
      add(summary.roles, m.role);
      add(summary.membershipIds, m.id || m.inviteId);
      summary.lastAccessAt = Math.max(summary.lastAccessAt, Number(m.lastAccessAt) || 0);
      if (m.role === 'staff-escaneo') {
        if ((m.scopeType || 'all') === 'all') summary.scanAll = true;
        else if (m.scopeType === 'category') add(summary.scanCategoryIds, m.categoryId);
        else if (m.scopeType === 'service') add(summary.scanServiceIds, m.serviceId);
      }
      if (m.role === 'conductor-flotilla') add(summary.driverServiceTypes, m.serviceType || 'HYPE GO');
    }
    summary.status = active.length ? 'active'
      : (memberships || []).some(m => m && m.ownerUid === ownerUid && m.staffUid === staffUid && m.status === 'paused')
        ? 'paused' : 'revoked';
    summary.active = active.length > 0;
    summary.lastMembershipId = clean(opts && opts.lastMembershipId, 160);
    summary.updatedAt = Number(opts && opts.now) || Date.now();
    return summary;
  }
  function mergeAccessSummary(existing, membership, opts) {
    const base = existing && existing.ownerUid === membership.ownerUid && existing.staffUid === membership.staffUid
      ? JSON.parse(JSON.stringify(existing))
      : emptyAccessSummary(membership.ownerUid, membership.staffUid, membership.staffEmail);
    // Reconstruye solo el aporte nuevo sobre lo ya autorizado; las reglas
    // verifican que ningún arreglo crezca con valores ajenos a la membresía.
    const synthetic = (base.membershipIds || []).map(id => ({
      id, ownerUid: base.ownerUid, staffUid: base.staffUid, status: 'active', active: true,
      role: '', scopeType: 'none', lastAccessAt: base.lastAccessAt || 0
    }));
    const next = accessSummaryFromMemberships(base.ownerUid, base.staffUid,
      membership.staffEmail || base.staffEmail, synthetic.concat([membership]), opts);
    next.roles = [...new Set([...(base.roles || []), ...next.roles])];
    next.scanAll = !!(base.scanAll || next.scanAll);
    next.scanCategoryIds = [...new Set([...(base.scanCategoryIds || []), ...next.scanCategoryIds])];
    next.scanServiceIds = [...new Set([...(base.scanServiceIds || []), ...next.scanServiceIds])];
    next.driverServiceTypes = [...new Set([...(base.driverServiceTypes || []), ...next.driverServiceTypes])];
    next.membershipIds = [...new Set([...(base.membershipIds || []), ...next.membershipIds])];
    next.lastMembershipId = membership.id || membership.inviteId || '';
    next.status = 'active';
    next.active = true;
    return next;
  }
  function summaryCanAccessPass(summary, pass) {
    if (!summary || !pass || summary.status !== 'active' || summary.active === false) return false;
    if (summary.ownerUid !== pass.ownerId) return false;
    if (!(summary.roles || []).includes('staff-escaneo')) return false;
    return !!summary.scanAll
      || (summary.scanCategoryIds || []).includes(pass.categoryId)
      || (summary.scanServiceIds || []).includes(pass.serviceId);
  }
  function membershipCanAccessPass(membership, pass) {
    if (!membership || !pass || membership.status !== 'active' || membership.active === false) return false;
    if (membership.role !== 'staff-escaneo' || membership.ownerUid !== pass.ownerId) return false;
    if ((membership.scopeType || 'all') === 'all') return true;
    if (membership.scopeType === 'category') return membership.categoryId === pass.categoryId;
    if (membership.scopeType === 'service') return membership.serviceId === pass.serviceId;
    return false;
  }
  function legacyStaffRecord(member, owner) {
    const st = member || {};
    return {
      id: st.id || ('legacy-' + lower(st.email || st.whatsapp)),
      legacyStaffId: st.id || '',
      legacy: true,
      ownerUid: (owner && (owner.uid || owner.id)) || '',
      ownerName: (owner && owner.name) || '',
      businessName: (owner && (owner.businessName || owner.name)) || '',
      name: st.name || '',
      email: lower(st.email),
      whatsapp: whatsappDigits(st.whatsapp),
      role: ROLES.includes(st.role) ? st.role : 'staff-escaneo',
      scopeType: st.scopeType || 'all',
      categoryId: st.categoryId || '',
      categoryTitle: st.categoryTitle || '',
      serviceId: st.serviceId || '',
      serviceName: st.serviceName || '',
      serviceType: st.serviceType || 'HYPE GO',
      unitId: st.unitId || '', vehicle: st.vehicle || '', plates: st.plates || '',
      status: st.status || (st.active === false ? 'paused' : 'active'),
      active: st.active !== false,
      acceptedAt: st.acceptedAt || 0,
      lastAccessAt: st.lastAccessAt || 0,
      createdAt: st.createdAt || ''
    };
  }
  function inviteLink(baseUrl, token) {
    const base = String(baseUrl || '').split('#')[0];
    const separator = base.includes('?') ? '&' : '?';
    const withNative = /[?&]native=1(?:&|$)/.test(base) ? base : base + separator + 'native=1';
    return withNative + '#staffInvite=' + encodeURIComponent(token);
  }
  function parseInviteLocation(search, hash) {
    const fromHash = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    const fromSearch = new URLSearchParams(String(search || '').replace(/^\?/, ''));
    return {
      token: fromHash.get('staffInvite') || fromSearch.get('staffInvite') || '',
      code: fromHash.get('staffCode') || fromSearch.get('staffCode') || ''
    };
  }
  function shareText(invite, link, code) {
    const business = (invite && (invite.businessName || invite.ownerName)) || 'un colaborador Hype';
    return 'Te invito a entrar como ' + roleLabel(invite && invite.role).toLowerCase()
      + ' de ' + business + ' en HYPE XPERIENCE. Abre este enlace, identifícate con tu cuenta y acepta: '
      + link + ' Código: ' + code + '. Vence en 7 días y es de un solo uso.';
  }
  function whatsappLink(whatsapp, text) {
    const digits = whatsappDigits(whatsapp);
    return digits
      ? 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text)
      : 'https://wa.me/?text=' + encodeURIComponent(text);
  }

  return {
    INVITE_TTL_MS, ROLES, TAXI_TYPES,
    clean, lower, isEmail, whatsappDigits, maskEmail, roleLabel, statusLabel,
    scopeLabel, permissionsFor, makeToken, makeCode, normalizeCode, sha256Hex,
    normalizeScope, validateInviteInput, buildInvite, inviteStatusAt,
    canAcceptInvite, membershipFromInvite, emptyAccessSummary,
    accessSummaryFromMemberships, mergeAccessSummary, summaryCanAccessPass,
    membershipCanAccessPass, legacyStaffRecord, inviteLink, parseInviteLocation,
    shareText, whatsappLink
  };
});
