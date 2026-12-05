/* Trichocunle OS — clinic management dashboard (prototype) */
{
const K = window.KUNE, C = K.clinic, e = K.esc, N = K.naira, NK = K.nairaK;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- icons ---------- */
const ic = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC = {
  overview: ic('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="4.5" rx="2"/><rect x="13.5" y="11" width="7" height="9.5" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/>'),
  calendar: ic('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  appointments: ic('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'),
  clients: ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c1.8.7 3 2.6 3.5 5.5"/>'),
  followups: ic('<path d="M4 12a8 8 0 1014-5.3"/><path d="M18 3v4h-4"/><path d="M12 8v4l3 2"/>'),
  services: ic('<path d="M4 7l8-4 8 4-8 4z"/><path d="M4 12l8 4 8-4M4 17l8 4 8-4"/>'),
  finance: ic('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><path d="M7 15h4"/>'),
  analytics: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  inventory: ic('<path d="M3.5 8L12 3.5 20.5 8v8L12 20.5 3.5 16z"/><path d="M3.5 8L12 12.5 20.5 8M12 12.5v8"/>'),
  settings: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.6 1.6 0 00-1.8-.3 1.6 1.6 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.6 1.6 0 00-1-1.5 1.6 1.6 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.6 1.6 0 00.3-1.8 1.6 1.6 0 00-1.5-1H3a2 2 0 010-4h.1a1.6 1.6 0 001.5-1 1.6 1.6 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.6 1.6 0 001.8.3H9a1.6 1.6 0 001-1.5V3a2 2 0 014 0v.1a1.6 1.6 0 001 1.5 1.6 1.6 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.6 1.6 0 00-.3 1.8V9a1.6 1.6 0 001.5 1H21a2 2 0 010 4h-.1a1.6 1.6 0 00-1.5 1z"/>'),
  site: ic('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>'),
  out: ic('<path d="M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 16l-4-4 4-4M6 12h10"/>'),
  check: ic('<path d="M4 12.5l5 5L20 6.5"/>'),
  bolt: ic('<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>'),
  trend: ic('<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'),
  alert: ic('<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>'),
  star: ic('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>'),
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5A9.5 9.5 0 003.8 16.8L2.5 21.5l4.8-1.3A9.5 9.5 0 1012 2.5zm4.3 11.5c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.4 6.4 0 01-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 00-.6.3 2.7 2.7 0 00-.9 2 4.7 4.7 0 001 2.5 10.8 10.8 0 004.1 3.6c1.5.7 2.1.7 2.9.6a2.4 2.4 0 001.6-1.1 2 2 0 00.1-1.1c0-.1-.2-.2-.4-.3z"/></svg>',
  mail: ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>'),
};
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#0c2a26" stroke="rgba(255,255,255,.15)"/><circle cx="20" cy="20" r="13" fill="none" stroke="#cdea5c" stroke-width="1.2" stroke-dasharray="1.5 2.6"/><path d="M15.5 28c0-6 2.4-7.4 2.4-12.2 0-2.6-1.2-4.4-1.2-4.4M22 28c0-6 2.4-7.4 2.4-12.2 0-2.6-1.2-4.4-1.2-4.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
$('#lg1').innerHTML = LOGO; $('#lg2').innerHTML = LOGO;

/* ---------- state ---------- */
const ST = Object.assign({ status: {}, prices: {}, off: {}, notes: {}, added: [], reminded: {}, stock: {}, settings: { email: true, wa: true, sms: false, deposit: true }, seen: [] }, K.store.get('kune_admin', {}));
const save = () => K.store.set('kune_admin', ST);
const D = K.buildData();
const TODAY = K.today(), TS = K.ymd(TODAY);
Object.entries(ST.prices).forEach(([id, p]) => { const s = K.svc(id); if (s) s.price = p; });
D.products.forEach((p) => { if (ST.stock[p.id] != null) p.stock = ST.stock[p.id]; });

function mergeExtra() {
  // bookings made on the public website + appointments added here
  const byPhone = {};
  D.clients.forEach((c) => (byPhone[c.phone.replace(/\D/g, '').slice(-10)] = c));
  const mk = (b, src) => {
    const key = (b.phone || '').replace(/\D/g, '').slice(-10);
    let c = byPhone[key];
    if (!c) {
      c = { id: 'W' + (D.clients.length + 1), name: b.name, female: true, joined: TS, phone: b.phone, email: b.email || '', area: '—', age: '—', hair: '—', cond: b.concern || 'Not sure', source: src, density0: 128, notes: b.notes || '' , web: true };
      D.clients.push(c); byPhone[key] = c;
    }
    return c;
  };
  K.siteBookings().forEach((b) => {
    const c = mk(b, 'Website');
    const s = K.svc(b.sid) || K.svc('consult');
    D.appts.push({ id: 'W-' + b.ref, cid: c.id, sid: s.id, date: b.date, time: b.time, dur: s.dur, price: b.price || s.price, status: 'pending', staff: 'Kunle', pay: b.pay === 'clinic' ? 'At clinic' : 'Paystack', source: 'Website', created: (b.created || '').slice(0, 10) || TS, web: true, ref: b.ref, concern: b.concern, notes: b.notes });
  });
  ST.added.forEach((a) => {
    const c = a.newClient ? mk(a.newClient, 'Walk-in') : D.clients.find((x) => x.id === a.cid);
    if (!c) return;
    D.appts.push(Object.assign({}, a, { cid: c.id }));
  });
}
mergeExtra();
const statusOf = (a) => ST.status[a.id] || a.status;
D.appts.forEach((a) => (a.status = statusOf(a)));
const CL = {}; D.clients.forEach((c) => (CL[c.id] = c));
function aggregate() {
  D.clients.forEach((c) => { c.visits = 0; c.spend = 0; c.last = null; c.next = null; c.ns = 0; c.cx = 0; c.appts = []; });
  D.appts.forEach((a) => { const c = CL[a.cid]; if (c) c.appts.push(a); });
  D.sales.forEach((x) => { const c = CL[x.cid]; if (c) c.spend += x.amt; });
  D.clients.forEach((c) => {
    c.appts.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    c.appts.forEach((a) => {
      if (a.status === 'completed') { c.visits++; c.spend += a.price; c.last = a.date; }
      if (a.status === 'noshow') c.ns++;
      if (a.status === 'cancelled') c.cx++;
      if (!c.next && a.date >= TS && (a.status === 'confirmed' || a.status === 'pending')) c.next = a.date;
    });
    if (ST.notes[c.id] != null) c.notes = ST.notes[c.id];
    c.tags = [];
    if (c.spend >= 600000) c.tags.push('vip');
    if ((TODAY - K.parse(c.joined)) / 864e5 <= 30) c.tags.push('new');
    if (c.last && !c.next && (TODAY - K.parse(c.last)) / 864e5 > 75 && c.visits > 0) c.tags.push('risk');
  });
}
aggregate();

/* ---------- helpers ---------- */
const inR = (d, a, b) => d >= a && d <= b;
const startOfWeek = (d) => { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); return x; };
function range(p, ref = TODAY) {
  let a, b, pa, pb, label;
  if (p === 'today') { a = b = ref; pa = pb = K.addDays(ref, -7); label = 'vs same day last week'; }
  else if (p === 'week') { a = startOfWeek(ref); b = K.addDays(a, 6); pa = K.addDays(a, -7); pb = K.addDays(b, -7); label = 'vs last week'; }
  else if (p === 'month') { a = new Date(ref.getFullYear(), ref.getMonth(), 1); b = new Date(ref.getFullYear(), ref.getMonth() + 1, 0); pa = new Date(ref.getFullYear(), ref.getMonth() - 1, 1); pb = new Date(ref.getFullYear(), ref.getMonth(), 0); label = 'vs last month'; }
  else { a = new Date(ref.getFullYear(), ref.getMonth() - 11, 1); b = new Date(ref.getFullYear(), ref.getMonth() + 1, 0); pa = new Date(ref.getFullYear() - 1, ref.getMonth() - 11, 1); pb = new Date(ref.getFullYear() - 1, ref.getMonth() + 1, 0); label = 'vs previous 12 months'; }
  return { a: K.ymd(a), b: K.ymd(b), pa: K.ymd(pa), pb: K.ymd(pb), label };
}
// for "month to date" comparisons, compare against the same number of days last period
function stats(a, b) {
  const L = D.appts.filter((x) => inR(x.date, a, b));
  const done = L.filter((x) => x.status === 'completed');
  const svc = done.reduce((t, x) => t + x.price, 0);
  const prod = D.sales.filter((x) => inR(x.date, a, b)).reduce((t, x) => t + x.amt, 0);
  const newC = D.clients.filter((c) => inR(c.joined, a, b)).length;
  return {
    list: L, total: L.length, done: done.length, pend: L.filter((x) => x.status === 'pending').length,
    conf: L.filter((x) => x.status === 'confirmed').length,
    cx: L.filter((x) => x.status === 'cancelled').length, ns: L.filter((x) => x.status === 'noshow').length,
    svc, prod, rev: svc + prod, newC, avg: done.length ? svc / done.length : 0,
    booked: L.filter((x) => x.status === 'confirmed' || x.status === 'pending').reduce((t, x) => t + x.price, 0),
  };
}
const pct = (a, b) => (b ? ((a - b) / b) * 100 : 0);
const delta = (a, b, inv) => { const p = pct(a, b); const good = inv ? p <= 0 : p >= 0; return `<span class="${good ? 'up' : 'dn'}">${p >= 0 ? '▲' : '▼'} ${Math.abs(p).toFixed(1)}%</span>`; };
const pill = (s) => `<span class="pill s-${s}">${{ completed: 'Completed', confirmed: 'Confirmed', pending: 'Pending', cancelled: 'Cancelled', noshow: 'No-show' }[s]}</span>`;
const svcName = (id) => (K.svc(id) || { name: id }).name;
const tags = (c) => c.tags.map((t) => `<span class="tag ${t}">${{ vip: 'VIP', new: 'New', risk: 'At risk' }[t]}</span>`).join('');
const who = (c, sub) => `<div class="who"><span class="av">${e(K.initials(c.name))}</span><span><b>${e(c.name)}</b><small>${sub == null ? e(c.phone) : sub}</small></span></div>`;
function monthKeys(n) { const out = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(TODAY.getFullYear(), TODAY.getMonth() - i, 1); out.push([d, K.ymd(d), K.ymd(new Date(d.getFullYear(), d.getMonth() + 1, 0))]); } return out; }
const toast = (m) => { const t = $('#toast'); t.innerHTML = IC.check + '<span>' + e(m) + '</span>'; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2800); };

/* tooltip */
const tip = $('#tip');
const showTip = (ev, html) => { tip.innerHTML = html; tip.classList.add('on'); const x = Math.min(ev.clientX + 14, innerWidth - tip.offsetWidth - 8); tip.style.left = x + 'px'; tip.style.top = ev.clientY - tip.offsetHeight - 12 + 'px'; };
const hideTip = () => tip.classList.remove('on');
document.addEventListener('mousemove', (ev) => { const t = ev.target.closest('[data-tip]'); if (t) showTip(ev, t.dataset.tip); else hideTip(); });

/* ---------- charts (SVG, drawn at real size) ---------- */
const ROs = [];
function chart(el, draw) { const ro = new ResizeObserver(() => draw(el.clientWidth, el.clientHeight)); ro.observe(el); ROs.push(ro); }
function barsChart(el, data, opt = {}) {
  // data: [{l, v, v2?, tip}] ; v2 stacked on v
  chart(el, (W, H) => {
    const pl = W < 520 ? 0 : 52, pb = 28, pt = 10, w = W - pl, h = H - pb - pt;
    const max = Math.max(...data.map((d) => d.v + (d.v2 || 0)), opt.target || 0) * 1.12 || 1;
    const step = niceStep(max / 4); const top = Math.ceil(max / step) * step;
    const y = (v) => pt + h - (v / top) * h;
    let s = '';
    for (let v = 0; v <= top; v += step) s += `<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="#ece9e3"/>` + (pl ? `<text x="${pl - 10}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#97a19d">${opt.fmt ? opt.fmt(v) : v}</text>` : '');
    const bw = w / data.length, g = Math.max(4, bw * 0.28);
    data.forEach((d, i) => {
      const x = pl + i * bw + g / 2, ww = bw - g;
      const last = i === data.length - 1;
      s += `<g data-tip="${e(d.tip || '')}"><rect x="${pl + i * bw}" y="${pt}" width="${bw}" height="${h}" fill="transparent"/>`;
      s += `<rect x="${x}" y="${y(d.v)}" width="${ww}" height="${Math.max(0, pt + h - y(d.v))}" rx="${Math.min(6, ww / 3)}" fill="${last && opt.hl ? '#cdea5c' : opt.c1 || '#1d4d46'}"/>`;
      if (d.v2) s += `<rect x="${x}" y="${y(d.v + d.v2)}" width="${ww}" height="${Math.max(0, y(d.v) - y(d.v + d.v2) - 2)}" rx="${Math.min(6, ww / 3)}" fill="${opt.c2 || '#9fb9b3'}"/>`;
      s += '</g>';
      if (W >= 420 || i % 2 === 0 || last) s += `<text x="${x + ww / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${last ? '#121a18' : '#97a19d'}" font-weight="${last ? 600 : 400}">${d.l}</text>`;
    });
    if (opt.target) s += `<line x1="${pl}" x2="${W}" y1="${y(opt.target)}" y2="${y(opt.target)}" stroke="#c2412d" stroke-dasharray="4 4"/><text x="${W}" y="${y(opt.target) - 6}" text-anchor="end" font-size="11" fill="#c2412d">Target ${opt.fmt(opt.target)}</text>`;
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
  });
}
function lineChart(el, series, labels, opt = {}) {
  // series: [{v:[...], c, fill}]
  chart(el, (W, H) => {
    const pl = W < 520 ? 0 : 40, pb = 26, pt = 10, w = W - pl - 8, h = H - pb - pt;
    const max = Math.max(...series.flatMap((s) => s.v)) * 1.15 || 1;
    const step = niceStep(max / 4), top = Math.ceil(max / step) * step;
    const n = labels.length, x = (i) => pl + (i / (n - 1)) * w, y = (v) => pt + h - (v / top) * h;
    let s = '';
    for (let v = 0; v <= top; v += step) s += `<line x1="${pl}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="#ece9e3"/>` + (pl ? `<text x="${pl - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#97a19d">${opt.fmt ? opt.fmt(v) : Math.round(v)}</text>` : '');
    series.forEach((se) => {
      const pts = se.v.map((v, i) => [x(i), y(v)]);
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
      if (se.fill) s += `<path d="${d}L${x(n - 1)} ${pt + h}L${x(0)} ${pt + h}Z" fill="${se.fill}"/>`;
      s += `<path d="${d}" fill="none" stroke="${se.c}" stroke-width="${se.w || 2.2}" stroke-linejoin="round" ${se.dash ? 'stroke-dasharray="5 5"' : ''}/>`;
    });
    const every = Math.ceil(n / (W < 520 ? 4 : 8));
    labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) s += `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}" font-size="11" fill="#97a19d">${l}</text>`; });
    const bw = w / (n - 1);
    labels.forEach((l, i) => { s += `<rect x="${x(i) - bw / 2}" y="${pt}" width="${bw}" height="${h}" fill="transparent" data-tip="${e(opt.tip ? opt.tip(i) : l)}"/>`; });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
  });
}
function spark(v, c = '#1d4d46') {
  const W = 84, H = 30, max = Math.max(...v), min = Math.min(...v), r = max - min || 1;
  const d = v.map((x, i) => (i ? 'L' : 'M') + ((i / (v.length - 1)) * W).toFixed(1) + ' ' + (H - 3 - ((x - min) / r) * (H - 6)).toFixed(1)).join('');
  return `<svg class="sk" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(x || 1))); const m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
const hbars = (rows, fmt, color) => { const max = Math.max(...rows.map((r) => r[1])) || 1; return `<div class="hb">${rows.map(([l, v, sub]) => `<div class="r"><span>${e(l)}</span><b class="num nw">${fmt ? fmt(v) : v}${sub ? ` <small style="color:var(--soft);font-weight:400">${sub}</small>` : ''}</b><div class="bar"><span style="width:${(v / max) * 100}%;background:${color || 'var(--sp3)'}"></span></div></div>`).join('')}</div>`; };

/* ---------- shell ---------- */
const NAV = [
  ['Clinic', [['overview', 'Overview'], ['calendar', 'Calendar'], ['appointments', 'Appointments'], ['clients', 'Patients'], ['followups', 'Follow-ups']]],
  ['Business', [['finance', 'Finance'], ['analytics', 'Analytics'], ['services', 'Services & pricing'], ['inventory', 'Inventory']]],
  ['System', [['settings', 'Settings']]],
];
function renderSB(cur) {
  const pend = D.appts.filter((a) => a.status === 'pending' && a.date >= TS).length;
  const fu = followups().length;
  $('#sb').innerHTML = `<div class="brand">${LOGO}<span><b>Trichocunle</b><small>Clinic OS</small></span></div>` +
    NAV.map(([g, items]) => `<div class="grp">${g}</div>` + items.map(([k, t]) => `<a href="#${k}" class="${k === cur ? 'on' : ''}">${IC[k]}${t}${k === 'appointments' && pend ? `<span class="ct">${pend}</span>` : ''}${k === 'followups' && fu ? `<span class="ct">${fu}</span>` : ''}</a>`).join('')).join('') +
    `<a href="../index.html" target="_blank" rel="noopener" style="margin-top:12px">${IC.site}View website</a>` +
    `<div class="me"><span class="av">KB</span><span><b>${C.lead}</b><small>Lead trichologist</small></span><button id="lo" aria-label="Sign out" title="Sign out">${IC.out.replace('<svg', '<svg width="18" height="18"')}</button></div>`;
  $('#lo').onclick = () => { sessionStorage.removeItem('kune_auth'); location.hash = ''; location.reload(); };
}
$('#today').textContent = K.DAYS[TODAY.getDay()] + ', ' + TODAY.getDate() + ' ' + K.MONTHS_L[TODAY.getMonth()] + ' ' + TODAY.getFullYear();

/* drawer / modal */
const openDrawer = (title, html) => { $('#dt').textContent = title; $('#db').innerHTML = html; $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); $('#db').scrollTop = 0; };
const closeAll = () => { $('#drawer').classList.remove('on'); $('#modal').classList.remove('on'); $('#scrim').classList.remove('on'); };
$('#dx').onclick = closeAll; $('#scrim').onclick = closeAll;
addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeAll(); });
const openModal = (html) => { $('#modal').innerHTML = html; $('#modal').classList.add('on'); $('#scrim').classList.add('on'); const f = $('#modal input,#modal select'); if (f) f.focus(); };

/* ---------- appointment drawer ---------- */
function apptDrawer(id) {
  const a = D.appts.find((x) => x.id === id); if (!a) return;
  const c = CL[a.cid], s = K.svc(a.sid) || { name: a.sid };
  const acts = [];
  if (a.status === 'pending') acts.push(['confirmed', 'Confirm booking', 'btn-p']);
  if (['pending', 'confirmed'].includes(a.status)) acts.push(['completed', 'Mark completed', 'btn-ok'], ['noshow', 'No-show', 'btn-o'], ['cancelled', 'Cancel', 'btn-d']);
  if (['cancelled', 'noshow'].includes(a.status)) acts.push(['confirmed', 'Restore booking', 'btn-o']);
  openDrawer('Appointment', `
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><div><small style="color:var(--soft)">${a.ref ? 'Online booking ' + e(a.ref) : a.id}</small><div class="big" style="margin-top:6px">${e(s.name)}</div></div>${pill(a.status)}</div>
    <div class="kv"><div><small>Date</small><b>${K.fmtDate(a.date)}</b></div><div><small>Time</small><b>${K.fmtTime(a.time)} · ${a.dur} min</b></div><div><small>Practitioner</small><b>${a.staff}</b></div><div><small>Price</small><b>${N(a.price)}</b></div><div><small>Payment</small><b>${e(a.pay)}</b></div><div><small>Source</small><b>${e(a.source)}</b></div></div>
    ${a.concern || a.notes ? `<div class="card" style="background:var(--bg);border:0"><h3>From the booking form</h3>${a.concern ? `<p style="margin:0"><b>Concern:</b> ${e(a.concern)}</p>` : ''}${a.notes ? `<p style="margin:6px 0 0">${e(a.notes)}</p>` : ''}</div>` : ''}
    <div class="card"><h3>Patient <button class="btn btn-o btn-s" id="vp">Open record</button></h3>${who(c, e(c.phone) + ' · ' + e(c.email))}<div style="margin-top:12px">${tags(c)}<span class="tag">${e(c.cond)}</span></div></div>
    <div style="display:flex;flex-wrap:wrap;gap:10px">${acts.map(([st, t, cl]) => `<button class="btn ${cl}" data-st="${st}">${t}</button>`).join('')}<a class="btn btn-o" href="https://wa.me/234${c.phone.replace(/\D/g, '').slice(-10)}" target="_blank" rel="noopener">${IC.wa.replace('<svg', '<svg width="16" height="16"')}WhatsApp</a></div>
    ${ST.settings.email ? `<div class="mailp"><div class="mh">${IC.mail.replace('<svg', '<svg width="14" height="14" style="vertical-align:-2px"')} Email alert sent to ${C.email} when this was booked</div><div class="mb">New booking: <b>${e(c.name)}</b> · ${e(s.name)} · ${K.fmtDate(a.date)}, ${K.fmtTime(a.time)}</div></div>` : ''}`);
  $('#vp').onclick = () => clientDrawer(c.id);
  $$('#db [data-st]').forEach((b) => (b.onclick = () => {
    ST.status[a.id] = b.dataset.st; a.status = b.dataset.st; save(); aggregate();
    toast({ confirmed: 'Booking confirmed. The patient has been notified.', completed: 'Marked as completed. Revenue updated.', cancelled: 'Appointment cancelled.', noshow: 'Marked as no-show.' }[b.dataset.st]);
    apptDrawer(a.id); route(true);
  }));
}

/* ---------- client drawer ---------- */
function clientDrawer(cid) {
  const c = CL[cid]; if (!c) return;
  const hist = [...c.appts].reverse();
  const tx = hist.filter((a) => a.status === 'completed');
  // treatment progress: density readings at each mapping / consult / review
  let dens = c.density0; const pts = [];
  c.appts.filter((a) => a.status === 'completed').forEach((a, i) => { if (i) dens += ['prp', 'prp3', 'micro', 'laser', 'traction', 'men'].includes(a.sid) ? 4 + (a.id.charCodeAt(a.id.length - 1) % 5) : 1; pts.push([a.date, dens]); });
  const gain = pts.length > 1 ? pts[pts.length - 1][1] - pts[0][1] : 0;
  const prpDone = c.appts.filter((a) => a.sid.startsWith('prp') && a.status === 'completed').length;
  openDrawer('Patient record', `
    <div style="display:flex;gap:16px;align-items:center"><span class="av big2">${e(K.initials(c.name))}</span><div><div class="big">${e(c.name)}</div><small style="color:var(--soft)">Patient ${c.id} · since ${K.fmtDate(c.joined)} ${K.parse(c.joined).getFullYear()}</small><div style="margin-top:6px">${tags(c)}</div></div></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn btn-p btn-s" id="bkc">Book appointment</button><a class="btn btn-o btn-s" href="https://wa.me/234${c.phone.replace(/\D/g, '').slice(-10)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-o btn-s" href="mailto:${e(c.email)}">Email</a></div>
    <div class="kv" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div><small>Visits</small><b>${c.visits}</b></div><div><small>Lifetime spend</small><b class="nw">${NK(c.spend)}</b></div><div><small>No-shows</small><b>${c.ns}</b></div><div><small>Next visit</small><b>${c.next ? K.fmtDate(c.next) : '—'}</b></div></div>
    <div class="card"><h3>Hair & scalp profile</h3><div class="kv"><div><small>Main condition</small><b>${e(c.cond)}</b></div><div><small>Hair type</small><b>${e(c.hair)}</b></div><div><small>Phone</small><b>${e(c.phone)}</b></div><div><small>Area</small><b>${e(c.area)}</b></div><div><small>Age</small><b>${e(c.age)}</b></div><div><small>Found us via</small><b>${e(c.source)}</b></div></div></div>
    ${pts.length > 1 ? `<div class="card"><h3>Follicle density <small>per cm², crown point</small></h3><div style="display:flex;gap:18px;align-items:baseline;margin-bottom:8px"><span class="big">${pts[pts.length - 1][1]}</span><span class="${gain >= 0 ? 'up' : 'dn'}" style="font-weight:600">▲ ${gain} since first visit</span></div><div class="fig" id="dfig" style="height:150px"></div>${prpDone ? `<p style="margin:10px 0 0;font-size:13px;color:var(--soft)">PRP course: ${Math.min(prpDone, 3)} of 3 sessions done</p>` : ''}</div>` : ''}
    <div class="card"><h3>Clinical notes <small>private</small></h3><div class="fl" style="margin:0"><textarea id="nt">${e(c.notes)}</textarea></div><button class="btn btn-o btn-s" id="sn">Save note</button></div>
    <div class="card"><h3>Treatment history <small>${hist.length} appointments</small></h3><div class="tl2">${hist.slice(0, 14).map((a) => `<div class="it ${a.status === 'completed' ? 'c' : ''}"><span class="dt"></span><span><b style="font-weight:600">${e(svcName(a.sid))}</b><br><small>${K.fmtDate(a.date)} ${K.parse(a.date).getFullYear()} · ${K.fmtTime(a.time)} · ${a.staff}</small></span><span style="text-align:right">${pill(a.status)}<br><small class="num">${N(a.price)}</small></span></div>`).join('')}</div></div>`);
  if (pts.length > 1) lineChart($('#dfig'), [{ v: pts.map((p) => p[1]), c: '#1d4d46', fill: 'rgba(29,77,70,.08)' }], pts.map((p) => K.MONTHS[K.parse(p[0]).getMonth()]), { tip: (i) => K.fmtDate(pts[i][0]) + ': ' + pts[i][1] + ' / cm²' });
  $('#sn').onclick = () => { ST.notes[c.id] = $('#nt').value; c.notes = $('#nt').value; save(); toast('Note saved to patient record.'); };
  $('#bkc').onclick = () => newAppt(c.id);
}

/* ---------- new appointment modal ---------- */
function newAppt(cid, date, time) {
  const d0 = date || K.ymd(K.addDays(TODAY, 1));
  openModal(`<h2>New appointment</h2><form id="na" novalidate>
   <div class="fl"><label for="nc">Patient</label><select id="nc"><option value="">New patient…</option>${[...D.clients].sort((a, b) => a.name.localeCompare(b.name)).map((c) => `<option value="${c.id}" ${c.id === cid ? 'selected' : ''}>${e(c.name)} · ${e(c.phone)}</option>`).join('')}</select></div>
   <div id="nn" ${cid ? 'hidden' : ''}><div class="kv" style="gap:10px;background:none"><div class="fl" style="background:none;padding:0"><label for="nn1">Full name</label><input id="nn1"></div><div class="fl" style="background:none;padding:0"><label for="nn2">Phone</label><input id="nn2" type="tel"></div></div></div>
   <div class="fl"><label for="ns">Treatment</label><select id="ns">${K.services.filter((s) => !ST.off[s.id]).map((s) => `<option value="${s.id}">${e(s.name)} · ${N(s.price)}</option>`).join('')}</select></div>
   <div class="kv" style="gap:10px;background:none"><div class="fl" style="background:none;padding:0"><label for="nd">Date</label><input id="nd" type="date" value="${d0}"></div><div class="fl" style="background:none;padding:0"><label for="ntm">Time</label><input id="ntm" type="time" value="${time || '10:00'}" step="1800"></div></div>
   <div class="fl"><label for="nst">Practitioner</label><select id="nst"><option>Kunle</option><option>Amaka</option></select></div>
   <p id="ner" style="color:var(--bad);font-size:13px;min-height:18px;margin:0"></p>
   <div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn btn-o" id="ncx">Cancel</button><button class="btn btn-p">Save appointment</button></div></form>`);
  $('#nc').onchange = () => ($('#nn').hidden = !!$('#nc').value);
  $('#ncx').onclick = closeAll;
  $('#na').onsubmit = (ev) => {
    ev.preventDefault();
    const s = K.svc($('#ns').value), id = 'M' + Date.now();
    const a = { id, sid: s.id, date: $('#nd').value, time: $('#ntm').value, dur: s.dur, price: s.price, status: 'confirmed', staff: $('#nst').value, pay: 'At clinic', source: 'Added by staff', created: TS };
    if (!a.date || !a.time) { $('#ner').textContent = 'Choose a date and time.'; return; }
    if ($('#nc').value) a.cid = $('#nc').value;
    else { const n = $('#nn1').value.trim(), p = $('#nn2').value.trim(); if (!n || !p) { $('#ner').textContent = 'Enter the new patient’s name and phone.'; return; } a.newClient = { name: n, phone: p }; }
    ST.added.push(a); save();
    let c = a.cid ? CL[a.cid] : null;
    if (!c) { c = { id: 'W' + (D.clients.length + 1), name: a.newClient.name, female: true, joined: TS, phone: a.newClient.phone, email: '', area: '—', age: '—', hair: '—', cond: 'Not sure', source: 'Walk-in', density0: 128, notes: '' }; D.clients.push(c); CL[c.id] = c; }
    D.appts.push(Object.assign({}, a, { cid: c.id })); aggregate();
    closeAll(); toast('Appointment saved for ' + c.name + ' on ' + K.fmtDate(a.date) + '.'); route(true);
  };
}
$('#newA').onclick = () => newAppt();

/* ---------- global search ---------- */
$('#gs').addEventListener('input', () => {
  const q = $('#gs').value.trim().toLowerCase(), r = $('#sres');
  if (q.length < 2) { r.classList.remove('on'); return; }
  const hits = D.clients.filter((c) => c.name.toLowerCase().includes(q) || c.phone.replace(/\s/g, '').includes(q.replace(/\s/g, ''))).slice(0, 7);
  r.innerHTML = hits.length ? hits.map((c) => `<button data-c="${c.id}">${who(c, e(c.cond) + ' · ' + c.visits + ' visits')}</button>`).join('') : '<div class="empty" style="padding:16px">No patients found</div>';
  r.classList.add('on');
  $$('button', r).forEach((b) => (b.onclick = () => { r.classList.remove('on'); $('#gs').value = ''; clientDrawer(b.dataset.c); }));
});
document.addEventListener('click', (ev) => { if (!ev.target.closest('.search')) $('#sres').classList.remove('on'); });

/* notifications = new online bookings */
function webNew() { return D.appts.filter((a) => a.web && !ST.seen.includes(a.id)); }
$('#bdot').hidden = !webNew().length;
$('#bell').onclick = () => {
  const L = D.appts.filter((a) => a.web).sort((a, b) => b.id.localeCompare(a.id));
  const recent = D.appts.filter((a) => a.created >= K.ymd(K.addDays(TODAY, -2)) && !a.web).slice(-6).reverse();
  openDrawer('Notifications', `<p style="margin:0;color:var(--soft)">Email alerts for new bookings go to <b>${C.email}</b>.</p>` +
    (L.length ? `<div class="card"><h3>From the website</h3>${L.map((a) => `<button class="si" data-a="${a.id}"><span class="t">${K.fmtTime(a.time)}<small>${K.fmtDate(a.date)}</small></span><span class="ln" style="background:var(--acc2)"></span><span><b>${e(CL[a.cid].name)}</b><small>${e(svcName(a.sid))}</small></span>${pill(a.status)}</button>`).join('')}</div>` : `<div class="card"><h3>From the website</h3><p style="margin:0;color:var(--soft)">No online bookings yet. Try booking on the website: it appears here instantly.</p></div>`) +
    `<div class="card"><h3>Recent bookings</h3>${recent.map((a) => `<button class="si" data-a="${a.id}"><span class="t">${K.fmtTime(a.time)}<small>${K.fmtDate(a.date)}</small></span><span class="ln"></span><span><b>${e(CL[a.cid].name)}</b><small>${e(svcName(a.sid))} · via ${e(a.source)}</small></span>${pill(a.status)}</button>`).join('')}</div>`);
  $$('#db [data-a]').forEach((b) => (b.onclick = () => apptDrawer(b.dataset.a)));
  ST.seen = L.map((a) => a.id); save(); $('#bdot').hidden = true;
};

/* ---------- views ---------- */
let PER = 'month';
const V = {};

V.overview = () => {
  const r = range(PER), cur = stats(r.a, r.b);
  // compare like for like: period to date vs same span last period
  const span = Math.round((Math.min(+TODAY, +K.parse(r.b)) - K.parse(r.a)) / 864e5);
  const prevTD = stats(r.pa, K.ymd(K.addDays(K.parse(r.pa), span)));
  const curTD = stats(r.a, K.ymd(K.addDays(K.parse(r.a), span)));
  const hr = new Date().getHours();
  const todayL = D.appts.filter((a) => a.date === TS).sort((a, b) => a.time.localeCompare(b.time));
  const mk = monthKeys(12);
  const monthly = mk.map(([d, a, b]) => { const s = stats(a, b); return { d, s }; });
  const target = 9000000;
  const thisM = monthly[11].s;
  const ins = insights();
  const rateC = cur.total ? ((cur.cx + cur.ns) / cur.total) * 100 : 0;
  const dayRev = []; for (let i = 13; i >= 0; i--) { const d = K.ymd(K.addDays(TODAY, -i)); dayRev.push(stats(d, d)); }
  return `
  <div class="ph"><div><h1>Good ${hr < 12 ? 'morning' : hr < 17 ? 'afternoon' : 'evening'}, Kunle.</h1><p>${todayL.length} appointments today · ${cur.pend} waiting for confirmation · ${followups().length} patients due a follow-up</p></div>
  <div class="seg" id="per">${[['today', 'Today'], ['week', 'This week'], ['month', 'This month'], ['year', '12 months']].map(([k, t]) => `<button class="${k === PER ? 'on' : ''}" data-p="${k}">${t}</button>`).join('')}</div></div>
  <div class="kpis">
    <div class="kpi hero"><small>Revenue · ${PER === 'year' ? 'last 12 months' : PER === 'today' ? 'today' : 'so far'}</small><b class="num">${N(cur.rev)}</b><div class="d">${delta(curTD.rev, prevTD.rev)} <span>${r.label}</span></div>${spark(dayRev.map((s) => s.rev), '#cdea5c')}</div>
    <div class="kpi"><small><i style="background:var(--info)"></i>Total bookings</small><b class="num">${cur.total}</b><div class="d">${delta(curTD.total, prevTD.total)} <span>${r.label}</span></div>${spark(dayRev.map((s) => s.total))}</div>
    <div class="kpi"><small><i style="background:var(--ok)"></i>Completed</small><b class="num">${cur.done}</b><div class="d"><span>${cur.conf} confirmed and ${cur.pend} pending still to come</span></div></div>
    <div class="kpi"><small><i style="background:var(--bad)"></i>Cancellations & no-shows</small><b class="num">${cur.cx + cur.ns}</b><div class="d">${delta(curTD.cx + curTD.ns, prevTD.cx + prevTD.ns, true)} <span>${rateC.toFixed(1)}% of bookings</span></div></div>
    <div class="kpi"><small><i style="background:var(--warn)"></i>Pending approval</small><b class="num">${cur.pend}</b><div class="d"><span>${N(cur.booked)} booked revenue ahead</span></div></div>
    <div class="kpi"><small><i style="background:var(--sp3)"></i>New patients</small><b class="num">${cur.newC}</b><div class="d">${delta(curTD.newC, prevTD.newC)} <span>${r.label}</span></div></div>
    <div class="kpi"><small><i style="background:#b08d2f"></i>Average ticket</small><b class="num">${N(cur.avg)}</b><div class="d">${delta(curTD.avg, prevTD.avg)} <span>per completed visit</span></div></div>
    <div class="kpi"><small><i style="background:var(--acc2)"></i>Product sales</small><b class="num">${N(cur.prod)}</b><div class="d">${delta(curTD.prod, prevTD.prod)} <span>${cur.rev ? ((cur.prod / cur.rev) * 100).toFixed(0) : 0}% of revenue</span></div></div>
  </div>
  <div class="g g21">
    <div class="card"><h3>Monthly revenue <span class="lg"><span><i style="background:#1d4d46"></i>Treatments</span><span><i style="background:#9fb9b3"></i>Products</span><span><i style="background:#c2412d;height:2px"></i>Target</span></span></h3><div class="fig" id="f1"></div></div>
    <div class="card goal"><h3>${K.MONTHS_L[TODAY.getMonth()]} target <small>${N(target)}</small></h3><div class="big num">${N(thisM.rev)}</div><div class="track"><span style="width:${Math.min(100, (thisM.rev / target) * 100)}%"></span></div><small style="color:var(--soft)">${((thisM.rev / target) * 100).toFixed(0)}% reached · ${N(thisM.booked)} more already booked this month</small>
      <h3 style="margin-top:22px">Today's chair <small>${todayL.filter((a) => a.status === 'completed').length} of ${todayL.length} done</small></h3>
      <div class="sched" style="max-height:330px;overflow-y:auto;margin-right:-8px;padding-right:4px">${todayL.length ? todayL.map((a) => `<button class="si" data-a="${a.id}"><span class="t">${K.fmtTime(a.time)}<small>${a.dur} min</small></span><span class="ln" style="background:${a.staff === 'Kunle' ? 'var(--sp3)' : '#b08d2f'}"></span><span><b>${e(CL[a.cid].name)}</b><small>${e(svcName(a.sid))} · ${a.staff}</small></span>${pill(a.status)}</button>`).join('') : '<p class="empty">No appointments today.</p>'}</div></div>
  </div>
  <div class="g g3">
    <div class="card"><h3>Weekly bookings <small>last 12 weeks</small></h3><div class="fig" id="f2" style="height:220px"></div></div>
    <div class="card"><h3>Appointment status <small>${PER === 'year' ? '12 months' : 'this period'}</small></h3>${statusMix(cur)}</div>
    <div class="card"><h3>Smart insights <small>updated live</small></h3><div class="ins">${ins.map(([i, t, d]) => `<div class="in"><span class="ic">${IC[i]}</span><span><b>${t}</b><p>${d}</p></span></div>`).join('')}</div></div>
  </div>
  <div class="g g2">
    <div class="card"><h3>Waiting for confirmation <a href="#appointments" class="btn btn-o btn-s" data-f="pending">See all</a></h3>${pendingTable(6)}</div>
    <div class="card"><h3>Top treatments by revenue <small>${PER === 'year' ? '12 months' : 'this period'}</small></h3>${hbars(svcRev(cur.list).slice(0, 6), NK)}</div>
  </div>`;
};
V.overview.after = () => {
  const mk = monthKeys(12);
  barsChart($('#f1'), mk.map(([d, a, b]) => { const s = stats(a, b); return { l: K.MONTHS[d.getMonth()], v: s.svc, v2: s.prod, tip: `${K.MONTHS_L[d.getMonth()]} ${d.getFullYear()}: ${N(s.rev)} · ${s.done} visits` }; }), { fmt: NK, target: 9000000 });
  const wk0 = startOfWeek(TODAY); const wks = []; for (let i = 11; i >= 0; i--) wks.push(K.addDays(wk0, -7 * i));
  barsChart($('#f2'), wks.map((w) => { const a = K.ymd(w), b = K.ymd(K.addDays(w, 6)); const n = D.appts.filter((x) => inR(x.date, a, b) && x.status !== 'cancelled').length; return { l: w.getDate() + ' ' + K.MONTHS[w.getMonth()].slice(0, 3), v: n, tip: 'Week of ' + K.fmtDate(w) + ': ' + n + ' bookings' }; }), { hl: 1 });
  $$('#per button').forEach((b) => (b.onclick = () => { PER = b.dataset.p; route(true); }));
};
function statusMix(s) {
  const parts = [['completed', s.done, '#2f8a57'], ['confirmed', s.conf, '#2d6cb5'], ['pending', s.pend, '#b7791f'], ['cancelled', s.cx, '#c2412d'], ['noshow', s.ns, '#9b9488']];
  const t = s.total || 1;
  return `<div class="stk">${parts.map(([k, v, c]) => v ? `<span style="width:${(v / t) * 100}%;background:${c}" data-tip="${k}: ${v}"></span>` : '').join('')}</div>` +
    `<div class="hb">${parts.map(([k, v, c]) => `<div class="r"><span>${pill(k)}</span><b class="num">${v} <small style="color:var(--soft);font-weight:400">${((v / t) * 100).toFixed(0)}%</small></b></div>`).join('')}</div>`;
}
function svcRev(list) { const m = {}; list.filter((a) => a.status === 'completed').forEach((a) => { m[a.sid] = m[a.sid] || [0, 0]; m[a.sid][0] += a.price; m[a.sid][1]++; }); return Object.entries(m).sort((a, b) => b[1][0] - a[1][0]).map(([k, [v, n]]) => [svcName(k), v, n + ' visits']); }
function pendingTable(n) {
  const L = D.appts.filter((a) => a.status === 'pending' && a.date >= TS).sort((a, b) => (a.web ? -1 : 0) - (b.web ? -1 : 0) || (a.date + a.time).localeCompare(b.date + b.time)).slice(0, n);
  if (!L.length) return '<p class="empty">All caught up. No bookings waiting.</p>';
  return `<div class="tw"><table class="stack"><tbody>${L.map((a) => `<tr class="ck" data-a="${a.id}"><td>${who(CL[a.cid], e(svcName(a.sid)) + (a.web ? ' · <b style="color:var(--ok)">Website</b>' : ''))}</td><td class="nw hs">${K.fmtDate(a.date)}, ${K.fmtTime(a.time)}</td><td class="r"><button class="btn btn-ok btn-s" data-ok="${a.id}">Confirm</button></td></tr>`).join('')}</tbody></table></div>`;
}
function insights() {
  const out = [];
  const last90 = D.appts.filter((a) => a.date >= K.ymd(K.addDays(TODAY, -90)) && a.date < TS);
  const byDow = [0, 0, 0, 0, 0, 0, 0]; last90.forEach((a) => byDow[K.parse(a.date).getDay()]++);
  const best = byDow.indexOf(Math.max(...byDow)); const low = byDow.slice(1).indexOf(Math.min(...byDow.slice(1))) + 1;
  out.push(['trend', `${K.DAYS[best]} is your busiest day`, `${K.DAYS[low]} is the quietest. A ${K.DAYS[low]} offer on scalp detox could fill about ${Math.round((byDow[best] - byDow[low]) / 13)} more slots a week.`]);
  const fu = followups(); if (fu.length) out.push(['followups', `${fu.length} patients are overdue a follow-up`, `Worth about ${NK(fu.length * 45000)} if half rebook. Send reminders from Follow-ups.`]);
  const low2 = D.products.filter((p) => p.stock < p.min); if (low2.length) out.push(['alert', `${low2.length} products running low`, low2.map((p) => p.name).slice(0, 2).join(', ') + '. Reorder before the weekend.']);
  const ns = last90.filter((a) => a.status === 'noshow').length; out.push(['bolt', `No-shows cost ${NK(ns * 40000)} in 90 days`, 'Turning on deposits for PRP and programmes protects your busiest hours.']);
  return out.slice(0, 4);
}
function bindCommon() {
  const pg = $('#pg');
  $$('[data-a]', pg).forEach((b) => b.addEventListener('click', (ev) => { if (ev.target.closest('[data-ok]')) return; apptDrawer(b.dataset.a); }));
  $$('[data-ok]', pg).forEach((b) => (b.onclick = (ev) => { ev.stopPropagation(); const a = D.appts.find((x) => x.id === b.dataset.ok); ST.status[a.id] = 'confirmed'; a.status = 'confirmed'; save(); aggregate(); toast('Booking confirmed. ' + CL[a.cid].name + ' has been notified.'); route(true); }));
  $$('[data-c]', pg).forEach((b) => b.addEventListener('click', () => clientDrawer(b.dataset.c)));
  $$('[data-f]', pg).forEach((b) => b.addEventListener('click', () => (AF.st = b.dataset.f)));
}

/* calendar */
let CV = 'week', CD = new Date(TODAY);
V.calendar = () => {
  const head = `<div class="ph"><div><h1>Calendar</h1><p>${calLabel()}</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><div class="seg" id="cv">${['day', 'week', 'month'].map((k) => `<button class="${k === CV ? 'on' : ''}" data-v="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div><div class="seg"><button id="cp" aria-label="Previous">‹</button><button id="ct">Today</button><button id="cn" aria-label="Next">›</button></div></div></div>
  <div class="lg"><span><i style="background:#e6efe9;border:2px solid #1d4d46"></i>Kunle</span><span><i style="background:#f3eedf;border:2px solid #b08d2f"></i>Amaka</span><span><i style="background:repeating-linear-gradient(135deg,#ddd 0 3px,#fff 3px 6px)"></i>Pending</span><span>Click an empty slot to book</span></div>`;
  if (CV === 'month') return head + monthGrid();
  const days = CV === 'day' ? [new Date(CD)] : [0, 1, 2, 3, 4, 5].map((i) => K.addDays(startOfWeek(CD), i));
  const H0 = 9, H1 = 18, PX = 64;
  const nowH = new Date().getHours() + new Date().getMinutes() / 60;
  return head + `<div class="card" style="padding:0;overflow:hidden"><div class="calw"><div class="cal" style="--n:${days.length}">
    <div class="hd" style="border-right:0"></div>${days.map((d) => `<div class="hd ${K.ymd(d) === TS ? 'td' : ''}">${K.DAYS[d.getDay()]}<b>${d.getDate()}</b></div>`).join('')}
    <div class="tl">${Array.from({ length: H1 - H0 }, (_, i) => `<div>${i ? K.fmtTime(K.pad(H0 + i) + ':00').replace(':00', '') : ''}</div>`).join('')}</div>
    ${days.map((d) => { const ds = K.ymd(d); const L = D.appts.filter((a) => a.date === ds);
      return `<div class="tc" data-day="${ds}">${Array.from({ length: H1 - H0 }, (_, i) => `<div class="hr" data-h="${H0 + i}"></div>`).join('')}
      ${L.map((a) => { const [h, m] = a.time.split(':').map(Number); const top = (h + m / 60 - H0) * PX; const ht = Math.max(28, (a.dur / 60) * PX - 4);
        const lane = a.staff === 'Kunle' ? 0 : 1;
        const style = `top:${top}px;height:${ht}px;left:calc(${lane * 50}% + 3px);right:auto;width:calc(50% - 6px)`;
        return `<button class="ev e-${a.staff} x-${a.status}" style="${style}" data-a="${a.id}" data-tip="${e(CL[a.cid].name)} · ${e(svcName(a.sid))} · ${K.fmtTime(a.time)}"><b>${e(CL[a.cid].name)}</b>${ht > 40 ? e(svcName(a.sid)) : ''}</button>`; }).join('')}
      ${ds === TS && nowH > H0 && nowH < H1 ? `<div class="now" style="top:${(nowH - H0) * PX}px"></div>` : ''}</div>`; }).join('')}
  </div></div></div>`;
};
function calLabel() {
  if (CV === 'day') return K.DAYS[CD.getDay()] + ' ' + CD.getDate() + ' ' + K.MONTHS_L[CD.getMonth()] + ' ' + CD.getFullYear() + ' · ' + D.appts.filter((a) => a.date === K.ymd(CD)).length + ' appointments';
  if (CV === 'week') { const a = startOfWeek(CD), b = K.addDays(a, 5); const n = D.appts.filter((x) => inR(x.date, K.ymd(a), K.ymd(b)) && x.status !== 'cancelled').length; return `${a.getDate()} ${K.MONTHS[a.getMonth()]} – ${b.getDate()} ${K.MONTHS[b.getMonth()]} ${b.getFullYear()} · ${n} appointments`; }
  return K.MONTHS_L[CD.getMonth()] + ' ' + CD.getFullYear();
}
function monthGrid() {
  const f = new Date(CD.getFullYear(), CD.getMonth(), 1); const s = startOfWeek(f);
  const cells = []; for (let i = 0; i < 42; i++) cells.push(K.addDays(s, i));
  const counts = cells.map((d) => D.appts.filter((a) => a.date === K.ymd(d) && a.status !== 'cancelled'));
  const max = Math.max(...counts.map((c) => c.length)) || 1;
  return `<div class="mon">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<div class="h">${d}</div>`).join('')}${cells.map((d, i) => { const L = counts[i]; const rev = L.filter((a) => a.status === 'completed').reduce((t, a) => t + a.price, 0); const bk = L.reduce((t, a) => t + a.price, 0);
    return `<button class="c ${d.getMonth() !== CD.getMonth() ? 'o' : ''} ${K.ymd(d) === TS ? 'td' : ''}" data-day2="${K.ymd(d)}"><span class="dnum">${d.getDate()}</span>${L.length ? `<small>${L.length} appts</small><small class="num">${K.ymd(d) < TS ? NK(rev) : NK(bk) + ' booked'}</small>` : d.getDay() === 0 ? '<small>Closed</small>' : ''}<span class="heat"><span style="width:${(L.length / max) * 100}%"></span></span></button>`; }).join('')}</div>`;
}
V.calendar.after = () => {
  $$('#cv button').forEach((b) => (b.onclick = () => { CV = b.dataset.v; route(true); }));
  const step = (n) => { if (CV === 'day') { CD = K.addDays(CD, n); if (CD.getDay() === 0) CD = K.addDays(CD, n); } else if (CV === 'week') CD = K.addDays(CD, 7 * n); else CD = new Date(CD.getFullYear(), CD.getMonth() + n, 1); route(true); };
  $('#cp').onclick = () => step(-1); $('#cn').onclick = () => step(1); $('#ct').onclick = () => { CD = new Date(TODAY); route(true); };
  $$('[data-day2]').forEach((b) => (b.onclick = () => { CD = K.parse(b.dataset.day2); CV = 'day'; route(true); }));
  $$('.tc .hr').forEach((h) => (h.onclick = (ev) => { const half = ev.offsetY > 32 ? '30' : '00'; newAppt(null, h.parentElement.dataset.day, K.pad(h.dataset.h) + ':' + half); }));
  const sc = $('.calw'); if (sc) sc.scrollTop = 0;
};

/* appointments list */
const AF = { st: 'all', per: 'upcoming', q: '', pg: 0 };
V.appointments = () => {
  const L = apptFilter();
  const per = 25, pages = Math.ceil(L.length / per); AF.pg = Math.min(AF.pg, Math.max(0, pages - 1));
  const page = L.slice(AF.pg * per, AF.pg * per + per);
  const cnt = (s) => apptFilter(s).length;
  return `<div class="ph"><div><h1>Appointments</h1><p>${L.length} appointments · ${N(L.filter((a) => a.status !== 'cancelled' && a.status !== 'noshow').reduce((t, a) => t + a.price, 0))} value</p></div>
  <div class="seg" id="aper">${[['today', 'Today'], ['upcoming', 'Upcoming'], ['week', 'This week'], ['month', 'This month'], ['past', 'Past 90 days']].map(([k, t]) => `<button class="${AF.per === k ? 'on' : ''}" data-p="${k}">${t}</button>`).join('')}</div></div>
  <div class="card"><div class="flt" style="margin-bottom:14px"><input id="aq" placeholder="Search patient or treatment" value="${e(AF.q)}"><div class="seg" id="ast">${[['all', 'All'], ['pending', 'Pending'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['cancelled', 'Cancelled'], ['noshow', 'No-show']].map(([k, t]) => `<button class="${AF.st === k ? 'on' : ''}" data-s="${k}">${t} <small>${cnt(k)}</small></button>`).join('')}</div></div>
  ${page.length ? `<div class="tw"><table class="stack"><thead><tr><th>Patient</th><th>Treatment</th><th>Date & time</th><th>With</th><th>Source</th><th>Status</th><th class="r">Price</th></tr></thead><tbody>${page.map((a) => `<tr class="ck" data-a="${a.id}"><td>${who(CL[a.cid])}</td><td class="hs">${e(svcName(a.sid))}</td><td class="nw">${K.fmtDate(a.date)}<br><small style="color:var(--soft)">${K.fmtTime(a.time)}</small></td><td class="hs">${a.staff}</td><td class="hs">${a.web ? '<b style="color:var(--ok)">Website</b>' : e(a.source)}</td><td>${pill(a.status)}</td><td class="r num nw">${N(a.price)}</td></tr>`).join('')}</tbody></table></div>
  <div class="pager"><span>Showing ${AF.pg * per + 1}–${Math.min(L.length, AF.pg * per + per)} of ${L.length}</span><span style="display:flex;gap:8px"><button class="btn btn-o btn-s" id="pp" ${AF.pg ? '' : 'disabled'}>Previous</button><button class="btn btn-o btn-s" id="pn" ${AF.pg < pages - 1 ? '' : 'disabled'}>Next</button></span></div>` : '<p class="empty">No appointments match these filters.</p>'}</div>`;
};
function apptFilter(st = AF.st) {
  const t7 = K.ymd(K.addDays(startOfWeek(TODAY), 6)), r = range('month');
  return D.appts.filter((a) => {
    if (AF.per === 'today' && a.date !== TS) return false;
    if (AF.per === 'upcoming' && a.date < TS) return false;
    if (AF.per === 'week' && !inR(a.date, K.ymd(startOfWeek(TODAY)), t7)) return false;
    if (AF.per === 'month' && !inR(a.date, r.a, r.b)) return false;
    if (AF.per === 'past' && !(a.date < TS && a.date >= K.ymd(K.addDays(TODAY, -90)))) return false;
    if (st !== 'all' && a.status !== st) return false;
    if (AF.q) { const q = AF.q.toLowerCase(); if (!CL[a.cid].name.toLowerCase().includes(q) && !svcName(a.sid).toLowerCase().includes(q)) return false; }
    return true;
  }).sort((a, b) => (AF.per === 'past' ? -1 : 1) * (a.date + a.time).localeCompare(b.date + b.time));
}
V.appointments.after = () => {
  $$('#aper button').forEach((b) => (b.onclick = () => { AF.per = b.dataset.p; AF.pg = 0; route(true); }));
  $$('#ast button').forEach((b) => (b.onclick = () => { AF.st = b.dataset.s; AF.pg = 0; route(true); }));
  const q = $('#aq'); q.oninput = () => { AF.q = q.value; AF.pg = 0; clearTimeout(q._t); q._t = setTimeout(() => { route(true); const n = $('#aq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
  const pp = $('#pp'), pn = $('#pn'); if (pp) pp.onclick = () => { AF.pg--; route(true); }; if (pn) pn.onclick = () => { AF.pg++; route(true); };
};

/* clients */
const CF = { q: '', seg: 'all', sort: 'last', pg: 0 };
V.clients = () => {
  let L = D.clients.filter((c) => c.appts.length);
  const segs = [['all', 'All', L.length], ['vip', 'VIP', L.filter((c) => c.tags.includes('vip')).length], ['new', 'New this month', L.filter((c) => c.tags.includes('new')).length], ['risk', 'At risk', L.filter((c) => c.tags.includes('risk')).length]];
  if (CF.seg !== 'all') L = L.filter((c) => c.tags.includes(CF.seg));
  if (CF.q) { const q = CF.q.toLowerCase(); L = L.filter((c) => c.name.toLowerCase().includes(q) || c.phone.includes(CF.q) || c.cond.toLowerCase().includes(q)); }
  L.sort((a, b) => (CF.sort === 'spend' ? b.spend - a.spend : CF.sort === 'visits' ? b.visits - a.visits : CF.sort === 'name' ? a.name.localeCompare(b.name) : (b.last || '').localeCompare(a.last || '')));
  const per = 20, pages = Math.ceil(L.length / per); CF.pg = Math.min(CF.pg, Math.max(0, pages - 1));
  const all = D.clients.filter((c) => c.appts.length);
  const ret = all.filter((c) => c.visits >= 2).length / all.length * 100;
  const ltv = all.reduce((t, c) => t + c.spend, 0) / all.length;
  return `<div class="ph"><div><h1>Patients</h1><p>${all.length} patients on record · tap a patient to open their treatment record</p></div><button class="btn btn-o" id="csv">Copy as CSV</button></div>
  <div class="kpis"><div class="kpi"><small>Active patients (90 days)</small><b class="num">${all.filter((c) => c.last && c.last >= K.ymd(K.addDays(TODAY, -90))).length}</b></div><div class="kpi"><small>Return rate</small><b class="num">${ret.toFixed(0)}%</b><div class="d"><span>came back for a second visit</span></div></div><div class="kpi"><small>Average lifetime value</small><b class="num">${N(ltv)}</b></div><div class="kpi"><small>VIP patients</small><b class="num">${segs[1][2]}</b><div class="d"><span>spent over ₦600k</span></div></div></div>
  <div class="card"><div class="flt" style="margin-bottom:14px"><input id="cq" placeholder="Search name, phone or condition" value="${e(CF.q)}"><div class="seg" id="cseg">${segs.map(([k, t, n]) => `<button class="${CF.seg === k ? 'on' : ''}" data-s="${k}">${t} <small>${n}</small></button>`).join('')}</div>
  <select id="cso" aria-label="Sort">${[['last', 'Last visit'], ['spend', 'Lifetime spend'], ['visits', 'Visits'], ['name', 'Name']].map(([k, t]) => `<option value="${k}" ${CF.sort === k ? 'selected' : ''}>Sort: ${t}</option>`).join('')}</select></div>
  <div class="tw"><table class="stack"><thead><tr><th>Patient</th><th>Condition</th><th>Visits</th><th>Last visit</th><th>Next</th><th class="r">Lifetime spend</th></tr></thead><tbody>${L.slice(CF.pg * per, CF.pg * per + per).map((c) => `<tr class="ck" data-c="${c.id}"><td>${who(c, e(c.phone) + ' ' + tags(c))}</td><td class="hs">${e(c.cond)}</td><td class="hs num">${c.visits}</td><td class="nw hs">${c.last ? K.fmtDate(c.last) : '—'}</td><td class="nw hs">${c.next ? K.fmtDate(c.next) : '—'}</td><td class="r num nw">${N(c.spend)}</td></tr>`).join('')}</tbody></table></div>
  <div class="pager"><span>${L.length} patients</span><span style="display:flex;gap:8px"><button class="btn btn-o btn-s" id="pp" ${CF.pg ? '' : 'disabled'}>Previous</button><button class="btn btn-o btn-s" id="pn" ${CF.pg < pages - 1 ? '' : 'disabled'}>Next</button></span></div></div>`;
};
V.clients.after = () => {
  $$('#cseg button').forEach((b) => (b.onclick = () => { CF.seg = b.dataset.s; CF.pg = 0; route(true); }));
  $('#cso').onchange = () => { CF.sort = $('#cso').value; route(true); };
  const q = $('#cq'); q.oninput = () => { CF.q = q.value; CF.pg = 0; clearTimeout(q._t); q._t = setTimeout(() => { route(true); const n = $('#cq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
  $('#pp').onclick = () => { CF.pg--; route(true); }; $('#pn').onclick = () => { CF.pg++; route(true); };
  $('#csv').onclick = () => { const rows = [['Name', 'Phone', 'Email', 'Condition', 'Visits', 'Last visit', 'Lifetime spend']].concat(D.clients.filter((c) => c.appts.length).map((c) => [c.name, c.phone, c.email, c.cond, c.visits, c.last || '', c.spend])); const t = rows.map((r) => r.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Patient list copied. Paste it into Excel or Google Sheets.'), () => toast('Copy is not available in this browser.')); };
};

/* follow-ups */
function followups() {
  return D.clients.filter((c) => c.last && !c.next && c.visits > 0).map((c) => {
    const lastA = [...c.appts].reverse().find((a) => a.status === 'completed');
    const gap = { prp: 30, prp3: 30, laser: 14, micro: 28, traction: 21, men: 21, detox: 35, derm: 28, consult: 21, map: 60, review: 60, member: 30, virtual: 30 }[lastA.sid] || 42;
    const due = K.addDays(K.parse(c.last), gap); const over = Math.round((TODAY - due) / 864e5);
    return { c, lastA, due, over };
  }).filter((x) => x.over >= 0 && x.over <= 30 && x.c.visits >= 2).sort((a, b) => a.over - b.over);
}
V.followups = () => {
  const L = followups();
  const plans = D.clients.filter((c) => c.appts.some((a) => a.sid.startsWith('prp') || a.sid === 'traction')).map((c) => {
    const done = c.appts.filter((a) => (a.sid.startsWith('prp') || a.sid === 'traction') && a.status === 'completed').length; return { c, done };
  }).filter((x) => x.done > 0 && x.done < 3).slice(0, 8);
  return `<div class="ph"><div><h1>Follow-ups</h1><p>Patients whose next treatment is due but not yet booked. One message brings most of them back.</p></div><button class="btn btn-a" id="all">${IC.wa.replace('<svg', '<svg width="16" height="16"')} Remind all ${L.filter((x) => !ST.reminded[x.c.id]).length}</button></div>
  <div class="g g21"><div class="card"><h3>Due for a follow-up <small>${L.length} patients</small></h3>${L.length ? `<div class="tw"><table class="stack"><thead><tr><th>Patient</th><th>Last treatment</th><th>Due</th><th></th></tr></thead><tbody>${L.slice(0, 30).map((x) => `<tr><td><button style="all:unset;cursor:pointer" data-c="${x.c.id}">${who(x.c, e(x.c.cond))}</button></td><td class="hs">${e(svcName(x.lastA.sid))}<br><small style="color:var(--soft)">${K.fmtDate(x.c.last)}</small></td><td class="nw"><span class="pill ${x.over > 21 ? 's-cancelled' : x.over > 7 ? 's-pending' : 's-confirmed'}">${x.over ? x.over + ' days overdue' : 'Due today'}</span></td><td class="r">${ST.reminded[x.c.id] ? `<span style="color:var(--ok);font-weight:600;font-size:13px">Sent ${K.fmtDate(ST.reminded[x.c.id])}</span>` : `<button class="btn btn-o btn-s" data-rm="${x.c.id}">Send reminder</button>`}</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Everyone is booked in. Nice work.</p>'}</div>
  <div class="g" style="align-content:start"><div class="card"><h3>Reminder message</h3><div class="mailp"><div class="mh">WhatsApp template</div><div class="mb">Hello {first name}, it's Trichocunle Hair & Scalp Clinic. Your next {treatment} is now due to keep your progress on track. Reply to choose a time, or book online: trichocunle.com/book</div></div></div>
  <div class="card"><h3>Courses in progress</h3><div class="hb">${plans.map((x) => `<div class="r"><button style="all:unset;cursor:pointer" data-c="${x.c.id}">${e(x.c.name)}</button><b class="num">${x.done} of 3</b><div class="bar"><span style="width:${(x.done / 3) * 100}%"></span></div></div>`).join('') || '<p class="empty">No active courses.</p>'}</div></div></div></div>`;
};
V.followups.after = () => {
  const send = (ids) => { ids.forEach((id) => (ST.reminded[id] = TS)); save(); toast(ids.length > 1 ? ids.length + ' WhatsApp reminders queued.' : 'Reminder sent to ' + CL[ids[0]].name + '.'); route(true); };
  $$('[data-rm]').forEach((b) => (b.onclick = () => send([b.dataset.rm])));
  $('#all').onclick = () => { const ids = followups().filter((x) => !ST.reminded[x.c.id]).map((x) => x.c.id); if (ids.length) send(ids); };
};

/* services */
V.services = () => {
  const y = range('year'); const L = D.appts.filter((a) => inR(a.date, y.a, y.b) && a.status === 'completed');
  return `<div class="ph"><div><h1>Services & pricing</h1><p>Edit a price and it updates on the website booking page straight away. Switch a service off to hide it.</p></div><button class="btn btn-p" id="addS">Add service</button></div>
  ${K.categories.map((cat) => `<h3 style="margin:6px 0 -6px;font:400 24px var(--serif)">${cat}</h3><div class="svg2">${K.services.filter((s) => s.cat === cat).map((s) => { const m = L.filter((a) => a.sid === s.id); return `<div class="sc" style="${ST.off[s.id] ? 'opacity:.55' : ''}"><div class="top"><div><b>${e(s.name)}</b><div class="cat">${s.dur} min${s.unit ? ' · monthly' : ''}</div></div><label class="sw" title="Show on website"><input type="checkbox" data-sw="${s.id}" ${ST.off[s.id] ? '' : 'checked'} aria-label="Active"><span></span></label></div>
    <div class="pr"><span style="color:var(--soft)">₦</span><input type="number" step="500" min="0" value="${s.price}" data-pr="${s.id}" aria-label="Price for ${e(s.name)}"><button class="btn btn-o btn-s" data-sv="${s.id}">Save</button></div>
    <div class="st"><span><b class="num">${m.length}</b>visits / 12m</span><span><b class="num">${NK(m.reduce((t, a) => t + a.price, 0))}</b>revenue</span><span><b class="num">${NK(s.price / (s.dur / 60))}</b>per hour</span></div></div>`; }).join('')}</div>`).join('')}`;
};
V.services.after = () => {
  $$('[data-sv]').forEach((b) => (b.onclick = () => { const id = b.dataset.sv, v = +$(`[data-pr="${id}"]`).value; if (!(v > 0)) return toast('Enter a valid price.'); ST.prices[id] = v; K.svc(id).price = v; save(); toast(K.svc(id).name + ' now costs ' + N(v) + '.'); }));
  $$('[data-sw]').forEach((b) => (b.onchange = () => { ST.off[b.dataset.sw] = !b.checked; save(); route(true); toast(b.checked ? 'Service is live on the website.' : 'Service hidden from the website.'); }));
  $('#addS').onclick = () => { openModal(`<h2>Add a service</h2><form id="as"><div class="fl"><label for="s1">Name</label><input id="s1" required></div><div class="fl"><label for="s2">Category</label><select id="s2">${K.categories.map((c) => `<option>${c}</option>`).join('')}</select></div><div class="kv" style="background:none;gap:10px"><div class="fl" style="background:none;padding:0"><label for="s3">Price (₦)</label><input id="s3" type="number" step="500" required></div><div class="fl" style="background:none;padding:0"><label for="s4">Duration (min)</label><input id="s4" type="number" value="45" step="15"></div></div><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn btn-o" id="sx">Cancel</button><button class="btn btn-p">Add service</button></div></form>`);
    $('#sx').onclick = closeAll; $('#as').onsubmit = (ev) => { ev.preventDefault(); const n = $('#s1').value.trim(), p = +$('#s3').value; if (!n || !(p > 0)) return; K.services.push({ id: 'x' + Date.now(), cat: $('#s2').value, name: n, dur: +$('#s4').value || 45, price: p, img: 'tonic', short: '', long: '', incl: [] }); closeAll(); route(true); toast(n + ' added. (Preview only: not saved in this demo.)'); }; };
};

/* finance */
let FM = 0; // months back
V.finance = () => {
  const mk = monthKeys(13);
  const rows = mk.map(([d, a, b]) => ({ d, s: stats(a, b) }));
  const sel = rows[rows.length - 1 - FM], prev = rows[rows.length - 2 - FM];
  const ex = (s) => { const E = D.expenses; const cons = s.svc * E.Consumables + s.prod * 0.45; return [['Rent', E.Rent], ['Salaries', E.Salaries], ['Consumables & stock', cons], ['Marketing', E.Marketing], ['Utilities & generator', E.Utilities], ['Equipment & maintenance', E.Equipment]]; };
  const exS = ex(sel.s), exT = exS.reduce((t, x) => t + x[1], 0), net = sel.s.rev - exT;
  const pays = {}; sel.s.list.filter((a) => a.status === 'completed').forEach((a) => (pays[a.pay] = (pays[a.pay] || 0) + a.price));
  const out = D.appts.filter((a) => a.date >= TS && a.status === 'pending' && ['prp', 'prp3', 'traction', 'micro'].includes(a.sid));
  const ml = K.MONTHS_L[sel.d.getMonth()] + ' ' + sel.d.getFullYear();
  return `<div class="ph"><div><h1>Finance</h1><p>${ml}${FM === 0 ? ' · month to date' : ''}</p></div><div class="seg"><button id="fp" aria-label="Previous month">‹ Previous</button><button id="fn" aria-label="Next month" ${FM ? '' : 'disabled'}>Next ›</button></div></div>
  <div class="kpis"><div class="kpi hero"><small>Revenue</small><b class="num">${N(sel.s.rev)}</b><div class="d">${delta(sel.s.rev, prev.s.rev)} <span>vs ${K.MONTHS[prev.d.getMonth()]}</span></div></div>
  <div class="kpi"><small>Expenses</small><b class="num">${N(exT)}</b><div class="d"><span>${((exT / (sel.s.rev || 1)) * 100).toFixed(0)}% of revenue</span></div></div>
  <div class="kpi"><small>Net profit</small><b class="num ${net >= 0 ? '' : 'dn'}">${N(net)}</b><div class="d"><span>${((net / (sel.s.rev || 1)) * 100).toFixed(0)}% margin</span></div></div>
  <div class="kpi"><small>Deposits outstanding</small><b class="num">${N(out.reduce((t, a) => t + a.price * 0.3, 0))}</b><div class="d"><span>${out.length} pending programme bookings</span></div></div></div>
  <div class="g g21"><div class="card"><h3>Revenue vs expenses <small>13 months</small><span class="lg"><span><i style="background:#1d4d46"></i>Revenue</span><span><i style="background:#c2412d"></i>Expenses</span></span></h3><div class="fig" id="ff"></div></div>
  <div class="card"><h3>Profit & loss <small>${ml}</small></h3><table><tbody><tr><td>Treatments</td><td class="r num">${N(sel.s.svc)}</td></tr><tr><td>Product sales</td><td class="r num">${N(sel.s.prod)}</td></tr><tr><td><b>Total revenue</b></td><td class="r num"><b>${N(sel.s.rev)}</b></td></tr>${exS.map(([k, v]) => `<tr><td style="color:var(--soft)">${k}</td><td class="r num" style="color:var(--soft)">−${N(v)}</td></tr>`).join('')}<tr><td><b>Net profit</b></td><td class="r num"><b class="${net >= 0 ? 'up' : 'dn'}">${N(net)}</b></td></tr></tbody></table></div></div>
  <div class="g g21"><div class="card"><h3>Monthly comparison</h3><div class="tw"><table><thead><tr><th>Month</th><th class="r">Revenue</th><th class="r">Change</th><th class="r">Visits</th><th class="r">Avg ticket</th><th class="r">New patients</th><th class="r">Cancel rate</th></tr></thead><tbody>${rows.slice(1).reverse().map((r, i, arr) => { const p = arr[i + 1] || rows[0]; return `<tr><td class="nw">${K.MONTHS_L[r.d.getMonth()]} ${r.d.getFullYear()}</td><td class="r num nw">${N(r.s.rev)}</td><td class="r nw" style="font-size:12.5px;font-weight:600">${delta(r.s.rev, p.s.rev)}</td><td class="r num">${r.s.done}</td><td class="r num nw">${N(r.s.avg)}</td><td class="r num">${r.s.newC}</td><td class="r num">${r.s.total ? (((r.s.cx + r.s.ns) / r.s.total) * 100).toFixed(1) : 0}%</td></tr>`; }).join('')}</tbody></table></div></div>
  <div class="g" style="align-content:start"><div class="card"><h3>Payment methods <small>${ml}</small></h3>${hbars(Object.entries(pays).sort((a, b) => b[1] - a[1]), NK)}</div><div class="card"><h3>Revenue by treatment</h3>${hbars(svcRev(sel.s.list).slice(0, 6), NK)}</div></div></div>`;
};
V.finance.after = () => {
  $('#fp').onclick = () => { if (FM < 11) { FM++; route(true); } }; $('#fn').onclick = () => { if (FM) { FM--; route(true); } };
  const mk = monthKeys(13);
  const rev = [], exp = [];
  mk.forEach(([d, a, b]) => { const s = stats(a, b); rev.push(s.rev); const E = D.expenses; exp.push(E.Rent + E.Salaries + E.Marketing + E.Utilities + E.Equipment + s.svc * E.Consumables + s.prod * 0.45); });
  lineChart($('#ff'), [{ v: rev, c: '#1d4d46', fill: 'rgba(29,77,70,.08)', w: 2.6 }, { v: exp, c: '#c2412d', dash: 1 }], mk.map(([d]) => K.MONTHS[d.getMonth()]), { fmt: NK, tip: (i) => `${K.MONTHS_L[mk[i][0].getMonth()]}: revenue ${N(rev[i])} · expenses ${N(exp[i])} · profit ${N(rev[i] - exp[i])}` });
};

/* analytics */
V.analytics = () => {
  const a90 = K.ymd(K.addDays(TODAY, -90));
  const L = D.appts.filter((a) => a.date >= a90 && a.date < TS);
  const hrs = [9, 10, 11, 12, 13, 14, 15, 16, 17], dows = [1, 2, 3, 4, 5, 6];
  const grid = dows.map((d) => hrs.map((h) => L.filter((a) => K.parse(a.date).getDay() === d && +a.time.slice(0, 2) === h).length));
  const mx = Math.max(...grid.flat()) || 1;
  const src = {}; D.clients.filter((c) => c.joined >= K.ymd(K.addDays(TODAY, -365))).forEach((c) => (src[c.source] = (src[c.source] || 0) + 1));
  const cond = {}; D.clients.forEach((c) => (cond[c.cond] = (cond[c.cond] || 0) + 1));
  const slotsAvail = 13 * (5 * 18 + 12) * 2; // ~13 weeks, 2 chairs
  const util = (L.filter((a) => a.status === 'completed').reduce((t, a) => t + a.dur / 30, 0) / slotsAvail) * 100;
  const ret60 = (() => { const cs = D.clients.filter((c) => c.joined >= K.ymd(K.addDays(TODAY, -240)) && c.joined <= K.ymd(K.addDays(TODAY, -60))); return cs.length ? (cs.filter((c) => c.appts.filter((a) => a.status === 'completed').length >= 2).length / cs.length) * 100 : 0; })();
  const staff = ['Kunle', 'Amaka'].map((s) => { const m = L.filter((a) => a.staff === s && a.status === 'completed'); return [s, m.reduce((t, a) => t + a.price, 0), m.length + ' visits']; });
  return `<div class="ph"><div><h1>Analytics</h1><p>How the clinic is performing and where to grow. Last 90 days unless stated.</p></div></div>
  <div class="kpis"><div class="kpi"><small>Chair utilisation</small><b class="num">${util.toFixed(0)}%</b><div class="d"><span>of available treatment time</span></div></div><div class="kpi"><small>60-day return rate</small><b class="num">${ret60.toFixed(0)}%</b><div class="d"><span>new patients who came back</span></div></div><div class="kpi"><small>Booking lead time</small><b class="num">${(L.reduce((t, a) => t + (K.parse(a.date) - K.parse(a.created)) / 864e5, 0) / (L.length || 1)).toFixed(1)} days</b><div class="d"><span>average days booked ahead</span></div></div><div class="kpi"><small>Online share</small><b class="num">${((D.clients.filter((c) => ['Instagram', 'Google', 'TikTok', 'Website'].includes(c.source)).length / D.clients.length) * 100).toFixed(0)}%</b><div class="d"><span>of patients found you online</span></div></div></div>
  <div class="g g21"><div class="card"><h3>Busiest times <small>appointments per hour slot</small></h3><div class="hm" style="--c:${hrs.length}"><div></div>${hrs.map((h) => `<div>${h > 12 ? h - 12 : h}${h < 12 ? 'am' : 'pm'}</div>`).join('')}${dows.map((d, i) => `<div class="l">${K.DAYS[d]}</div>` + grid[i].map((v, j) => `<div data-tip="${K.DAYS[d]} ${hrs[j]}:00 · ${v} appointments" style="background:rgba(29,77,70,${0.06 + (v / mx) * 0.9});color:${v / mx > 0.5 ? '#fff' : 'var(--ink)'}">${v}</div>`).join('')).join('')}</div><p style="margin:14px 0 0;font-size:13px;color:var(--soft)">Light cells are spare capacity. Fill them with membership visits or a weekday offer.</p></div>
  <div class="card"><h3>Where new patients come from <small>12 months</small></h3>${hbars(Object.entries(src).sort((a, b) => b[1] - a[1]), (v) => v + ' patients')}</div></div>
  <div class="g g3"><div class="card"><h3>New vs returning visits</h3><div class="fig" id="fa1" style="height:220px"></div><div class="lg" style="margin-top:8px"><span><i style="background:#1d4d46"></i>Returning</span><span><i style="background:#cdea5c"></i>New</span></div></div>
  <div class="card"><h3>Conditions treated <small>all patients</small></h3>${hbars(Object.entries(cond).sort((a, b) => b[1] - a[1]).slice(0, 7))}</div>
  <div class="card"><h3>Revenue by practitioner</h3>${hbars(staff, NK)}<h3 style="margin-top:22px">Cancellation & no-show rate <small>monthly</small></h3><div class="fig" id="fa2" style="height:130px"></div></div></div>
  <div class="card"><h3>Top patients by lifetime value</h3><div class="tw"><table class="stack"><thead><tr><th>Patient</th><th>Condition</th><th class="r">Visits</th><th class="r">Spend</th></tr></thead><tbody>${[...D.clients].sort((a, b) => b.spend - a.spend).slice(0, 8).map((c) => `<tr class="ck" data-c="${c.id}"><td>${who(c, tags(c) || e(c.area))}</td><td class="hs">${e(c.cond)}</td><td class="r num">${c.visits}</td><td class="r num nw">${N(c.spend)}</td></tr>`).join('')}</tbody></table></div></div>`;
};
V.analytics.after = () => {
  const mk = monthKeys(12);
  const firsts = {}; D.clients.forEach((c) => { const f = c.appts.find((a) => a.status === 'completed'); if (f) firsts[f.id] = 1; });
  barsChart($('#fa1'), mk.map(([d, a, b]) => { const L = D.appts.filter((x) => inR(x.date, a, b) && x.status === 'completed'); const n = L.filter((x) => firsts[x.id]).length; return { l: K.MONTHS[d.getMonth()][0], v: L.length - n, v2: n, tip: `${K.MONTHS_L[d.getMonth()]}: ${L.length - n} returning, ${n} new` }; }), { c2: '#cdea5c' });
  const rates = mk.map(([, a, b]) => { const s = stats(a, b); return s.total ? ((s.cx + s.ns) / s.total) * 100 : 0; });
  lineChart($('#fa2'), [{ v: rates, c: '#c2412d', fill: 'rgba(194,65,45,.07)' }], mk.map(([d]) => K.MONTHS[d.getMonth()]), { fmt: (v) => v.toFixed(0) + '%', tip: (i) => `${K.MONTHS_L[mk[i][0].getMonth()]}: ${rates[i].toFixed(1)}%` });
};

/* inventory */
V.inventory = () => {
  const low = D.products.filter((p) => p.stock < p.min);
  const val = D.products.reduce((t, p) => t + p.stock * p.price, 0);
  const sold90 = (pid) => D.sales.filter((x) => x.pid === pid && x.date >= K.ymd(K.addDays(TODAY, -90))).reduce((t, x) => t + x.qty, 0);
  return `<div class="ph"><div><h1>Inventory</h1><p>Retail products and aftercare stock.</p></div></div>
  <div class="kpis"><div class="kpi"><small>Stock value (retail)</small><b class="num">${N(val)}</b></div><div class="kpi"><small>Low stock</small><b class="num ${low.length ? 'dn' : ''}">${low.length}</b><div class="d"><span>below reorder level</span></div></div><div class="kpi"><small>Units sold (90 days)</small><b class="num">${D.products.reduce((t, p) => t + sold90(p.id), 0)}</b></div><div class="kpi"><small>Product revenue (90 days)</small><b class="num">${N(D.sales.filter((x) => x.date >= K.ymd(K.addDays(TODAY, -90))).reduce((t, x) => t + x.amt, 0))}</b></div></div>
  <div class="card"><div class="tw"><table class="stack"><thead><tr><th>Product</th><th class="r">Price</th><th class="r">In stock</th><th class="r">Sold (90d)</th><th>Status</th><th></th></tr></thead><tbody>${D.products.map((p) => { const s90 = sold90(p.id); const wk = s90 / 13; const left = wk ? Math.floor(p.stock / wk) : 99; return `<tr><td><b style="font-weight:600">${e(p.name)}</b><br><small style="color:var(--soft)">Reorder at ${p.min} · about ${left} weeks left</small></td><td class="r num nw hs">${N(p.price)}</td><td class="r num"><b>${p.stock}</b></td><td class="r num hs">${s90}</td><td>${p.stock < p.min ? '<span class="pill s-cancelled">Reorder now</span>' : p.stock < p.min * 1.5 ? '<span class="pill s-pending">Getting low</span>' : '<span class="pill s-completed">In stock</span>'}</td><td class="r"><button class="btn btn-o btn-s" data-rs="${p.id}">+ Restock 12</button></td></tr>`; }).join('')}</tbody></table></div></div>`;
};
V.inventory.after = () => $$('[data-rs]').forEach((b) => (b.onclick = () => { const p = D.products.find((x) => x.id === b.dataset.rs); p.stock += 12; ST.stock[p.id] = p.stock; save(); toast(p.name + ' restocked. ' + p.stock + ' in stock.'); route(true); }));

/* settings */
V.settings = () => {
  const sw = (k, t, d) => `<div style="display:flex;justify-content:space-between;gap:16px;align-items:center;padding:14px 0;border-top:1px solid var(--line2)"><span><b style="font-weight:600">${t}</b><br><small style="color:var(--soft)">${d}</small></span><label class="sw"><input type="checkbox" data-set="${k}" ${ST.settings[k] ? 'checked' : ''} aria-label="${t}"><span></span></label></div>`;
  return `<div class="ph"><div><h1>Settings</h1><p>Notifications, opening hours and team.</p></div></div>
  <div class="g g2"><div class="card"><h3>Notifications</h3>${sw('email', 'Email me every new booking', 'Sent to ' + C.email + ' the moment a patient books online.')}${sw('wa', 'WhatsApp reminders to patients', 'Automatic reminder the day before each appointment.')}${sw('sms', 'SMS reminders', 'Backup reminder by text message for patients without WhatsApp.')}${sw('deposit', 'Require deposits for PRP & programmes', '30% deposit via Paystack secures the slot and cuts no-shows.')}
    <div class="mailp" style="margin-top:14px"><div class="mh">Preview · email to ${C.email}</div><div class="mb"><b>New booking: Amina Okafor · Tue 8 Dec, 10:30 am</b><br>Trichology consultation · ₦35,000 · Booked online · 0803 412 5590</div></div></div>
  <div class="g" style="align-content:start"><div class="card"><h3>Opening hours</h3>${C.hours.map(([d, h]) => `<div style="display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line2)"><span>${d}</span><b style="font-weight:600">${h}</b></div>`).join('')}</div>
  <div class="card"><h3>Team</h3>${[['KB', C.lead, 'Lead trichologist · Admin'], ['AM', 'Amaka', 'Trichology therapist'], ['FR', 'Front desk', 'Bookings & payments']].map(([i, n, r]) => `<div class="who" style="padding:8px 0"><span class="av">${i}</span><span><b>${e(n)}</b><small>${r}</small></span></div>`).join('')}</div>
  <div class="card"><h3>Demo data</h3><p style="margin:0 0 12px;color:var(--soft)">Clear changes made during the demo and go back to the original sample data.</p><button class="btn btn-d btn-s" id="rst">Reset demo</button></div></div></div>`;
};
V.settings.after = () => {
  $$('[data-set]').forEach((b) => (b.onchange = () => { ST.settings[b.dataset.set] = b.checked; save(); toast('Setting saved.'); }));
  $('#rst').onclick = () => { K.store.set('kune_admin', {}); K.store.set('kune_site_bookings', []); location.reload(); };
};

/* ---------- router ---------- */
function route(keep) {
  let v = location.hash.slice(1); if (!V[v]) v = 'overview';
  ROs.forEach((r) => r.disconnect()); ROs.length = 0; hideTip();
  const y = scrollY;
  renderSB(v);
  $('#pg').innerHTML = V[v]();
  if (V[v].after) V[v].after();
  bindCommon();
  $('#sb').classList.remove('on');
  if (keep === true) scrollTo(0, y); else scrollTo(0, 0);
  document.title = ({ overview: 'Overview', calendar: 'Calendar', appointments: 'Appointments', clients: 'Patients', followups: 'Follow-ups', services: 'Services', finance: 'Finance', analytics: 'Analytics', inventory: 'Inventory', settings: 'Settings' }[v]) + ' · Trichocunle OS';
}
addEventListener('hashchange', () => route());
$('#menu').onclick = (ev) => { ev.stopPropagation(); $('#sb').classList.toggle('on'); };
document.addEventListener('click', (ev) => { if (innerWidth <= 860 && !ev.target.closest('#sb') && !ev.target.closest('#menu')) $('#sb').classList.remove('on'); });

/* ---------- login ---------- */
function enter() { $('#login').hidden = true; $('#app').hidden = false; route(); }
if (sessionStorage.getItem('kune_auth')) enter();
$('#lf').onsubmit = (ev) => {
  ev.preventDefault();
  if (!/\S+@\S+/.test($('#le').value) || $('#lp').value.length < 4) { $('#lerr').textContent = 'Enter your email and password.'; return; }
  const b = $('#lf button'); b.textContent = 'Signing in…'; b.disabled = true;
  setTimeout(() => { try { sessionStorage.setItem('kune_auth', '1'); } catch (x) {} enter(); }, 600);
};
}
