/* Aldana Correa · Aerial Artist */
(() => {
  const WHATSAPP = '5493517892061';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---------- Fotos ----------
  const comp = ['3791', '3794', '3796', '3800', '3802', '3804', '3808', '3810', '3814', '3816', '3820', '3824', '3827', '3829'];
  const sequence = ['3791', '3796', '3794', '3802', '3804', '3808', '3810', '3814', '3816', '3820', '3824', '3827', '3829'];
  const photos = [
    ...['3810', '3829', '3794', '3824', '3802', '3791', '3816', '3804', '3827', '3814'].map((n) => ({ cat: 'comp', full: `img/comp-${n}.jpg`, sm: `img/comp-${n}-p.jpg` })),
    ...['1350', '1364', '1370', '1372', '1379', '1380', '1401', '1403', '1404', '1410', '1413', '1415'].map((n) => ({ cat: 'show', full: `img/aro-${n}.jpg`, sm: `img/aro-${n}-sm.jpg` })),
    ...['1577', '1580', '1584', '1600', '1611', '1612', '1619', '1628', '1629', '1651'].map((n) => ({ cat: 'show', full: `img/trape-${n}.jpg`, sm: `img/trape-${n}-sm.jpg` })),
    ...['1205', '1202', '1213', '1209', '1226', '1203', '1215', '1227', '1201', '1222', '1206', '1219', '1225', '1199', '1214', '1217', '1204', '1197'].map((n) => ({ cat: 'show', full: `img/show-${n}.jpg`, sm: `img/show-${n}-sm.jpg` })),
    ...['1402', '1370', '1413', '1379', '1415', '1401', '1369', '1403', '1371', '1405'].map((n) => ({ cat: 'stage', full: `img/stage-${n}.jpg`, sm: `img/stage-${n}-sm.jpg` })),
    ...['3354', 'hoop', '3331', '3390', '3423', '3426', '3447'].map((n) => {
      const id = n === 'hoop' ? 'hoop-studio' : `studio-${n}`;
      return { cat: 'studio', full: `img/${id}.jpg`, sm: `img/${id}-sm.jpg` };
    }),
  ];

  // ---------- Textos ----------
  const en = {
    'nav.artist': 'Artist', 'nav.coach': 'Coach',
    'hero.role1': 'Aerial artist · National champion', 'hero.role2': 'Aerial Coach & Mentor',
    'hero.strip': "Get in touch and let's create something magical together.",
    'intro.hello': "Hi, I'm Aldana Correa.",
    'intro.p1': 'Aerial artist, Aerial Coach and aerial acrobatics instructor with more than 10 years of experience in aerial disciplines.',
    'intro.p2': 'My passion for movement led me to explore static trapeze, hoop, silks, straps, dance trapeze and aerial hammock, always looking for new ways to challenge the body and to tell something in the air.',
    'intro.p3': 'I blend strength, flexibility, technique and body awareness with dance and expression. On stage and in the studio I look for the same thing: for the air to be a space of freedom.',
    'p1.title': 'Aerial artist',
    'p1.text': 'I create acts that bring together technical precision, strength and poetry. National champion at the 2019 Argentine Aerial Acrobatics Tournament and 2020 World Championship qualifier in static trapeze, I take every routine to theatres, galas, festivals and events, adapting it to the space, the height and the light.',
    'p1.cta': 'Watch show reel', 'p1.cta2': 'Acts for your event →',
    'reel.title': 'TAAT National <em>Final</em> 2019',
    'reel.sub': 'Static trapeze · the routine that won me first place nationally and a spot at the 2020 World Championship.',
    'reel.credit': 'Video: Best Shot · Leonardo Pérez',
    'p2.title': 'Aerial Coach & Mentor',
    'p2.text': 'I teach Aerial Straps, Static Trapeze, Dance Trapeze, Aerial Silks, Aerial Hammock and Aerial Hoop, adapting every session to each person’s level, goals and needs. I help artists create and refine their acts so they reach the stage with their own voice.',
    'p2.text2': 'I believe in enthusiastic, innovative and personalised teaching, where every student builds strength, safety and confidence.',
    'gal.show': 'Show',
    'nav.comp': 'Competition', 'nav.about': 'About', 'nav.acts': 'Acts', 'nav.gallery': 'Gallery', 'nav.press': 'Press kit', 'nav.booking': 'Booking',
    'hero.award': 'TAAT national champion · 2020 World Championship qualifier',
    'hero.eyebrow': 'Aerial artist · Coach',
    'hero.lead': 'Static trapeze, aerial hoop, silks and straps. Acts that turn the air into a stage.',
    'hero.cta': 'Book an act', 'hero.cta2': 'View gallery',
    'hero.stat1': 'years in aerial arts', 'hero.stat2': 'national champion', 'hero.stat3': 'available to tour',
    'comp.eyebrow': 'Competition',
    'comp.title': 'National champion, on the road to the <em>World</em> Championship',
    'comp.sub': 'At the 2019 national final of the Argentine Aerial Acrobatics Tournament (Torneo Argentino de Acrotelas) I won first place nationally and qualified for the 2020 World Championship with a static trapeze routine.',
    'comp.event': 'Argentine Aerial Acrobatics Tournament',
    'comp.b1': 'national place', 'comp.b2': 'World qualifier', 'comp.b3t': 'Trapeze', 'comp.b3': 'static · routine',
    'comp.hint': 'Swipe to see the routine →',
    'about.caption': 'Aerial straps', 'about.eyebrow': 'About me',
    'about.title': 'Strength, technique and <em>poetry</em> in the air',
    'about.p1': "I'm an aerial artist and aerial acrobatics coach with more than 10 years of experience in aerial disciplines. My work blends strength and technical precision with dance and expression.",
    'about.p2': 'I perform on static trapeze, aerial hoop, silks, straps, dance trapeze and aerial hammock, and I create custom acts for every stage, every lighting design and every audience.',
    'about.p3': 'I also teach: I coach at Aerial Experience, a space in Córdoba, Argentina, where everyone can find their own way to fly.',
    'about.cta': 'Get in touch',
    'about.ae': 'Aerial dance classes in Nueva Córdoba: straps, dance trapeze and aerial hammock.', 'about.aeCta': 'Visit the website →',
    'disc.eyebrow': 'Disciplines', 'disc.title': 'Six apparatus, one <em>flight</em>',
    'disc.hoop': 'Aerial hoop', 'disc.hoopT': 'Spins, balances and drops inside a suspended circle. My stage apparatus.',
    'disc.silks': 'Aerial silks', 'disc.silksT': 'Wraps, climbs and drops on two long fabrics that become part of the choreography.',
    'disc.strapsT': 'Two straps that demand strength and control: pulls, rotations and dynamic figures.',
    'disc.static': 'Static trapeze', 'disc.staticT': 'Poses and transitions on the bar, with clean lines and precision. My competition apparatus.',
    'disc.danceT': 'The trapeze that flies: swings, spins and choreographic movement in the air.',
    'disc.hammockT': 'A hammock-shaped fabric for inversions, wraps and soft drops.',
    'acts.eyebrow': 'For your event', 'acts.title': 'Acts people <em>remember</em>',
    'acts.sub': 'Every act is adapted to the venue, the available height and the lighting design.',
    'acts.a1': 'Stage act', 'acts.a1T': 'Trapeze or aerial hoop with choreography and lighting design, made for theatres, galas and festivals.',
    'acts.a2': 'Event shows', 'acts.a2T': 'Weddings, parties, launches and corporate events: an aerial moment that amazes your guests.',
    'acts.a3': 'Workshops & classes', 'acts.a3T': 'Hoop, silks, straps and trapeze intensives for schools, studios and festivals, in English or Spanish.',
    'gal.eyebrow': 'Gallery', 'gal.title': 'Competition, stage and <em>studio</em>',
    'gal.all': 'All', 'gal.comp': 'Competition', 'gal.stage': 'Stage', 'gal.studio': 'Studio',
    'press.title': 'Everything you need to <em>book me</em>',
    'press.bio': 'Short bio', 'press.copy': 'Copy', 'press.copied': 'Copied ✓',
    'press.bioT': 'Aldana Correa is an aerial artist, Aerial Coach and aerial acrobatics instructor from Córdoba, Argentina, with more than 10 years of experience in aerial disciplines. National champion at the Argentine Aerial Acrobatics Tournament (TAAT) and 2020 World Championship qualifier in static trapeze, she performs on trapeze, aerial hoop, silks, straps, dance trapeze and aerial hammock. Her work blends strength, flexibility, technique and body awareness with dance and expression, and sees the air as a space of freedom. Together with her friends she created Aerial Experience, a refuge for free expression where everyone can discover their own way to fly.',
    'press.photos': 'High-res photos', 'press.photosT': 'Competition, stage and studio photos in high resolution, free for press and promotion with credit.',
    'press.photosComp': 'Competition photos', 'press.photosCta': 'Stage & studio',
    'press.rider': 'Technical rider', 'press.riderT': 'Clear height, rigging point and lighting and sound requirements for each act. I send it with the proposal.',
    'press.riderCta': 'Request rider',
    'book.title': "Let's make your event <em>fly</em>",
    'book.text': "Tell me the date, the city and the type of event. I'll reply with a proposal and the technical rider.",
    'book.name': 'Name', 'book.date': 'Event date', 'book.city': 'City and country', 'book.type': 'Type of event',
    'book.t1': 'Stage act or festival', 'book.t2': 'Wedding or party', 'book.t3': 'Corporate event', 'book.t4': 'Workshop or classes', 'book.t5': 'Other',
    'book.msg': 'Tell me more (optional)', 'book.send': 'Send via WhatsApp',
    'footer.by': 'Website by',
  };
  const es = {};
  $$('[data-i18n]').forEach((el) => { es[el.dataset.i18n] = el.innerHTML; });
  es['press.copied'] = 'Copiado ✓';
  let lang = 'es';
  const t = (k) => (lang === 'en' ? en[k] : es[k]) ?? es[k] ?? k;

  function setLang(next) {
    lang = next;
    document.documentElement.lang = next;
    $$('[data-i18n]').forEach((el) => { const v = t(el.dataset.i18n); if (v) el.innerHTML = v; });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
    try { localStorage.setItem('aldi-lang', next); } catch {}
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const saved = (() => { try { return localStorage.getItem('aldi-lang'); } catch { return null; } })();
  const urlLang = new URLSearchParams(location.search).get('lang');
  const initial = urlLang || saved || (navigator.language?.startsWith('es') ? 'es' : 'en');
  if (initial === 'en') setLang('en');

  // ---------- Hero: las fotos que elegiste en el juego, en tu orden ----------
  const heroPhotos = ['comp-3791', 'comp-3796', 'comp-3798', 'comp-3799', 'comp-3804', 'comp-3805', 'comp-3806', 'comp-3807', 'comp-3808', 'comp-3809', 'comp-3810', 'comp-3812', 'comp-3813', 'comp-3814', 'comp-3815', 'comp-3816', 'comp-3818', 'comp-3821', 'comp-3822', 'comp-3823', 'comp-3826', 'comp-3827', 'stage-1402', 'stage-1370', 'stage-1413', 'stage-1379', 'stage-1415', 'stage-1401', 'stage-1369', 'stage-1403', 'stage-1371', 'stage-1405', 'studio-3354', 'hoop-studio', 'studio-3331', 'studio-3390', 'studio-3423', 'studio-3426', 'studio-3447'];
  const wrap = $('.hero-slides');
  const slides = [wrap.querySelector('img')];
  heroPhotos.slice(1).forEach(() => { const im = document.createElement('img'); im.alt = ''; wrap.append(im); slides.push(im); });
  const load = (i) => { const im = slides[i]; if (im && !im.src) { im.src = `img/${heroPhotos[i]}.jpg`; im.classList.toggle('portrait', heroPhotos[i].startsWith('studio') || heroPhotos[i] === 'hoop-studio'); } };
  load(1);
  let current = 0, timer;
  $('.hero-dots')?.remove();
  function show(i) {
    load(i); load((i + 1) % slides.length);
    slides[current].classList.remove('is-on');
    current = i;
    slides[current].classList.add('is-on');
  }
  const restart = () => { clearInterval(timer); timer = setInterval(() => show((current + 1) % slides.length), 5000); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) restart();

  // ---------- Lightbox ----------
  const lb = $('#lightbox'), lbImg = $('img', lb);
  let list = [], idx = 0;
  function openLb(items, i) { list = items; idx = i; lbImg.src = list[idx]; lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  const step = (d) => { idx = (idx + d + list.length) % list.length; lbImg.src = list[idx]; };
  $('.lb-close').addEventListener('click', closeLb);
  $('.lb-prev').addEventListener('click', () => step(-1));
  $('.lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  let touchX = null;
  lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); touchX = null; });

  // ---------- Secuencia de la coreografía ----------
  const strip = $('#filmstrip');
  const seqFull = sequence.map((n) => `img/comp-${n}.jpg`);
  sequence.forEach((n, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Foto ${i + 1}`);
    b.innerHTML = `<img src="img/comp-${n}-p.jpg" alt="" loading="lazy"><span>${String(i + 1).padStart(2, '0')}</span>`;
    b.addEventListener('click', () => openLb(seqFull, i));
    strip.append(b);
  });

  // ---------- Galería ----------
  const masonry = $('#masonry');
  photos.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.cat = p.cat;
    b.innerHTML = `<img src="${p.sm}" alt="" loading="lazy">`;
    b.addEventListener('click', () => {
      const visible = photos.filter((x) => !masonry.querySelector(`[data-full="${x.full}"]`)?.hidden);
      openLb(visible.map((x) => x.full), visible.indexOf(p));
    });
    b.dataset.full = p.full;
    masonry.append(b);
  });
  $$('.filters button').forEach((f) => f.addEventListener('click', () => {
    $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
    $$('button', masonry).forEach((b) => { b.hidden = f.dataset.filter !== 'all' && b.dataset.cat !== f.dataset.filter; });
  }));

  // ---------- Aparecer al hacer scroll ----------
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  // ---------- Copiar bio ----------
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const text = $(b.dataset.copy).innerText.trim();
    try { await navigator.clipboard.writeText(text); } catch { return; }
    const prev = b.innerHTML; b.innerHTML = t('press.copied');
    setTimeout(() => { b.innerHTML = prev; }, 1800);
  }));

  // ---------- Booking por WhatsApp ----------
  $('#booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const L = lang === 'en'
      ? ['Hi Aldana! I would like to book an aerial act.', 'Name', 'Date', 'City', 'Event', 'Details']
      : ['¡Hola Aldana! Quiero contratar un acto aéreo.', 'Nombre', 'Fecha', 'Ciudad', 'Evento', 'Detalles'];
    const lines = [L[0], `${L[1]}: ${d.name}`, d.date && `${L[2]}: ${d.date}`, `${L[3]}: ${d.city}`, `${L[4]}: ${d.type}`, d.msg && `${L[5]}: ${d.msg}`].filter(Boolean);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  // Show reel: vertical en celular, horizontal en compu
  const reel = $('#reel-video');
  if (reel) {
    const vertical = matchMedia('(max-width: 700px)').matches;
    reel.src = vertical ? reel.dataset.v : reel.dataset.h;
    reel.classList.toggle('is-vertical', vertical);
  }

  $('#year').textContent = new Date().getFullYear();
  void comp;
})();
