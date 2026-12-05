/* Trichocunle Hair & Scalp Clinic — shared data layer (prototype).
   Sample data is generated deterministically around today's date so the
   dashboard always looks "live". Bookings made on the public site are kept
   in localStorage and appear in the dashboard straight away. */
(function () {
  const K = (window.KUNE = window.KUNE || {});

  /* ---------- brand & clinic ---------- */
  K.clinic = {
    name: 'Trichocunle',
    long: 'Trichocunle Hair & Scalp Clinic',
    lead: 'Adekunle Balogun',
    leadShort: 'Kunle',
    city: 'Abuja',
    address: 'Wuse 2, Abuja, FCT',
    phone: '0807 715 5944',
    phoneIntl: '+2348077155944',
    whatsapp: '0809 197 5555',
    waIntl: '2348091975555',
    email: 'hello@trichocunle.com',
    instagram: '@trichologist_trichocunle',
    igUrl: 'https://www.instagram.com/trichologist_trichocunle/',
    hours: [
      ['Monday – Friday', '9:00 – 18:00'],
      ['Saturday', '10:00 – 16:00'],
      ['Sunday', 'Closed'],
    ],
  };

  /* ---------- imagery (Unsplash, to be replaced with clinic photos) ---------- */
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w || 1200}`;
  K.img = {
    hero: U('1632765854612-9b02b6ec2b15', 1400),
    afro: U('1519699047748-de8e457a634e'),
    braid: U('1527203561188-dae1bc1a417f'),
    afro2: U('1707162740897-cf2f057d2a41'),
    treatMan: U('1785860420936-b4f8bb4de5e1'),
    prp: U('1785860458107-5be1a99d4188'),
    apply: U('1785860333038-5c6dce348544'),
    scalp: U('1761819921384-819b969a6dfc'),
    massage: U('1757066033634-bbbf874ce525'),
    tonic: U('1787771366974-10fd5cf0186c'),
    jars: U('1763088160091-1c3dbb0d8bf8'),
    wash: U('1791714887492-d0fe7f9e9993'),
    waiting: U('1762625570087-6d98fca29531'),
    lounge: U('1787496994323-59ac5cff09f9'),
    hall: U('1787496994867-939269b4d323'),
    shelves: U('1786937680099-779e1da6f7f7'),
    manHair: U('1512663150964-d8f43c899f76'),
    manComb: U('1633179963355-44f57f194d54'),
    massager: U('1767953829433-1e405b6889de'),
  };

  /* ---------- services ---------- */
  K.categories = ['Diagnose', 'Treat', 'Restore', 'Maintain'];
  K.services = [
    { id: 'consult', cat: 'Diagnose', name: 'Trichology consultation', dur: 60, price: 35000, img: 'scalp', pop: 1,
      short: 'A full hair and scalp assessment with a written treatment plan.',
      long: 'Medical and lifestyle history, hair-care review, trichoscopy of the scalp, pull and density tests, and a written plan you take home. Blood-test referrals are arranged where needed.',
      incl: ['Digital trichoscopy', 'Hair pull & density test', 'Written treatment plan', 'Lab referral if needed'] },
    { id: 'map', cat: 'Diagnose', name: 'Trichoscopy & density mapping', dur: 45, price: 25000, img: 'massager',
      short: 'High-magnification images that measure density and shaft thickness.',
      long: 'We photograph fixed points on your scalp at 50x and 200x magnification and measure follicle density, miniaturisation and shaft diameter. Repeated every 8–12 weeks to prove what is working.',
      incl: ['50x & 200x imaging', 'Density per cm²', 'Progress report'] },
    { id: 'virtual', cat: 'Diagnose', name: 'Virtual consultation', dur: 40, price: 25000, img: 'afro2',
      short: 'Video assessment for clients outside Abuja or abroad.',
      long: 'A video consultation with a guided photo protocol, product review and a written plan. Ideal for clients in other states or the diaspora.',
      incl: ['Video call', 'Photo protocol', 'Written plan'] },
    { id: 'detox', cat: 'Treat', name: 'Therapeutic scalp detox', dur: 75, price: 45000, img: 'massage', pop: 1,
      short: 'Medicated cleanse, exfoliation and steam for itchy, flaking or congested scalps.',
      long: 'A clinical scalp treatment matched to your diagnosis: medicated cleanse, enzymatic exfoliation, high-frequency therapy and steam, finished with a targeted tonic.',
      incl: ['Medicated cleanse', 'Exfoliation', 'High-frequency', 'Steam & tonic'] },
    { id: 'derm', cat: 'Treat', name: 'Dandruff & seborrhoeic dermatitis clinic', dur: 45, price: 40000, img: 'wash',
      short: 'Calm persistent flaking, itching and redness for good.',
      long: 'Treatment of the cause, not just the flakes: in-clinic therapy plus a home protocol with medicated washes, reviewed at 4 weeks.',
      incl: ['In-clinic therapy', 'Home protocol', '4-week review'] },
    { id: 'laser', cat: 'Treat', name: 'Low-level laser therapy', dur: 30, price: 30000, img: 'apply',
      short: 'Painless red-light sessions that stimulate weakened follicles.',
      long: 'Medical-grade low-level laser sessions that improve blood flow and prolong the growth phase. Usually twice weekly as part of a programme.',
      incl: ['Medical-grade device', '30-minute session', 'Progress tracking'] },
    { id: 'prp', cat: 'Restore', name: 'PRP hair restoration', dur: 90, price: 180000, img: 'prp', pop: 1,
      short: 'Your own platelet-rich plasma, injected to wake up thinning follicles.',
      long: 'Platelet-rich plasma is prepared from a small blood sample and placed into thinning areas. Best results come from a course of three sessions a month apart, then maintenance.',
      incl: ['Blood draw & centrifuge', 'Numbing', 'Scalp injections', 'Aftercare kit'] },
    { id: 'prp3', cat: 'Restore', name: 'PRP course of three', dur: 90, price: 480000, img: 'treatMan',
      short: 'Three PRP sessions with density mapping before and after.',
      long: 'Our most effective programme for androgenetic and early traction alopecia: three PRP sessions one month apart, with trichoscopy at the start and end.',
      incl: ['3 PRP sessions', '2 density mappings', 'Home serum'] },
    { id: 'micro', cat: 'Restore', name: 'Microneedling with growth serum', dur: 60, price: 85000, img: 'apply',
      short: 'Controlled micro-channels that boost absorption of growth actives.',
      long: 'Scalp microneedling combined with a peptide and growth-factor serum. Often paired with laser or PRP for faster results.',
      incl: ['Numbing', 'Microneedling', 'Growth serum'] },
    { id: 'traction', cat: 'Restore', name: 'Traction alopecia recovery programme', dur: 60, price: 250000, img: 'braid',
      short: '12 weeks to rebuild edges and hairlines lost to tight styles.',
      long: 'A 12-week programme for edges and hairlines damaged by braids, weaves and wigs: six in-clinic treatments, styling guidance and monthly density checks.',
      incl: ['6 treatments', 'Monthly mapping', 'Protective-style plan'] },
    { id: 'men', cat: 'Restore', name: "Men's hair loss programme", dur: 45, price: 120000, img: 'manHair',
      short: 'Crown and hairline thinning, assessed and treated early.',
      long: 'A 3-month programme for male pattern hair loss combining laser, topical therapy and medical referral where appropriate.',
      incl: ['Assessment', '6 laser sessions', 'Topical plan'] },
    { id: 'review', cat: 'Maintain', name: 'Follow-up review', dur: 30, price: 15000, img: 'massager',
      short: 'Progress photos, measurements and plan adjustments.',
      long: 'A short review to compare your trichoscopy images, adjust your plan and answer questions.',
      incl: ['Progress imaging', 'Plan update'] },
    { id: 'member', cat: 'Maintain', name: 'Hair health membership', dur: 45, price: 45000, img: 'tonic', unit: '/month',
      short: 'One treatment a month, quarterly mapping and 10% off products.',
      long: 'For clients who want to keep their results: one scalp treatment every month, density mapping every quarter and 10% off all products.',
      incl: ['Monthly treatment', 'Quarterly mapping', '10% off products'] },
  ];
  K.svc = (id) => K.services.find((s) => s.id === id);

  K.conditions = [
    ['Traction alopecia', 'Thinning edges and hairline from braids, wigs, weaves and tight styles.'],
    ['Androgenetic alopecia', 'Gradual thinning at the crown or part line, in men and women.'],
    ['Telogen effluvium', 'Sudden shedding after stress, illness, surgery or childbirth.'],
    ['Alopecia areata', 'Round, smooth patches where hair falls out suddenly.'],
    ['CCCA', 'Scarring hair loss starting at the crown, common in women of African descent.'],
    ['Dandruff & seborrhoeic dermatitis', 'Flaking, itching and redness that keeps coming back.'],
    ['Breakage & damage', 'Hair that snaps from relaxers, heat or colour before it can grow long.'],
    ['Postpartum hair loss', 'Heavy shedding in the months after having a baby.'],
  ];

  /* ---------- helpers ---------- */
  K.naira = (n) => '₦' + Math.round(n).toLocaleString('en-NG');
  K.nairaK = (n) => (n >= 1e6 ? '₦' + (n / 1e6).toFixed(n >= 1e7 ? 1 : 2) + 'M' : n >= 1e3 ? '₦' + Math.round(n / 1e3) + 'k' : '₦' + n);
  K.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  K.pad = (n) => String(n).padStart(2, '0');
  K.ymd = (d) => d.getFullYear() + '-' + K.pad(d.getMonth() + 1) + '-' + K.pad(d.getDate());
  K.parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  K.addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  K.today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  K.MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  K.MONTHS_L = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  K.DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  K.fmtDate = (s) => { const d = typeof s === 'string' ? K.parse(s) : s; return K.DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + K.MONTHS[d.getMonth()]; };
  K.fmtTime = (t) => { const [h, m] = t.split(':').map(Number); return (h % 12 || 12) + ':' + K.pad(m) + (h < 12 ? ' am' : ' pm'); };
  K.initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  K.store = store;

  /* slots for the booking page */
  K.slots = (date) => {
    const d = typeof date === 'string' ? K.parse(date) : date;
    const dow = d.getDay();
    if (dow === 0) return [];
    const [a, b] = dow === 6 ? [10, 16] : [9, 18];
    const out = [];
    let seed = d.getDate() * 31 + d.getMonth() * 7;
    for (let h = a; h < b; h++) for (const m of [0, 30]) {
      seed = (seed * 9301 + 49297) % 233280;
      out.push({ t: K.pad(h) + ':' + K.pad(m), free: seed / 233280 > 0.38 });
    }
    return out;
  };

  /* site bookings (made on the public website) */
  K.addBooking = (b) => { const list = store.get('kune_site_bookings', []); list.push(b); store.set('kune_site_bookings', list); };
  K.siteBookings = () => store.get('kune_site_bookings', []);

  /* ---------- sample business data for the dashboard ---------- */
  K.buildData = function () {
    let s = 20261207;
    const r = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
    const pick = (a) => a[Math.floor(r() * a.length)];
    const wpick = (pairs) => { const t = pairs.reduce((a, p) => a + p[1], 0); let x = r() * t; for (const p of pairs) { if ((x -= p[1]) <= 0) return p[0]; } return pairs[0][0]; };

    const fF = ['Amina', 'Chiamaka', 'Ngozi', 'Halima', 'Funmilayo', 'Adaeze', 'Zainab', 'Ifeoma', 'Blessing', 'Aisha', 'Temitope', 'Nneka', 'Hauwa', 'Folake', 'Chioma', 'Maryam', 'Oluwaseun', 'Kemi', 'Fatima', 'Uche', 'Yetunde', 'Bisola', 'Hadiza', 'Ebere', 'Damilola', 'Rukayya', 'Tolani', 'Ogechi', 'Salamatu', 'Ijeoma', 'Mercy', 'Esther', 'Joy', 'Patience', 'Grace', 'Khadija', 'Amarachi', 'Lami', 'Nkechi', 'Tobi'];
    const mF = ['Ibrahim', 'Chinedu', 'Emeka', 'Musa', 'Tunde', 'Obinna', 'Yusuf', 'Segun', 'Abubakar', 'Kelechi', 'Femi', 'Usman', 'Ikenna', 'Bello', 'Dayo', 'Nnamdi', 'Sani', 'Gbenga', 'Aliyu', 'Chukwudi', 'Babatunde', 'Mohammed'];
    const L = ['Okafor', 'Bello', 'Adeyemi', 'Musa', 'Eze', 'Abubakar', 'Okonkwo', 'Ibrahim', 'Balogun', 'Nwosu', 'Yusuf', 'Adebayo', 'Obi', 'Danjuma', 'Ogunleye', 'Mohammed', 'Chukwu', 'Aliyu', 'Ojo', 'Umar', 'Nwachukwu', 'Garba', 'Olawale', 'Onyeka', 'Suleiman', 'Ekwueme', 'Lawal', 'Ogbonna', 'Sanni', 'Akande', 'Idris', 'Uzor', 'Bakare', 'Shehu', 'Okeke', 'Fashola', 'Dikko', 'Anyanwu', 'Oyelaran', 'Tanko'];
    const areas = ['Maitama', 'Wuse II', 'Asokoro', 'Gwarinpa', 'Jabi', 'Garki', 'Lokogoma', 'Katampe', 'Utako', 'Life Camp', 'Kubwa', 'Lugbe', 'Guzape', 'Wuye', 'Apo'];
    const hairF = ['4C natural', '4B natural', 'Relaxed', 'Locs', 'Texturised', 'Transitioning', '4A natural'];
    const hairM = ['Low cut', '4C natural', 'Waves', 'Locs', 'Shaved'];
    const condF = [['Traction alopecia', 5], ['Telogen effluvium', 2], ['Androgenetic alopecia', 2], ['Dandruff & seborrhoeic dermatitis', 2], ['CCCA', 1.2], ['Breakage & damage', 2], ['Postpartum hair loss', 1.4], ['Alopecia areata', 0.8]];
    const condM = [['Androgenetic alopecia', 6], ['Alopecia areata', 1.2], ['Dandruff & seborrhoeic dermatitis', 2], ['Telogen effluvium', 1]];
    const sources = [['Instagram', 38], ['Google', 22], ['Referral', 24], ['Walk-in', 6], ['TikTok', 10]];
    const staff = ['Kunle', 'Amaka'];

    const T = K.today();
    const start = K.addDays(T, -400);
    const end = K.addDays(T, 35);

    const clients = [];
    const newClient = (joined) => {
      const female = r() < 0.74;
      const name = (female ? pick(fF) : pick(mF)) + ' ' + pick(L);
      const id = 'C' + String(1001 + clients.length);
      const c = {
        id, name, female, joined: K.ymd(joined),
        phone: '+234 ' + pick(['803', '806', '813', '816', '703', '706', '810', '814', '903', '905', '802', '808']) + ' ' + String(100 + Math.floor(r() * 900)) + ' ' + String(1000 + Math.floor(r() * 9000)),
        email: name.toLowerCase().replace(' ', '.') + '@' + pick(['gmail.com', 'gmail.com', 'yahoo.com', 'outlook.com', 'icloud.com']),
        area: pick(areas), age: 22 + Math.floor(r() * 36),
        hair: female ? pick(hairF) : pick(hairM),
        cond: wpick(female ? condF : condM),
        source: wpick(sources),
        density0: 105 + Math.floor(r() * 50),
        notes: '',
      };
      clients.push(c);
      return c;
    };

    const appts = [];
    let aid = 5000;
    for (let d = new Date(start); d <= end; d = K.addDays(d, 1)) {
      const dow = d.getDay();
      if (dow === 0) continue;
      const age = (d - start) / 864e5; // growth over time
      const season = 1 + 0.12 * Math.sin((d.getMonth() + 1) / 12 * Math.PI * 2 - 1.2) + (d.getMonth() === 11 ? 0.18 : 0);
      const base = (3.2 + age / 400 * 4.6) * season * (dow === 6 ? 1.35 : dow === 1 ? 0.85 : 1);
      const fut = d > T;
      const daysAhead = (d - T) / 864e5;
      let n = Math.max(1, Math.round(base + (r() - 0.5) * 3));
      if (fut) n = Math.max(0, Math.round(n * Math.max(0.15, 1 - daysAhead / 30)));
      const [h0, h1] = dow === 6 ? [10, 16] : [9, 18];
      const used = {};
      for (let i = 0; i < n; i++) {
        const st = staff[i % 2 === 0 ? 0 : 1];
        let h, m, slot, tries = 0, ok = false;
        const nSlots = (h1 - h0) * 2;
        while (!ok && tries < 14) {
          slot = Math.floor(r() * (nSlots - 2)); tries++;
          ok = !used[st + slot] && !used[st + (slot + 1)] && !used[st + (slot + 2)];
        }
        if (!ok) continue;
        used[st + slot] = used[st + (slot + 1)] = used[st + (slot + 2)] = 1;
        h = h0 + Math.floor(slot / 2); m = slot % 2 ? 30 : 0;
        let c;
        if (clients.length < 25 || r() < 0.38) c = newClient(d);
        else { const pool = clients.slice(Math.max(0, clients.length - 140)); c = r() < 0.7 ? pick(pool) : pick(clients); }
        const first = !appts.some((a) => a.cid === c.id);
        let sid;
        if (first) sid = wpick([['consult', 8], ['virtual', 1.2], ['map', 1], ['detox', 1]]);
        else sid = wpick([['review', 3], ['detox', 4], ['laser', 4], ['prp', 3], ['micro', 2], ['derm', 1.4], ['prp3', 0.7], ['traction', c.cond === 'Traction alopecia' ? 1.6 : 0.2], ['men', c.female ? 0 : 1.6], ['member', 1], ['map', 1.5]]);
        if (st === 'Amaka' && ['prp', 'prp3', 'consult'].includes(sid)) sid = 'detox';
        const sv = K.svc(sid);
        const priceAdj = d < K.addDays(T, -200) ? 0.9 : 1;
        let status;
        const dateS = K.ymd(d);
        if (fut) status = r() < Math.min(0.55, 0.12 + daysAhead / 40) ? 'pending' : 'confirmed';
        else if (+d === +T) status = h < new Date().getHours() ? 'completed' : (r() < 0.2 ? 'pending' : 'confirmed');
        else status = wpick([['completed', 85], ['cancelled', 9], ['noshow', 4]]);
        appts.push({
          id: 'A' + aid++, cid: c.id, sid, date: dateS, time: K.pad(h) + ':' + K.pad(m), dur: sv.dur,
          price: Math.round(sv.price * priceAdj / 500) * 500, status, staff: st,
          pay: wpick([['Transfer', 58], ['POS', 30], ['Cash', 8], ['Paystack', 14]]),
          source: first ? c.source : wpick([['Rebooked in clinic', 6], ['WhatsApp', 4], ['Website', 3]]),
          created: K.ymd(K.addDays(d, -Math.floor(r() * 14) - 1)),
        });
      }
    }

    /* product sales */
    const products = [
      { id: 'P1', name: 'Rosemary & peppermint scalp tonic', price: 12500, stock: 24, min: 10, sold: 0 },
      { id: 'P2', name: 'Medicated anti-dandruff wash', price: 9500, stock: 7, min: 10, sold: 0 },
      { id: 'P3', name: 'Peptide growth serum 30 ml', price: 28000, stock: 16, min: 8, sold: 0 },
      { id: 'P4', name: 'Silicone scalp massager', price: 6000, stock: 41, min: 12, sold: 0 },
      { id: 'P5', name: 'Bond-repair deep conditioner', price: 15000, stock: 4, min: 8, sold: 0 },
      { id: 'P6', name: 'Satin sleep bonnet', price: 5500, stock: 33, min: 15, sold: 0 },
      { id: 'P7', name: 'PRP aftercare kit', price: 18000, stock: 11, min: 6, sold: 0 },
    ];
    const sales = [];
    appts.forEach((a) => {
      if (a.status !== 'completed' || r() > 0.42) return;
      const p = pick(products);
      const q = r() < 0.2 ? 2 : 1;
      p.sold += q;
      sales.push({ date: a.date, pid: p.id, cid: a.cid, qty: q, amt: p.price * q });
    });

    /* ratings and per-client notes */
    clients.forEach((c) => {
      const mine = appts.filter((a) => a.cid === c.id);
      c.visits = mine.filter((a) => a.status === 'completed').length;
      c.spend = mine.filter((a) => a.status === 'completed').reduce((t, a) => t + a.price, 0) + sales.filter((x) => x.cid === c.id).reduce((t, x) => t + x.amt, 0);
      const last = mine.filter((a) => a.status === 'completed').map((a) => a.date).sort().pop();
      c.last = last || null;
      c.next = mine.filter((a) => a.date >= K.ymd(T) && (a.status === 'confirmed' || a.status === 'pending')).map((a) => a.date).sort()[0] || null;
      c.notes = pick([
        'Prefers morning appointments. Sensitive scalp, patch-test new products.',
        'Wears knotless braids; advised max 6 weeks per install with loose edges.',
        'Iron and vitamin D results came back low; GP following up.',
        'Responds well to laser. Keep high-frequency short.',
        'Shedding started 3 months after surgery. Reassured; tracking monthly.',
        'Uses relaxer every 8 weeks. Discussed stretching to 12.',
        'Travels often; book virtual reviews between visits.',
        'Very happy with edge regrowth. Happy to give a testimonial.',
      ]);
    });

    const expenses = { Rent: 650000, Salaries: 1150000, Consumables: 0.11, Marketing: 280000, Utilities: 210000, Equipment: 150000 };
    return { clients, appts, products, sales, expenses, staff };
  };
})();
