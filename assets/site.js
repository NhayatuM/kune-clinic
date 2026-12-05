/* Shared header, footer and behaviours for the public site */
(function () {
  const K = window.KUNE, C = K.clinic;
  const page = document.body.dataset.page || '';

  K.icon = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round"/></svg>',
    lens: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5M10.5 7.5v6M7.5 10.5h6"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16M7 15l4-4 3 3 5-6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/></svg>',
    strand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 21c0-5 2-6 2-10S8 5 8 3M14 21c0-5 2-6 2-10s-2-6-2-8"/><circle cx="8" cy="21" r="1" fill="currentColor"/><circle cx="14" cy="21" r="1" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5A9.5 9.5 0 003.8 16.8L2.5 21.5l4.8-1.3A9.5 9.5 0 1012 2.5zm0 17.3a7.8 7.8 0 01-4-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A7.8 7.8 0 1112 19.8zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.4 6.4 0 01-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 00-.6.3 2.7 2.7 0 00-.9 2 4.7 4.7 0 001 2.5 10.8 10.8 0 004.1 3.6c1.5.7 2.1.7 2.9.6a2.4 2.4 0 001.6-1.1 2 2 0 00.1-1.1c0-.1-.2-.2-.4-.3z"/></svg>',
  };
  K.logoSvg = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="none" stroke="currentColor" stroke-opacity=".35"/><circle cx="22" cy="22" r="16.5" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="1 3"/><text x="22" y="30.5" text-anchor="middle" font-family="Bodoni Moda,Didot,serif" font-size="24" font-style="italic" fill="currentColor">T</text><circle cx="35.5" cy="10" r="3.2" fill="#e8684a"/></svg>';

  const links = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['services.html', 'Treatments', 'services'], ['contact.html', 'Contact', 'contact']];
  const ub = document.createElement('div');
  ub.className = 'ub';
  ub.innerHTML = `<div class="wrap"><span class="hs">${C.address} · Mon–Fri 9–6, Sat 10–4</span><span><i></i>Bookings on WhatsApp <a href="https://wa.me/${C.waIntl}">${C.whatsapp}</a></span></div>`;
  const hd = document.createElement('header');
  hd.className = 'hd' + (page === 'home' ? ' over' : '');
  hd.innerHTML = `<div class="wrap">
    <a class="logo" href="index.html" aria-label="${C.long} home">${K.logoSvg}<span><b>${C.name}</b><small>Hair & Scalp Clinic · Abuja</small></span></a>
    <nav class="nav" id="nav">${links.map(([h, t, k]) => `<a href="${h}" class="${k === page ? 'on' : ''}">${t}</a>`).join('')}<a class="btn btn-p" href="booking.html">Book a consultation</a></nav>
    <a class="btn btn-p" href="booking.html">Book a consultation</a>
    <button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false"><span></span><span></span></button>
  </div>`;
  document.body.prepend(hd);
  document.body.prepend(ub);
  const bg = hd.querySelector('.burger');
  bg.addEventListener('click', () => { const o = hd.classList.toggle('open'); bg.setAttribute('aria-expanded', o); });
  addEventListener('scroll', () => hd.classList.toggle('sc', scrollY > 40), { passive: true });

  const ft = document.createElement('footer');
  ft.className = 'foot';
  ft.innerHTML = `<div class="wrap"><div class="g">
    <div><a class="logo" href="index.html">${K.logoSvg}<span><b>${C.name}</b><small>Hair & Scalp Clinic · Abuja</small></span></a>
      <p style="margin-top:22px;max-width:36ch">Specialist diagnosis and treatment of hair loss and scalp conditions in Wuse 2, Abuja. Led by trichologist ${C.lead}.</p>
      <form class="news" onsubmit="event.preventDefault();this.reset();KUNE.toast('Thank you. You\'re on the list for hair health tips.')"><input type="email" required placeholder="Email for monthly hair tips" aria-label="Email"><button class="btn btn-a">Join</button></form></div>
    <div><h4>Clinic</h4><a href="about.html">About ${C.leadShort}</a><a href="services.html">Treatments & prices</a><a href="booking.html">Book online</a><a href="contact.html">Contact & directions</a><a href="admin/">Staff login</a></div>
    <div><h4>Get in touch</h4><a href="https://wa.me/${C.waIntl}">WhatsApp ${C.whatsapp}</a><a href="tel:${C.phoneIntl}">Call ${C.phone}</a><a href="${C.igUrl}">Instagram ${C.instagram}</a><a href="mailto:${C.email}">${C.email}</a></div>
    <div><h4>Opening hours</h4>${C.hours.map(([d, h]) => `<div class="hr"><span>${d}</span><span>${h}</span></div>`).join('')}<p style="margin-top:14px">${C.address}</p></div>
  </div><div class="word" aria-hidden="true">Trichocunle</div><div class="bt"><span>© ${new Date().getFullYear()} ${C.long}. All rights reserved.</span><span>Photos are placeholders from Unsplash</span></div></div>`;
  document.body.append(ft);

  const wa = document.createElement('a');
  wa.className = 'wa'; wa.href = 'https://wa.me/' + C.waIntl; wa.setAttribute('aria-label', 'Chat on WhatsApp'); wa.innerHTML = K.icon.wa;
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
