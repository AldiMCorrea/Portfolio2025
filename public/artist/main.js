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
    ...['1402', '1370', '1413', '1379', '1415', '1401', '1369', '1403', '1371', '1405'].map((n) => ({ cat: 'stage', full: `img/stage-${n}.jpg`, sm: `img/stage-${n}-sm.jpg` })),
    ...['3354', '3327', '3419', 'hoop', '3331', '3390', '3423', '3426', '3447'].map((n) => {
      const id = n === 'hoop' ? 'hoop-studio' : `studio-${n}`;
      return { cat: 'studio', full: `img/${id}.jpg`, sm: `img/${id}-sm.jpg` };
    }),
  ];

  // ---------- Textos ----------
  const en = {
    'nav.students': 'Students', 'stu.eyebrow': 'My students', 'stu.title': 'Watch my students <em>fly</em>',
    'stu.sub': 'Routines I created with my static trapeze, aerial hoop and silks students for the end-of-year showcases, plus moments from studio training.',
    'stu.all': 'All', 'stu.trape': 'Trapeze & hoop · 2019', 'stu.gato': 'The Cat in the Hat · silks 2021', 'stu.payasas': 'Wicked clowns · trapeze 2021',
    'stu.credit': 'Photos: Best Shot · Expresarte 2019 & 2021',
    'stu.estudio': 'Studio training · 2019',
    'stu.dl': 'Download full size', 'stu.allTitle': 'Download every photo of the act:',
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

  // Video corto de la competencia en el banner (si el dispositivo lo permite)
  const hv = $('.hero-video');
  const saveData = navigator.connection && navigator.connection.saveData;
  if (hv && !saveData && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hv.src = matchMedia('(max-width: 700px)').matches ? hv.dataset.v : hv.dataset.h;
    hv.addEventListener('playing', () => { clearInterval(timer); hv.classList.add('is-on'); }, { once: true });
    hv.play().catch(() => {});
  }

  // Videos de Instagram en las tarjetas de straps y hammock: se reproducen solo cuando se ven
  const dvs = document.querySelectorAll('.disc-video');
  if (dvs.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add('is-on')).catch(() => {}); } else v.pause();
    }), { threshold: 0.35 });
    dvs.forEach((v) => io.observe(v));
  }

  // ---------- Lightbox ----------
  const lb = $('#lightbox'), lbImg = $('img', lb);
  let list = [], idx = 0;
  let dls = null; const lbDl = $('.lb-dl', lb);
  const paintDl = () => { const u = dls && dls[idx]; lbDl.hidden = !u; if (u) lbDl.href = u; };
  function openLb(items, i, dl) { list = items; idx = i; dls = dl || null; paintDl(); lbImg.src = list[idx]; lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
  const step = (d) => { idx = (idx + d + list.length) % list.length; lbImg.src = list[idx]; paintDl(); };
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


  // ---------- Mis alumnos ----------
  const stuData = [["estudio", "estudio-3337"], ["estudio", "estudio-3341"], ["estudio", "estudio-3343"], ["estudio", "estudio-3348"], ["estudio", "estudio-3356"], ["estudio", "estudio-3360"], ["estudio", "estudio-3361"], ["estudio", "estudio-3370"], ["estudio", "estudio-3377"], ["estudio", "estudio-3392"], ["estudio", "estudio-3398"], ["estudio", "estudio-3401"], ["estudio", "estudio-3402"], ["estudio", "estudio-3406"], ["estudio", "estudio-3408"], ["estudio", "estudio-3411"], ["estudio", "estudio-3430"], ["estudio", "estudio-3432"], ["estudio", "estudio-3435"], ["estudio", "estudio-3442"], ["trape", "c10-1gRP1j3qq7IfD2xSVFz0-ecC2CwQvulvo"], ["trape", "c10-1N4_k0rXS5ra9HEqsLOcQYXtDeDEdNRNB"], ["trape", "c10-1_pX1Pvv5piq9O-HF0xvSxgmmzzv3CNf1"], ["trape", "c10-1CJn2RvGrid0tD__jDnsJOEjGYEkwWdQp"], ["trape", "c10-1gKHlLsF59BPfgh31ZKqppNDCVRzDGDF9"], ["trape", "c10-1EqBdf5C8k4k6Dtx29uK4dGLXzvGelypQ"], ["trape", "c10-105mt4dvJ7-QWS6b1Yynj_z1D8bObxSkK"], ["trape", "c10-1GpRS_qKZzULhenh5PfG_jbUPOgCY5qKu"], ["trape", "c10-1fcuZ0pFkROp4XHy8y31JKSfB8XgkwAX1"], ["trape", "c10-122cz3lk6Npi-Hvy04U1dur9J7BMRV0bx"], ["trape", "c10-1grwqlRSUvq31Uuj-4KuguB7Ylq-WW9HU"], ["trape", "c10-1ElCV1xW5v-SYI7QJ2eLybMDsBFKLedJx"], ["trape", "c10-1PczeUplSuHclSuK2SSNyf-fHVQ5_f1nU"], ["trape", "c10-1dGYbjfOX5TMpLD8HlAJ9xGIfU5vPbJU0"], ["trape", "c10-1xHJB01ijT911sLYB8vjPVQ1MxwbpM7wB"], ["trape", "c10-17RJHmXvHWhseEIGesGXlj1yOQpLMs85B"], ["trape", "c10-1WD3dMdIIzVN-YRwGtiYpSmiYdxM3TpoL"], ["trape", "c10-1TYBxbqX9hZ5pPIaj8lZ9IBrP38yRV5zY"], ["trape", "c10-1TQb4BNChDuM_HuZUWuMT9H1d-kLXdyVW"], ["trape", "c10-1v8v5kaZu92s8v3B-D2z4gf8FSoY_O34R"], ["trape", "c10-113mW_wgBGcmuCYabucLAtWWa6Y2ESmeU"], ["trape", "c10-14NIfxGXGj-fJJ8ALocm-Eu-oi6xW04fe"], ["trape", "c10-1lUChHctOCcT2R1fRKJA8Dt8bJqL-UZIg"], ["trape", "c10-1jQ48NjSj--jHzU6R2TOSk-2GIXo1N01s"], ["trape", "c10-1vQPXeHvxdbN41-iCDQAilwoRQqnVkoSX"], ["trape", "c10-1vDVMzeCa7Fny3Ghy5tTerqfLNxuxM_FU"], ["trape", "c10-1VZ5lwSOZVyztJDnbe_-t_glqgsOMhTSq"], ["trape", "c10-1inkg8XF4oJEWZmF70eEmHmmrBDcndZ4j"], ["trape", "c10-1s8wcHjSCm69iU8YhLMpjv5wpq6s-jH6L"], ["trape", "c10-1f7cK3LlSMKk2x_Q2ehlHWYCHLmFWFlNa"], ["trape", "c10-10i5JIVwNXLKELjJipEKRR_boabbCgVJ-"], ["trape", "c10-1M9OdO6uAAY0wir3sj50qRMDWHtfmllOO"], ["trape", "c10-1t_4WkJwgE-N9iPzMuftE10ynM133_Ko2"], ["trape", "c10-19q85QytYX29Iu-o3htCiGIE_YITaajWM"], ["trape", "c10-1CAIYQjnGbBmt-fVo3WSel2H8rF_3zY8v"], ["trape", "c10-1OVClasmOAXkxuHsr47AVZGxQCEeghsvj"], ["trape", "c10-1vrdurVrU1Et1NoCZA1ui9bCW1H2FZMPq"], ["trape", "c10-1HvzN91PurfIz6jXfoRcUJYoLeq3TENUo"], ["trape", "c10-1VO9yIvH1sKwbbV375nrOPJ99j7x-C-OP"], ["trape", "c10-1Tgf79yYTthVZnsruLf3KzlcViOcIX84U"], ["trape", "c10-1TLZxpdfA0V044hOkMzlcCTah8xXr8EO3"], ["trape", "c10-1NFQbSepAqL5QZLW7OQor1RY0LfOe25M1"], ["trape", "c10-13r3zC5_lmhQodsQUf2Z1pfr16l4w73t0"], ["trape", "c10-12NlA3fDoK_6clIM2p7HbqaZA7kdnleIt"], ["trape", "c10-13HgKskHTAJ41Yxji03zMAVHbxSm1cbW5"], ["trape", "c10-16X0K1gGBsXpchJ80YEsP352K4MdHXPHw"], ["trape", "c10-1iufIdzYuTb8td3HGpfjuhw_SaMzlKwEu"], ["trape", "c10-1RwIyzfM5mXoEz8o7FQiY9DvAFJv_RbYC"], ["trape", "c10-1Ounr2DHhnJj5NxTSLPEwdPki7jpos7wb"], ["trape", "c10-1tq5NKo1koH-RI_raf66I9M5OG-BQZHhi"], ["trape", "c10-1Cwvcj45NfikDNknAUmlwZsboMicbUYCO"], ["trape", "c10-1chCVHV1AqT8G60CUc6Qwz8nPR3yoYq8l"], ["trape", "c10-1wuTpCQjb_ldO1jJHSZ0GFDodKFSNuzj2"], ["trape", "c10-1oTBCoXi3slA_6ml2GhxTHTzGXwvbTXOA"], ["trape", "c10-1OxNgsgja2qLvUjDAuSHNhIMzJSZdJghe"], ["trape", "c10-1wQiG0UcOTRQOeNLGQXHE8EbJC-ubSKBF"], ["trape", "c10-1M7fSy7__-8OF1QO4wLK2HBJWLfTpMrMp"], ["trape", "c10-1Mnb4vw07AEv14p2atb_3jSj_zNPd88Rc"], ["trape", "c10-1_fSv-xdZHQA1-il2anizk-6R3ekuqjmy"], ["trape", "c10-1uGA5uyAntXqKYoFQyHi5_swcCNXg99Vb"], ["trape", "c10-15m7tnm_yyh9nofeU6RKBCHqAEi3CIlKW"], ["trape", "c10-1FWlz7lIBVLM6xhacisrI3pC-VtUTaO3K"], ["trape", "c10-1RK6V4T-C-wqEWOaasDfpKvgBkF6uDwIl"], ["gato", "2021-gato-1u5l31ES0B7Gb3GPZHY07K1X8XVvV0s7F"], ["gato", "2021-gato-1qVlw1hURBe56KwvXvW7bHlUQiVuZ4815"], ["gato", "2021-gato-1y501CB8ZtLfsRH6k0YG1Gx56RG3mIPS4"], ["gato", "2021-gato-1mzztsZdtpMmB_z0obfV9WPtGd9pSTL0A"], ["gato", "2021-gato-1w_H70Y6XUl2uIoI90ZcspZvoY3EJS_sS"], ["gato", "2021-gato-10yCs6JYgZ_cNoWuFIIhRLS6at7AY0lzg"], ["gato", "2021-gato-14ifchk0eJc-2ApV_n_37QRQmm5lYGhl8"], ["gato", "2021-gato-1vuo_TMTBxlfeo4dkVH4wnZ16vhfUTD3L"], ["gato", "2021-gato-1_zlwtTxc2C9SHqaqyiASK9Ac5BPkJ6Tj"], ["gato", "2021-gato-1p8G9aaPVg3yaRnYk6j0kyD8RnoqfRgI0"], ["gato", "2021-gato-1m4-3htxMzWpkL84eyLjK73e5ocvY0EU_"], ["gato", "2021-gato-13XARBiwyrqS5gbmjbvXdrDyCZ37lCrfF"], ["gato", "2021-gato-1sWWko3utJJEBU1hiBMMrx9RThjCOECLA"], ["gato", "2021-gato-1YfGPjIgHBKHIjfMvuvk2T8MyrFKyPBGI"], ["gato", "2021-gato-1ALPFm_7KWemF-65HyH4DBwzk9rucW6iu"], ["gato", "2021-gato-1drxu2TqA6U8guVa8R_ft4B_Hzh7jZ4Md"], ["gato", "2021-gato-11M0VHkYyk-JU2YJ3FssNgPF1ZRac8BsE"], ["gato", "2021-gato-1cM-ZYUJGWs050bfSiLTG-pBgrAQSwAAN"], ["gato", "2021-gato-1uwr4_j_YkB7tPJjlK0OnktMC-Qxuez_j"], ["gato", "2021-gato-1yd1ULoWtXLJhufaDFXygrsMLVR1eGikg"], ["gato", "2021-gato-1XpLJOkJFaH0At317aqYzz4KN-8QwCx5D"], ["gato", "2021-gato-1DNU-inkexgOVzVxJppcJOFM4nONANZ0a"], ["gato", "2021-gato-1X5VPg44nG96w2gy9_rrsmZe5BOVVAT8j"], ["gato", "2021-gato-118C11X7V-tvS1C3g3Ivdx3yRTdG-qq9-"], ["gato", "2021-gato-12v5jg0PDe7NHPx95YoZASWLouvyrRrB4"], ["gato", "2021-gato-1vlr9r5pYkMgMvGXQcwP6_dttH7DXqfyS"], ["gato", "2021-gato-1wZBLbubrs2OEsZYKa0KFCKkGV7qLJbmA"], ["gato", "2021-gato-1m7PAggGwmUY4k3DU7IcAj6HdDtkRYvxA"], ["gato", "2021-gato-1GryqV6CoJS9nYQNWCACdVpF9DSbDRbnP"], ["gato", "2021-gato-1KWY9GqQ2GRSLJJFFGnR-WLZI_w94-0KM"], ["gato", "2021-gato-1W_KjiKH5n5C49KHDJIdd_fcveeuYsLbY"], ["gato", "2021-gato-1AyGZxKlWrKbs7p8C3SzKgM7r0Auz9WeN"], ["gato", "2021-gato-17vVi-cjAh8yzMDm4cTOSsMWvzO1S22l_"], ["payasas", "2021-payasas-1Zg4ZAtmAwPBw3unCFWcVbDAkLUG9-G3u"], ["payasas", "2021-payasas-1dN0wJTd4eOTo5iUJWbn2EuLfhtqh0yPg"], ["payasas", "2021-payasas-1HV__9OvDWQFmhHxJZO8bE4IIq1urWlmL"], ["payasas", "2021-payasas-1-Bv0Wr1ggzM1HNBbWJjC7-tWPTXlHvZB"], ["payasas", "2021-payasas-1C77YnnKVMZYN2BQeesC2smSbgN1Y_MIA"], ["payasas", "2021-payasas-1HT7SQghgZgsud7YJeFAdqqXxh-DIiWoE"], ["payasas", "2021-payasas-11fQw0ytEfS_FDSUGLB92-Lp1TcFqOiaL"], ["payasas", "2021-payasas-1f8VPu-AW68bS90SllD-r4PjS53tEsvay"], ["payasas", "2021-payasas-1JXJvcYl-gYiudWeKBcA-kXAc3Z2dlpwa"], ["payasas", "2021-payasas-1UVYEzgz81aJNO06hiV7orzQFQUbkOJkh"], ["payasas", "2021-payasas-1rKThJseSZbuNE16AoutengbXNFlXcfoB"], ["payasas", "2021-payasas-1liCa2RsWG04GArcHgHN48F1rVVBfw7zM"], ["payasas", "2021-payasas-1LZ-RJugu1vYPlK3zve01fgy2SCEDMh-i"], ["payasas", "2021-payasas-1t5jTySB55cUlBgcHE4-sOsfqPid0B3pI"], ["payasas", "2021-payasas-1ilQHEGPUvCuCcDD8CiMLNKHc0u6S-ieW"], ["payasas", "2021-payasas-1w2GJ0GK8undU7cp27zyWNS9ZytlYZz-_"], ["payasas", "2021-payasas-1HBcdZqPll8ft5caBj3YMxguSa8cPw4re"], ["payasas", "2021-payasas-1ZVsDOqOHpBTOGbquT8qCQR7qWj70A5f8"], ["payasas", "2021-payasas-1Ky_wOMYjwyNLYdlAFiQi2H02Ii1dhegN"], ["payasas", "2021-payasas-1e9T3XG4IvcxMTr7kf6h_qCk7OjpH-ZS5"], ["payasas", "2021-payasas-1sUCzhtryk1COh-_g8_Efl-xP6wTOFFXM"], ["payasas", "2021-payasas-1WO9XYyXdVBXHpmbOhwX8wpOsZJ4TNOSc"], ["payasas", "2021-payasas-1wavvWBofzq3jOZfdQQywyz9LyQgQO6uq"], ["payasas", "2021-payasas-1LxN7y6UBgAzqWUJvOkfGZqdZghcK33zW"], ["payasas", "2021-payasas-1Kxu7LvrinIAmCVLolm8OqU3Vn-yuSs2e"], ["payasas", "2021-payasas-1EaJYsLzz1AHob9hBS5DJOFvfwbGxfvii"], ["payasas", "2021-payasas-1Bwgeo9rAD8i7VtzzPGhGvON0203Xq7gO"], ["payasas", "2021-payasas-1lz3pYdDa26RUcEjHtj-14jdeKEjlkPGd"], ["payasas", "2021-payasas-1zjGcnwTzBOiOueN2T7UZ7lQLo1qri9k8"]];
  const stuWrap = $('#stu-masonry');
  if (stuWrap) {
    const btns = [];
    stuData.forEach(([cat, key], i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.cat = cat;
      b.innerHTML = `<img src="img/alumnos/${key}-sm.jpg" alt="" loading="lazy">`;
      b.addEventListener('click', () => { const vis = btns.filter((x) => !x.hidden); const k = (x) => stuData[btns.indexOf(x)][1]; openLb(vis.map((x) => `img/alumnos/${k(x)}.jpg`), vis.indexOf(b), vis.map((x) => k(x).startsWith('estudio-') ? `img/alumnos/${k(x)}.jpg` : `https://drive.usercontent.google.com/download?id=${k(x).replace(/^(c10|2021-gato|2021-payasas)-/, '')}&export=download`)); });
      stuWrap.append(b); btns.push(b);
    });
    $$('#stu-filters button').forEach((f) => f.addEventListener('click', () => {
      $$('#stu-filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === f)));
      btns.forEach((b) => { b.hidden = f.dataset.stu !== 'all' && b.dataset.cat !== f.dataset.stu; }); stuWrap.scrollLeft = 0;
    }));
  }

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
