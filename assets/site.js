/* Shared header, footer and behaviours for the public site */
(function () {
  const K = window.KUNE, C = K.clinic, ic = K.ic;
  const page = document.body.dataset.page || '';

  const map = { arrow: 'arrow-right', cal: 'calendar-check', check: 'check', shield: 'shield-check', lens: 'scan-search', leaf: 'leaf', chart: 'chart-line', lock: 'lock', strand: 'sparkles', pin: 'map-pin', phone: 'phone', mail: 'mail', ig: 'b-instagram', clock: 'clock', wa: 'b-whatsapp', tiktok: 'b-tiktok' };
  K.icon = {}; Object.entries(map).forEach(([k, n]) => (K.icon[k] = ic(n)));
  K.logoSvg = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#0c2a26"/><circle cx="20" cy="20" r="13" fill="none" stroke="#cdea5c" stroke-width="1.2" stroke-dasharray="1.5 2.6"/><path d="M15.5 28c0-6 2.4-7.4 2.4-12.2 0-2.6-1.2-4.4-1.2-4.4M22 28c0-6 2.4-7.4 2.4-12.2 0-2.6-1.2-4.4-1.2-4.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';

  /* utility bar */
  const ub = document.createElement('div');
  ub.className = 'ub';
  ub.innerHTML = `<div class="wrap"><span class="hs">${ic('map-pin')}${C.address}</span><div class="r"><span class="hs">${ic('clock')}Mon–Fri 9:00–18:00 · Sat 10:00–16:00</span><a href="https://wa.me/${C.waIntl}">${ic('b-whatsapp')}${C.whatsapp}</a></div></div>`;

  const links = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['services.html', 'Treatments', 'services'], ['contact.html', 'Contact', 'contact']];
  const hd = document.createElement('header');
  hd.className = 'hd';
  hd.innerHTML = `<div class="wrap">
    <a class="logo" href="index.html" aria-label="${C.long} home">${K.logoSvg}<span><b>${C.name}</b><small>Hair & Scalp Clinic · Abuja</small></span></a>
    <nav class="nav" id="nav">${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? 'on' : ''}">${t}</a>`).join('')}<a class="btn btn-p" href="booking.html">${ic('calendar-check')}Book a consultation</a></nav>
    <a class="btn btn-p" href="booking.html">${ic('calendar-check')}Book a consultation</a>
    <button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false">${ic('menu')}</button>
  </div>`;
  document.body.prepend(hd);
  document.body.prepend(ub);
  const bg = hd.querySelector('.burger');
  bg.addEventListener('click', () => { const o = hd.classList.toggle('open'); bg.setAttribute('aria-expanded', o); bg.innerHTML = ic(o ? 'x' : 'menu'); });
  addEventListener('scroll', () => hd.classList.toggle('sc', scrollY > 10), { passive: true });

  /* compact footer */
  const ft = document.createElement('footer');
  ft.className = 'foot';
  ft.innerHTML = `<div class="wrap"><div class="g">
    <div><a class="logo" href="index.html">${K.logoSvg}<span><b>${C.name}</b><small>Hair & Scalp Clinic · Abuja</small></span></a>
      <p class="t">Specialist care for hair loss and scalp conditions, led by trichologist ${C.lead}.</p>
      <div class="socl"><a href="${C.igUrl}" aria-label="Instagram">${ic('b-instagram')}</a><a href="https://wa.me/${C.waIntl}" aria-label="WhatsApp">${ic('b-whatsapp')}</a><a href="mailto:${C.email}" aria-label="Email">${ic('mail')}</a><a href="tel:${C.phoneIntl}" aria-label="Call">${ic('phone')}</a></div></div>
    <div><h4>Explore</h4><div class="lk"><a href="index.html">Home</a><a href="services.html">Treatments</a><a href="about.html">About</a><a href="booking.html">Book online</a><a href="contact.html">Contact</a><a href="services.html#member">Membership</a></div></div>
    <div><h4>Visit & contact</h4><div class="ci">
      <span>${ic('map-pin')}${C.address}</span>
      <a href="https://wa.me/${C.waIntl}">${ic('b-whatsapp')}${C.whatsapp} (bookings)</a>
      <a href="tel:${C.phoneIntl}">${ic('phone')}${C.phone}</a>
      <span>${ic('clock')}Mon–Fri 9–6 · Sat 10–4</span></div></div>
  </div>
  <div class="bt"><span>© ${new Date().getFullYear()} ${C.long}</span><span><a href="admin/">Staff login</a> · Photos are placeholders</span></div></div>`;
  document.body.append(ft);

  const wa = document.createElement('a');
  wa.className = 'wa'; wa.href = 'https://wa.me/' + C.waIntl; wa.setAttribute('aria-label', 'Chat on WhatsApp'); wa.innerHTML = ic('b-whatsapp');
  document.body.append(wa);

  K.toast = (msg) => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3200);
  };
  K.reveal = () => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv-in:not(.on)').forEach((el) => io.observe(el));
  };
  K.imgFallback = () => document.querySelectorAll('img').forEach((i) => i.addEventListener('error', () => { i.style.opacity = 0; }, { once: true }));
  addEventListener('DOMContentLoaded', () => { K.reveal(); K.imgFallback(); });
})();
