/* ============================================================
   CONFIG — cambiá esto antes de publicar
   ============================================================ */
// Mail donde llegan los pedidos (via FormSubmit.co, sin backend).
// La primera vez que llegue un pedido, FormSubmit manda un mail de
// activación a esta dirección: hay que confirmarlo una sola vez.
const ORDER_EMAIL = "TU_MAIL@ejemplo.com";

// WhatsApp donde llegan los pedidos: código de país + área + número, sin "+", espacios ni el 15.
// Ej Argentina: 549 + 387 + 1234567 → "5493871234567"
const WHATSAPP_NUMBER = "5490000000000";

// Reglas del pedido — ajustalas a cómo trabajás
const RULES = {
  leadDays: 2,                 // días de anticipación mínimos
  bakeDays: [2, 3, 4, 5, 6],   // días que entregás: 0=dom 1=lun 2=mar 3=mié 4=jue 5=vie 6=sáb
  minOrder: 6000,              // compra mínima (sin contar envío)
  zones: [                     // zonas de envío y costo
    { id: "centro", es: "Centro", en: "Downtown", cost: 1500 },
    { id: "norte", es: "Zona Norte", en: "North side", cost: 2500 },
    { id: "sur", es: "Zona Sur", en: "South side", cost: 2500 },
    { id: "afuera", es: "Otra zona (a coordinar)", en: "Other area (we'll quote)", cost: null },
  ],
  pickup: { es: "Retiro a coordinar por WhatsApp", en: "Pickup point arranged on WhatsApp" },
  payment: { es: "Transferencia o Mercado Pago, al confirmar el pedido", en: "Bank transfer or Mercado Pago, once the order is confirmed" },
};

// Productos: editá nombres, descripciones y precios acá (en los dos idiomas).
const PRODUCTS = [
  // ---- BROWNIES ----
  { id: "brownie-clasico", cat: "brownie", emoji: "🟫", price: 2500, glow: "#ff3cac",
    es: { name: "Brownie Clásico", desc: "Húmedo, chocolatoso, con costrita crocante arriba.", unit: "unidad", tag: "best seller" },
    en: { name: "Classic Brownie", desc: "Fudgy, super chocolatey, with a crackly top.", unit: "each", tag: "best seller" } },
  { id: "brownie-galaxia", cat: "brownie", emoji: "🌌", price: 3000, glow: "#9b5cff",
    es: { name: "Brownie Galaxia", desc: "Con dulce de leche y nueces. Viaje de ida.", unit: "unidad" },
    en: { name: "Galaxy Brownie", desc: "Dulce de leche and walnuts. One-way trip.", unit: "each" } },
  { id: "brownie-triple", cat: "brownie", emoji: "🍫", price: 3200, glow: "#c26a2e",
    es: { name: "Triple Choco Supernova", desc: "Chocolate negro, con leche y blanco. Explosión total.", unit: "unidad", tag: "intenso" },
    en: { name: "Triple Choc Supernova", desc: "Dark, milk and white chocolate. Total explosion.", unit: "each", tag: "intense" } },
  { id: "brownie-oreo", cat: "brownie", emoji: "🌑", price: 3000, glow: "#e9e3ff",
    es: { name: "Brownie Eclipse", desc: "Relleno de galletitas de chocolate y crema. Lado oscuro de la luna.", unit: "unidad" },
    en: { name: "Eclipse Brownie", desc: "Loaded with chocolate cream cookies. Dark side of the moon.", unit: "each" } },
  { id: "brownie-cheesecake", cat: "brownie", emoji: "🪐", price: 3300, glow: "#ff4d6d",
    es: { name: "Brownie Saturno", desc: "Mitad brownie, mitad cheesecake de frutos rojos, todo anillos.", unit: "unidad", tag: "nuevo" },
    en: { name: "Saturn Brownie", desc: "Half brownie, half berry cheesecake, all rings.", unit: "each", tag: "new" } },
  { id: "blondie-pistacho", cat: "brownie", emoji: "🌕", price: 3400, glow: "#c6ff3d",
    es: { name: "Blondie Luna Llena", desc: "Blondie de chocolate blanco con pistachos tostados.", unit: "unidad" },
    en: { name: "Full Moon Blondie", desc: "White chocolate blondie with toasted pistachios.", unit: "each" } },

  // ---- COOKIES ----
  { id: "cookie-choco", cat: "cookie", emoji: "🍪", price: 1800, glow: "#e0a96d",
    es: { name: "Cookie Chocochip", desc: "Bordes crocantes, centro blandito, chips por todos lados.", unit: "unidad", tag: "clásica" },
    en: { name: "Choc Chip Cookie", desc: "Crispy edges, gooey center, chips everywhere.", unit: "each", tag: "classic" } },
  { id: "cookie-red", cat: "cookie", emoji: "❤️", price: 2000, glow: "#ff3c5a",
    es: { name: "Cookie Red Velvet", desc: "Con chips de chocolate blanco. Amor a primera mordida.", unit: "unidad" },
    en: { name: "Red Velvet Cookie", desc: "With white chocolate chips. Love at first bite.", unit: "each" } },
  { id: "cookie-nutella", cat: "cookie", emoji: "🌋", price: 2400, glow: "#ff7a18",
    es: { name: "Cookie Volcán", desc: "Rellena de crema de avellanas que explota al morder.", unit: "unidad", tag: "rellena" },
    en: { name: "Volcano Cookie", desc: "Stuffed with hazelnut spread that erupts at first bite.", unit: "each", tag: "stuffed" } },
  { id: "cookie-double", cat: "cookie", emoji: "🕳️", price: 2100, glow: "#7a3cff",
    es: { name: "Cookie Agujero Negro", desc: "Doble chocolate con cacao amargo. Nada escapa.", unit: "unidad" },
    en: { name: "Black Hole Cookie", desc: "Double chocolate with dark cocoa. Nothing escapes.", unit: "each" } },
  { id: "cookie-macadamia", cat: "cookie", emoji: "⭐", price: 2300, glow: "#ffd23f",
    es: { name: "Cookie Estrella Blanca", desc: "Chocolate blanco y macadamias. Brilla sola.", unit: "unidad" },
    en: { name: "White Star Cookie", desc: "White chocolate and macadamia. Shines on its own.", unit: "each" } },
  { id: "cookie-dulce", cat: "cookie", emoji: "☄️", price: 2200, glow: "#2be4ff",
    es: { name: "Cookie Cometa", desc: "Con dulce de leche y flor de sal. Pasa una vez y no te olvidás.", unit: "unidad" },
    en: { name: "Comet Cookie", desc: "Dulce de leche and sea salt. Passes once, you never forget.", unit: "each" } },

  // ---- GUMMIES ----
  { id: "gummy-ositos", cat: "gummy", emoji: "🐻", price: 4500, glow: "#ff5fa2",
    es: { name: "Ositos Astronautas", desc: "Gomitas de frutas surtidas con forma de osito. Bolsita x 20.", unit: "bolsita", tag: "nuevo" },
    en: { name: "Astro Bears", desc: "Assorted fruit gummy bears. Bag of 20.", unit: "bag", tag: "new" } },
  { id: "gummy-acidas", cat: "gummy", emoji: "⚡", price: 4800, glow: "#c6ff3d",
    es: { name: "Gomitas Ácidas Plasma", desc: "Cubiertas de azúcar ácida. Te electrocutan la lengua.", unit: "bolsita" },
    en: { name: "Plasma Sour Gummies", desc: "Coated in sour sugar. They zap your tongue.", unit: "bag" } },
  { id: "gummy-planetas", cat: "gummy", emoji: "🪐", price: 5200, glow: "#9b5cff",
    es: { name: "Planetas Rellenos", desc: "Gomitas planeta con centro líquido de frutos rojos.", unit: "bolsita", tag: "rellenas" },
    en: { name: "Filled Planets", desc: "Planet gummies with a liquid berry center.", unit: "bag", tag: "filled" } },
  { id: "gummy-gusanos", cat: "gummy", emoji: "🪱", price: 4500, glow: "#2be4ff",
    es: { name: "Gusanos Intergalácticos", desc: "Gusanitos bicolores de frutas. Vienen de otra galaxia.", unit: "bolsita" },
    en: { name: "Intergalactic Worms", desc: "Two-tone fruity worms. From another galaxy.", unit: "bag" } },
  { id: "gummy-mango", cat: "gummy", emoji: "🥭", price: 4900, glow: "#ffb347",
    es: { name: "Soles de Mango", desc: "Gomitas de mango con un toque de chile y limón.", unit: "bolsita" },
    en: { name: "Mango Suns", desc: "Mango gummies with a touch of chili and lime.", unit: "bag" } },

  // ---- BOXES ----
  { id: "box-mix", cat: "box", emoji: "🛸", price: 11000, glow: "#2be4ff", slots: 6,
    es: { name: "Box Despegue", desc: "6 piezas a elección: brownies, cookies y/o gummies. Armala vos.", unit: "caja", tag: "armala" },
    en: { name: "Liftoff Box", desc: "6 pieces of your choice: brownies, cookies and/or gummies. Build it.", unit: "box", tag: "build it" } },
  { id: "box-meteoritos", cat: "box", emoji: "🌠", price: 8500, glow: "#ffb347",
    es: { name: "Lluvia de Meteoritos", desc: "20 mini cookies bites surtidas en frasco.", unit: "frasco" },
    en: { name: "Meteor Shower", desc: "20 assorted mini cookie bites in a jar.", unit: "jar" } },
  { id: "box-constelacion", cat: "box", emoji: "✨", price: 19000, glow: "#ff3cac", slots: 12,
    es: { name: "Box Constelación", desc: "12 piezas para la juntada. Mezclá brownies, cookies y gummies como quieras.", unit: "caja", tag: "party" },
    en: { name: "Constellation Box", desc: "12 pieces for the party. Mix brownies, cookies and gummies however you like.", unit: "box", tag: "party" } },
  { id: "box-regalo", cat: "box", emoji: "🎁", price: 14000, glow: "#c6ff3d", slots: 6,
    es: { name: "Box Regalo Cósmico", desc: "6 piezas a elección (brownies, cookies o gummies) + tarjeta con dedicatoria.", unit: "caja" },
    en: { name: "Cosmic Gift Box", desc: "6 pieces of your choice (brownies, cookies or gummies) + a card with your message.", unit: "box" } },
];
const CATS = ["all", "brownie", "cookie", "gummy", "box"];
let activeCat = "all";

/* ============================================================
   TEXTOS ES / EN
   ============================================================ */
const I18N = {
  es: {
    metaTitle: "The Gringo Bakery — brownies, cookies & gummies de otra galaxia",
    navMenu: "Menú", navOrder: "Pedir ✦",
    kicker: "✦ horneado en la tierra · probado en el espacio ✦",
    logoAlt: "The Gringo Bakery — astronauta montando un croissant cohete",
    lead: "Brownies, cookies y gummies para gente que vino a <em>pasarla bien</em>.<br />Abrochate el cinturón, que despegamos.",
    ctaOrder: "Armá tu pedido 🚀", ctaMenu: "Ver el menú",
    marquee: "<span>BROWNIES ✦ COOKIES ✦ GUMMIES ✦ GOOD VIBES ✦ ÓRBITA DULCE ✦ SIN ESCALAS ✦ </span>".repeat(2),
    menuTitle: "El menú <span>intergaláctico</span>",
    menuSub: "Todo casero, hecho por encargo. Elegí, sumá y mandanos el pedido.",
    orderTitle: "Armá tu <span>pedido</span>",
    orderSub: "Completá tus datos y te escribimos para confirmar. No se cobra nada acá.",
    fName: "Nombre", fPhone: "WhatsApp / Teléfono", fDate: "¿Para cuándo?", fDelivery: "Entrega",
    pickup: "Retiro 🛸", shipping: "Envío 🚀", fAddress: "Dirección de envío", fNotes: "Notas",
    phName: "Astronauta hambriento", phEmail: "vos@mail.com", phAddress: "Calle, número, barrio",
    phNotes: "Alergias, dedicatoria, si querés que lleguen calentitas...",
    cat_all: "Todo ✦", cat_brownie: "Brownies", cat_cookie: "Cookies", cat_gummy: "Gummies", cat_box: "Boxes",
    boxTitle: "Armá tu {name}", boxHint: "Elegí {n} piezas. Las gummies van en mini bolsita y cuentan como 1.",
    boxLeft: "Te faltan {n}", boxFull: "¡Box completa! 🚀", boxRandom: "Sorpresa 🎲", boxClear: "Vaciar",
    boxConfirm: "Agregar box al pedido ✦", boxClose: "Cerrar", boxRemove: "Quitar box", boxSlot: "Sacar",
    cartTitle: "Tu cohete", total: "Total estimado", submit: "Enviar por mail ✉️", waSubmit: "Pedir por WhatsApp",
    navInfo: "Cómo funciona", howTitle: "¿Cómo <span>funciona</span>?",
    step1t: "Elegí", step1: "Sumá productos o armá tu box a gusto.",
    step2t: "Mandá el pedido", step2: "Por WhatsApp o por mail, con un solo botón.",
    step3t: "Confirmamos", step3: "Te respondemos, confirmamos fecha y pagás.",
    step4t: "A disfrutar", step4: "Lo retirás o te lo llevamos. Despegue garantizado.",
    rLead: "Pedí con {n} días de anticipación", rDays: "Entregamos {days}", rMin: "Compra mínima {min}",
    rShip: "Envíos desde {cost}", rPay: "{pay}",
    fZone: "Zona de envío", shipCost: "Envío ({zone})", shipTbd: "a coordinar",
    dateHint: "Desde el {date} · {days}", errDate: "Ese día no entregamos. Elegí: {days} 📅",
    errMin: "La compra mínima es {min} (sin envío). Te faltan {left} 🍪",
    minLeft: "Te faltan {left} para el mínimo de {min}", minOk: "¡Llegaste al mínimo! ✦",
    waOpened: "Te abrimos WhatsApp con el pedido listo. ¡Solo tocá enviar! 💬",
    waHello: "¡Hola Gringo Bakery! 🚀 Quiero hacer este pedido:",
    waFloat: "¡Hola Gringo Bakery! Quiero hacer una consulta 🍪",
    lDate: "Para", lPickup: "Retiro", lShip: "Envío a", lName: "Nombre", lNotes: "Notas", lSubtotal: "Subtotal",
    and: " y ",
    footer: "The Gringo Bakery ✦ hecho con amor (y mucha manteca) en el planeta Tierra",
    add: "Sumar al pedido +", added: "¡Sumado! ✦", empty: "Todavía está vacío… sumá algo rico 👀",
    remove: "Quitar", plus: "Sumar",
    errEmpty: "El cohete está vacío: sumá al menos un producto 🍪",
    errFields: "Faltan algunos datos para despegar ✦",
    sending: "Despegando…",
    ok: "¡Pedido enviado! 🚀 Te escribimos pronto para confirmar.",
    fail: "No pudimos enviarlo automáticamente.", failLink: "Mandalo por mail acá",
  },
  en: {
    metaTitle: "The Gringo Bakery — out-of-this-world brownies, cookies & gummies",
    navMenu: "Menu", navOrder: "Order ✦",
    kicker: "✦ baked on earth · tested in space ✦",
    logoAlt: "The Gringo Bakery — astronaut riding a rocket croissant",
    lead: "Brownies, cookies and gummies for people who came to <em>have a good time</em>.<br />Buckle up, we're taking off.",
    ctaOrder: "Build your order 🚀", ctaMenu: "See the menu",
    marquee: "<span>BROWNIES ✦ COOKIES ✦ GUMMIES ✦ GOOD VIBES ✦ SWEET ORBIT ✦ NO LAYOVERS ✦ </span>".repeat(2),
    menuTitle: "The <span>intergalactic</span> menu",
    menuSub: "All homemade, baked to order. Pick, add and send us your order.",
    orderTitle: "Build your <span>order</span>",
    orderSub: "Fill in your details and we'll message you to confirm. No payment here.",
    fName: "Name", fPhone: "WhatsApp / Phone", fDate: "When do you need it?", fDelivery: "Delivery",
    pickup: "Pickup 🛸", shipping: "Delivery 🚀", fAddress: "Delivery address", fNotes: "Notes",
    phName: "Hungry astronaut", phEmail: "you@mail.com", phAddress: "Street, number, neighborhood",
    phNotes: "Allergies, a message, if you want them warm...",
    cat_all: "All ✦", cat_brownie: "Brownies", cat_cookie: "Cookies", cat_gummy: "Gummies", cat_box: "Boxes",
    boxTitle: "Build your {name}", boxHint: "Pick {n} pieces. Gummies come in a mini bag and count as 1.",
    boxLeft: "{n} to go", boxFull: "Box complete! 🚀", boxRandom: "Surprise me 🎲", boxClear: "Empty",
    boxConfirm: "Add box to order ✦", boxClose: "Close", boxRemove: "Remove box", boxSlot: "Remove",
    cartTitle: "Your rocket", total: "Estimated total", submit: "Send by email ✉️", waSubmit: "Order on WhatsApp",
    navInfo: "How it works", howTitle: "How it <span>works</span>",
    step1t: "Pick", step1: "Add treats or build your own box.",
    step2t: "Send your order", step2: "Via WhatsApp or email, with one tap.",
    step3t: "We confirm", step3: "We reply, lock in the date and you pay.",
    step4t: "Enjoy", step4: "Pick it up or we deliver. Liftoff guaranteed.",
    rLead: "Order {n} days ahead", rDays: "We deliver {days}", rMin: "Minimum order {min}",
    rShip: "Delivery from {cost}", rPay: "{pay}",
    fZone: "Delivery area", shipCost: "Delivery ({zone})", shipTbd: "to be quoted",
    dateHint: "From {date} · {days}", errDate: "We don't deliver that day. Pick: {days} 📅",
    errMin: "Minimum order is {min} (before delivery). {left} to go 🍪",
    minLeft: "{left} to reach the {min} minimum", minOk: "Minimum reached! ✦",
    waOpened: "We opened WhatsApp with your order ready. Just hit send! 💬",
    waHello: "Hi Gringo Bakery! 🚀 I'd like to order:",
    waFloat: "Hi Gringo Bakery! I have a question 🍪",
    lDate: "For", lPickup: "Pickup", lShip: "Deliver to", lName: "Name", lNotes: "Notes", lSubtotal: "Subtotal",
    and: " and ",
    footer: "The Gringo Bakery ✦ made with love (and lots of butter) on planet Earth",
    add: "Add to order +", added: "Added! ✦", empty: "Still empty… add something tasty 👀",
    remove: "Remove", plus: "Add",
    errEmpty: "Your rocket is empty: add at least one item 🍪",
    errFields: "A few details are missing before liftoff ✦",
    sending: "Taking off…",
    ok: "Order sent! 🚀 We'll message you soon to confirm.",
    fail: "We couldn't send it automatically.", failLink: "Email it to us here",
  },
};

let lang = localStorage.getItem("gb-lang") || (navigator.language || "es").slice(0, 2);
if (!I18N[lang]) lang = "es";
const t = (k, v = {}) => I18N[lang][k].replace(/\{(\w+)\}/g, (_, x) => v[x]);
const pt = (p) => p[lang];
const fmt = (n) => "$" + n.toLocaleString("es-AR");

/* ============================================================
   GALAXIA — canvas con espiral giratoria, estrellas y fugaces
   ============================================================ */
(() => {
  const canvas = document.getElementById("galaxy");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, stars = [], arms = [], shooters = [];
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const palette = [[255, 60, 172], [43, 228, 255], [198, 255, 61], [255, 179, 71], [180, 120, 255], [255, 255, 255]];

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  function build() {
    const area = w * h;
    stars = Array.from({ length: Math.round(area / 2500) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2, tw: Math.random() * Math.PI * 2, z: Math.random() * 0.8 + 0.2,
    }));
    // espiral de 4 brazos
    const N = Math.min(3200, Math.round(area / 350));
    const R = Math.max(w, h) * 0.55;
    arms = Array.from({ length: N }, (_, i) => {
      const arm = i % 4;
      const d = Math.pow(Math.random(), 0.6);
      const spread = (Math.random() - 0.5) * 0.9 * (1 - d * 0.5);
      return {
        d: d * R,
        a: arm * (Math.PI / 2) + d * 5.5 + spread,
        r: Math.random() * 1.6 + 0.3,
        c: palette[(arm + (Math.random() < 0.3 ? 2 : 0)) % palette.length],
        o: Math.random() * 0.7 + 0.3,
      };
    });
  }

  function spawnShooter() {
    const fromLeft = Math.random() < 0.5;
    shooters.push({
      x: fromLeft ? -50 : Math.random() * w, y: Math.random() * h * 0.5,
      vx: 9 + Math.random() * 6, vy: 3 + Math.random() * 4, life: 1,
      c: palette[Math.floor(Math.random() * 5)],
    });
  }

  let tick = 0;
  function frame() {
    tick += 1;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    // fondo con estela (deja rastros psicodélicos)
    ctx.fillStyle = "rgba(5, 1, 15, 0.28)";
    ctx.fillRect(0, 0, w, h);

    // estrellas de fondo
    for (const s of stars) {
      const a = 0.4 + 0.6 * Math.abs(Math.sin(s.tw + tick * 0.03 * s.z));
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.beginPath();
      ctx.arc(s.x + mouse.x * s.z * 20, s.y + mouse.y * s.z * 20, s.r, 0, 6.283);
      ctx.fill();
    }

    // galaxia espiral (rotación diferencial: el centro gira más rápido)
    const cx = w * 0.5 + mouse.x * 40, cy = h * 0.5 + mouse.y * 40;
    const hueShift = Math.sin(tick * 0.004);
    ctx.globalCompositeOperation = "lighter";
    // núcleo
    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.22);
    core.addColorStop(0, "rgba(255,240,255,.55)");
    core.addColorStop(0.3, `rgba(${200 + 55 * hueShift | 0},80,200,.25)`);
    core.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, w, h);

    for (const p of arms) {
      const speed = 0.0009 + 0.006 * (1 - p.d / (Math.max(w, h) * 0.55));
      p.a += speed;
      const x = cx + Math.cos(p.a) * p.d;
      const y = cy + Math.sin(p.a) * p.d * 0.62; // achatada = perspectiva
      const [r, g, b] = p.c;
      ctx.fillStyle = `rgba(${r},${g},${b},${p.o})`;
      ctx.fillRect(x, y, p.r, p.r);
    }

    // estrellas fugaces
    if (Math.random() < 0.012) spawnShooter();
    shooters = shooters.filter((s) => s.life > 0);
    for (const s of shooters) {
      const [r, g, b] = s.c;
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
      grad.addColorStop(0, `rgba(${r},${g},${b},${s.life})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.strokeStyle = grad; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12); ctx.stroke();
      s.x += s.vx; s.y += s.vy; s.life -= 0.012;
    }
    ctx.globalCompositeOperation = "source-over";

    if (!reduce) requestAnimationFrame(frame);
  }

  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => {
    mouse.tx = e.clientX / w - 0.5;
    mouse.ty = e.clientY / h - 0.5;
  });
  resize();
  ctx.fillStyle = "#05010f"; ctx.fillRect(0, 0, w, h);
  frame();
})();

/* ============================================================
   MENÚ + PEDIDO
   ============================================================ */
const cart = Object.fromEntries(PRODUCTS.map((p) => [p.id, 0]));
const menuGrid = document.getElementById("menuGrid");
const orderItems = document.getElementById("orderItems");

function cardHTML(p, i) {
  return `
    <article class="card" data-cat="${p.cat}" style="--glow:${p.glow};--i:${i}">
      <div class="card-inner">
        <span class="glare"></span>
        ${pt(p).tag ? `<span class="tag">${pt(p).tag}</span>` : ""}
        <div class="orbit"><span class="emoji">${p.emoji}</span><i class="moon"></i></div>
        <h3>${pt(p).name}</h3>
        <p>${pt(p).desc}</p>
        <div class="card-foot">
          <div class="price">${fmt(p.price)} <small>/ ${pt(p).unit}</small></div>
          <button type="button" class="add-btn" data-add="${p.id}" aria-label="${t("add")} ${pt(p).name}">+</button>
        </div>
      </div>
    </article>`;
}

function renderMenu() {
  const list = PRODUCTS.filter((p) => activeCat === "all" || p.cat === activeCat);
  menuGrid.innerHTML = list.map(cardHTML).join("");
  observeCards();
}

function renderProducts() {
  document.getElementById("menuTabs").innerHTML = CATS.map((c) =>
    `<button type="button" class="tab" data-cat-btn="${c}" aria-pressed="${c === activeCat}">${t("cat_" + c)}</button>`).join("");
  renderMenu();

  orderItems.innerHTML = CATS.slice(1).map((c) => `
    <h4 class="group">${t("cat_" + c)}</h4>
    ${PRODUCTS.filter((p) => p.cat === c).map((p) => `
    <div class="row">
      <span class="emoji">${p.emoji}</span>
      <div class="info"><strong>${pt(p).name}</strong><small>${fmt(p.price)} / ${pt(p).unit}</small></div>
      <div class="stepper">
        <button type="button" data-dec="${p.id}" aria-label="${t("remove")} ${pt(p).name}">−</button>
        <output id="q-${p.id}">${cart[p.id]}</output>
        <button type="button" data-inc="${p.id}" aria-label="${t("plus")} ${pt(p).name}">+</button>
      </div>
    </div>`).join("")}`).join("");
}

/* ---------- animaciones de las cards ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// aparecen al hacer scroll, una detrás de otra
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
  });
}, { threshold: 0.15 });
function observeCards() {
  menuGrid.querySelectorAll(".card").forEach((c, i) => {
    c.style.setProperty("--i", i % 4);
    if (reduceMotion) c.classList.add("in"); else revealObs.observe(c);
  });
}

// inclinación 3D + brillo holográfico que sigue al mouse
if (!reduceMotion) {
  menuGrid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    if (!card || e.pointerType === "touch") return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--rx", `${(0.5 - y) * 18}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 22}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  });
  menuGrid.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".card");
    if (card && !card.contains(e.relatedTarget)) {
      card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg");
    }
  });
}

// explosión de chispas + el producto vuela hasta el carrito
function burst(btn, emoji) {
  if (reduceMotion) return;
  const r = btn.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const bits = ["✦", "✧", "★", "·", emoji];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.textContent = bits[i % bits.length];
    const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.4, dist = 50 + Math.random() * 60;
    s.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;color:hsl(${Math.random() * 360} 100% 70%)`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }
  const target = document.getElementById("cartLink").getBoundingClientRect();
  const fly = document.createElement("span");
  fly.className = "fly";
  fly.textContent = emoji;
  fly.style.cssText = `left:${cx}px;top:${cy}px;--tx:${target.left + target.width / 2 - cx}px;--ty:${target.top + target.height / 2 - cy}px`;
  document.body.appendChild(fly);
  setTimeout(() => {
    fly.remove();
    const link = document.getElementById("cartLink");
    link.classList.remove("wiggle"); void link.offsetWidth; link.classList.add("wiggle");
  }, 750);
}

function updateBadge() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = n;
  badge.hidden = n === 0;
}

function setLang(l) {
  lang = l;
  localStorage.setItem("gb-lang", l);
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => (el.alt = t(el.dataset.i18nAlt)));
  document.querySelector('meta[name="description"]').content = l === "en"
    ? "Homemade brownies, cookies and gummies for a good time. Order online."
    : "Brownies, cookies y gummies caseros para pasarla bien. Armá tu pedido online.";
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === l));
  renderRules();
  renderProducts();
  renderSummary();
  renderBuilder();
}

function setQty(id, q) {
  cart[id] = Math.max(0, Math.min(99, q));
  const out = document.getElementById("q-" + id);
  out.textContent = cart[id];
  out.classList.remove("bump"); void out.offsetWidth; out.classList.add("bump");
  renderSummary();
}

function renderSummary() {
  const list = document.getElementById("summaryList");
  const items = PRODUCTS.filter((p) => cart[p.id] > 0 && !p.slots);
  const html = items.map((p) => `<li><span>${cart[p.id]} × ${pt(p).name}</span><span>${fmt(cart[p.id] * p.price)}</span></li>`)
    .concat(boxes.map((b) => {
      const p = byId(b.pid);
      return `<li class="box-line"><div><span>${p.emoji} ${pt(p).name}</span>
        <small>${boxContents(b, lang)}</small></div>
        <span>${fmt(p.price)} <button type="button" class="rm-box" data-rm-box="${b.uid}" aria-label="${t("boxRemove")}">×</button></span></li>`;
    }));
  list.innerHTML = html.length ? html.join("") : `<li class="empty">${t("empty")}</li>`;
  renderTotals();
  updateBadge();
}
const orderTotal = () => PRODUCTS.reduce((s, p) => s + cart[p.id] * p.price, 0);

document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  // click en cualquier parte de la tarjeta = sumar ese producto
  if (!b) {
    const card = e.target.closest(".card");
    if (card) b = card.querySelector("[data-add]");
  }
  if (!b) return;
  if (b.dataset.lang) setLang(b.dataset.lang);
  const boxPid = b.dataset.add || b.dataset.inc;
  if (boxPid && byId(boxPid).slots) { openBuilder(boxPid); return; }
  if (b.dataset.dec && byId(b.dataset.dec).slots) {
    const i = boxes.findLastIndex((x) => x.pid === b.dataset.dec);
    if (i > -1) removeBox(boxes[i].uid);
    return;
  }
  if (b.dataset.rmBox) { removeBox(+b.dataset.rmBox); return; }
  if (b.dataset.inc) setQty(b.dataset.inc, cart[b.dataset.inc] + 1);
  if (b.dataset.dec) setQty(b.dataset.dec, cart[b.dataset.dec] - 1);
  if (b.dataset.catBtn) {
    activeCat = b.dataset.catBtn;
    document.querySelectorAll("[data-cat-btn]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderMenu();
  }
  if (b.dataset.add) {
    setQty(b.dataset.add, cart[b.dataset.add] + 1);
    burst(b, PRODUCTS.find((p) => p.id === b.dataset.add).emoji);
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  }
});

/* ---------- reglas: fechas, zonas, mínimo ---------- */
const form = document.getElementById("orderForm");
const fecha = form.fecha;
const addressLabel = form.querySelector(".address");
const zoneLabel = form.querySelector(".zone");
const zoneSelect = document.getElementById("zoneSelect");
const locale = () => (lang === "en" ? "en-US" : "es-AR");
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseDate = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };

function firstAvailable() {
  const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + RULES.leadDays);
  while (!RULES.bakeDays.includes(d.getDay())) d.setDate(d.getDate() + 1);
  return d;
}
function dayNames() {
  // 4 ene 2026 fue domingo → sirve para sacar los nombres de los días
  const names = RULES.bakeDays.map((n) => new Date(2026, 0, 4 + n).toLocaleDateString(locale(), { weekday: "long" }));
  return names.length > 1 ? names.slice(0, -1).join(", ") + t("and") + names.at(-1) : names[0];
}
const isDelivery = () => form.entrega.value === "Envío";
const currentZone = () => RULES.zones.find((z) => z.id === zoneSelect.value) || RULES.zones[0];
const shippingCost = () => (isDelivery() ? currentZone().cost || 0 : 0);

function renderRules() {
  const minShip = Math.min(...RULES.zones.filter((z) => z.cost != null).map((z) => z.cost));
  const items = [
    ["⏳", t("rLead", { n: RULES.leadDays })],
    ["📅", t("rDays", { days: dayNames() })],
    ["🍪", t("rMin", { min: fmt(RULES.minOrder) })],
    ["🚀", t("rShip", { cost: fmt(minShip) })],
    ["🛸", RULES.pickup[lang]],
    ["💳", RULES.payment[lang]],
  ];
  document.getElementById("rules").innerHTML = items.map(([i, txt]) => `<li><span>${i}</span>${txt}</li>`).join("");
  document.getElementById("payNote").textContent = "💳 " + RULES.payment[lang];

  const sel = zoneSelect.value;
  zoneSelect.innerHTML = RULES.zones.map((z) =>
    `<option value="${z.id}">${z[lang]} — ${z.cost == null ? t("shipTbd") : fmt(z.cost)}</option>`).join("");
  if (sel) zoneSelect.value = sel;

  const first = firstAvailable();
  fecha.min = isoDate(first);
  document.getElementById("dateHint").textContent = t("dateHint", {
    date: first.toLocaleDateString(locale(), { weekday: "short", day: "numeric", month: "numeric" }), days: dayNames(),
  });
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("waFloat"))}`;
  document.getElementById("waFloat").href = wa;
}

function renderTotals() {
  const sub = orderTotal(), ship = shippingCost();
  const shipLine = document.getElementById("shipLine");
  shipLine.hidden = !isDelivery() || sub === 0;
  document.getElementById("shipLabel").textContent = t("shipCost", { zone: currentZone()[lang] });
  document.getElementById("shipCost").textContent = currentZone().cost == null ? t("shipTbd") : fmt(ship);
  document.getElementById("total").textContent = fmt(sub + ship);

  const pct = Math.min(100, (sub / RULES.minOrder) * 100);
  document.getElementById("minBar").style.width = pct + "%";
  document.getElementById("minMeter").classList.toggle("ok", pct >= 100);
  document.getElementById("minHint").textContent = sub === 0 ? "" : pct >= 100
    ? t("minOk") : t("minLeft", { left: fmt(RULES.minOrder - sub), min: fmt(RULES.minOrder) });
}

form.addEventListener("change", (e) => {
  if (e.target.name === "entrega") {
    const envio = isDelivery();
    addressLabel.hidden = zoneLabel.hidden = !envio;
    addressLabel.querySelector("input").required = envio;
  }
  if (e.target.name === "fecha") e.target.classList.remove("invalid");
  renderTotals();
});

/* ---------- validación compartida ---------- */
function validateOrder(msg) {
  const fail = (text, el) => {
    msg.textContent = text; msg.classList.add("err");
    if (el) { el.classList.add("invalid"); el.focus(); }
    return false;
  };
  if (orderTotal() === 0) return fail(t("errEmpty"));
  if (orderTotal() < RULES.minOrder)
    return fail(t("errMin", { min: fmt(RULES.minOrder), left: fmt(RULES.minOrder - orderTotal()) }));

  let firstBad = null;
  form.querySelectorAll("input[required]").forEach((i) => {
    const bad = !i.checkValidity();
    i.classList.toggle("invalid", bad);
    if (bad && !firstBad) firstBad = i;
  });
  if (form.email.value && !form.email.checkValidity()) { form.email.classList.add("invalid"); firstBad ||= form.email; }
  if (firstBad) return fail(t("errFields"), firstBad);

  const d = parseDate(fecha.value);
  if (d < firstAvailable() || !RULES.bakeDays.includes(d.getDay()))
    return fail(t("errDate", { days: dayNames() }), fecha);
  return true;
}

// líneas del pedido en el idioma pedido
function orderLines(l) {
  return PRODUCTS.filter((p) => cart[p.id] > 0 && !p.slots)
    .map((p) => `${cart[p.id]} x ${p[l].name} (${fmt(cart[p.id] * p.price)})`)
    .concat(boxes.map((b) => `1 x ${byId(b.pid)[l].name} (${fmt(byId(b.pid).price)}) → ${boxContents(b, l)}`));
}

function resetOrder() {
  form.reset();
  addressLabel.hidden = zoneLabel.hidden = true;
  boxes.length = 0;
  PRODUCTS.forEach((p) => (cart[p.id] = 0, document.getElementById("q-" + p.id).textContent = 0));
  renderSummary();
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  msg.className = "form-msg";
  if (form._honey.value) return; // bot
  if (!validateOrder(msg)) return;

  const fd = new FormData(form);
  const zone = currentZone(), ship = shippingCost(), sub = orderTotal();
  const shipTxt = zone.cost == null ? t("shipTbd") : fmt(ship);
  const dateTxt = parseDate(fd.get("fecha")).toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "numeric" });

  /* ----- WhatsApp: el mensaje va en el idioma del cliente ----- */
  if (e.submitter?.dataset.via === "wa") {
    const lines = [
      t("waHello"), "",
      ...orderLines(lang).map((x) => "• " + x), "",
      `${t("lSubtotal")}: ${fmt(sub)}`,
      ...(isDelivery() ? [`${t("shipCost", { zone: zone[lang] })}: ${shipTxt}`] : []),
      `*${t("total")}: ${fmt(sub + ship)}*`, "",
      `📅 ${t("lDate")}: ${dateTxt}`,
      isDelivery() ? `🚀 ${t("lShip")}: ${fd.get("direccion")} (${zone[lang]})` : `🛸 ${t("lPickup")}`,
      `👤 ${t("lName")}: ${fd.get("nombre")} · ${fd.get("telefono")}`,
      ...(fd.get("notas") ? [`📝 ${t("lNotes")}: ${fd.get("notas")}`] : []),
    ];
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    launchRocket(e.submitter);
    msg.textContent = t("waOpened");
    msg.classList.add("ok");
    return; // no vaciamos el carrito por si vuelve sin enviar
  }

  /* ----- Mail (FormSubmit): siempre en español para vos ----- */
  const btn = document.getElementById("submitBtn");
  const payload = {
    _subject: `🍪 Nuevo pedido de ${fd.get("nombre")} — ${fmt(sub + ship)}`,
    _template: "table",
    _captcha: "false",
    Nombre: fd.get("nombre"),
    Telefono: fd.get("telefono"),
    Email: fd.get("email") || "—",
    "Para cuándo": parseDate(fd.get("fecha")).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "numeric" }),
    Entrega: fd.get("entrega"),
    Zona: isDelivery() ? zone.es : "—",
    Direccion: isDelivery() ? fd.get("direccion") : "—",
    Pedido: orderLines("es").join("\n"),
    Subtotal: fmt(sub),
    "Costo envío": isDelivery() ? (zone.cost == null ? "a coordinar" : fmt(ship)) : "—",
    Total: fmt(sub + ship),
    Notas: fd.get("notas") || "—",
    Idioma: lang === "en" ? "Inglés 🇺🇸" : "Español",
  };
  if (fd.get("email")) payload._replyto = fd.get("email");

  btn.disabled = true;
  btn.textContent = t("sending");
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${ORDER_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === "false" || data.success === false) throw new Error(data.message || res.status);
    launchRocket(btn);
    msg.textContent = t("ok");
    msg.classList.add("ok");
    resetOrder();
  } catch (err) {
    const body = Object.entries(payload).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `${k}: ${v}`).join("\n");
    msg.innerHTML = `${t("fail")} <a href="mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}" style="color:inherit">${t("failLink")}</a>.`;
    msg.classList.add("err");
  } finally {
    btn.disabled = false;
    btn.textContent = t("submit");
  }
});

/* ============================================================
   ARMADOR DE BOXES — el cliente elige qué va adentro
   ============================================================ */
const boxes = []; // { uid, pid, items: { productId: qty } }
let boxUid = 0;
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const FILLABLE = PRODUCTS.filter((p) => ["brownie", "cookie", "gummy"].includes(p.cat));
const boxCount = (items) => Object.values(items).reduce((a, b) => a + b, 0);
const boxContents = (b, l) => Object.entries(b.items).filter(([, q]) => q > 0)
  .map(([id, q]) => `${q} ${byId(id)[l].name}`).join(", ");

const dlg = document.createElement("dialog");
dlg.className = "box-builder";
document.body.appendChild(dlg);
let draft = null; // { pid, items }

function openBuilder(pid) {
  draft = { pid, items: {} };
  renderBuilder();
  dlg.showModal();
}

function renderBuilder() {
  if (!draft) return;
  const box = byId(draft.pid), n = box.slots, used = boxCount(draft.items);
  const placed = Object.entries(draft.items).flatMap(([id, q]) => Array(q).fill(id));
  const slots = Array.from({ length: n }, (_, i) => placed[i]
    ? `<button type="button" class="slot filled" data-slot-rm="${placed[i]}" title="${t("boxSlot")} ${byId(placed[i])[lang].name}" style="--d:${i * 30}ms">${byId(placed[i]).emoji}</button>`
    : `<span class="slot"></span>`).join("");
  const groups = ["brownie", "cookie", "gummy"].map((c) => `
    <h4 class="group">${t("cat_" + c)}</h4>
    <div class="bb-grid">${FILLABLE.filter((p) => p.cat === c).map((p) => `
      <div class="bb-item ${draft.items[p.id] ? "on" : ""}" style="--glow:${p.glow}">
        <span class="emoji">${p.emoji}</span><span class="bb-name">${pt(p).name}</span>
        <div class="stepper">
          <button type="button" data-bb-dec="${p.id}" aria-label="${t("remove")} ${pt(p).name}">−</button>
          <output>${draft.items[p.id] || 0}</output>
          <button type="button" data-bb-inc="${p.id}" aria-label="${t("plus")} ${pt(p).name}" ${used >= n ? "disabled" : ""}>+</button>
        </div>
      </div>`).join("")}</div>`).join("");

  dlg.innerHTML = `
    <div class="bb-head" style="--glow:${box.glow}">
      <span class="bb-emoji">${box.emoji}</span>
      <div><h3>${t("boxTitle", { name: pt(box).name })}</h3><p>${t("boxHint", { n })}</p></div>
      <button type="button" class="bb-close" data-bb-close aria-label="${t("boxClose")}">×</button>
    </div>
    <div class="slots ${used === n ? "full" : ""}">${slots}</div>
    <div class="bb-progress"><span style="width:${(used / n) * 100}%"></span></div>
    <p class="bb-status">${used === n ? t("boxFull") : t("boxLeft", { n: n - used })}</p>
    <div class="bb-body">${groups}</div>
    <div class="bb-foot">
      <button type="button" class="btn btn-ghost" data-bb-random>${t("boxRandom")}</button>
      <button type="button" class="btn btn-ghost" data-bb-clear>${t("boxClear")}</button>
      <button type="button" class="btn btn-glow" data-bb-ok ${used === n ? "" : "disabled"}>${t("boxConfirm")} · ${fmt(box.price)}</button>
    </div>`;
}

function removeBox(uid) {
  const i = boxes.findIndex((b) => b.uid === uid);
  if (i < 0) return;
  const pid = boxes[i].pid;
  boxes.splice(i, 1);
  setQty(pid, boxes.filter((b) => b.pid === pid).length);
}

dlg.addEventListener("click", (e) => {
  if (e.target === dlg) { dlg.close(); return; } // click afuera
  const b = e.target.closest("button");
  if (!b || !draft) return;
  const n = byId(draft.pid).slots, it = draft.items;
  const scrollTop = dlg.querySelector(".bb-body")?.scrollTop;
  if (b.dataset.bbInc && boxCount(it) < n) it[b.dataset.bbInc] = (it[b.dataset.bbInc] || 0) + 1;
  if (b.dataset.bbDec && it[b.dataset.bbDec]) it[b.dataset.bbDec]--;
  if (b.dataset.slotRm && it[b.dataset.slotRm]) it[b.dataset.slotRm]--;
  if (b.dataset.bbClear !== undefined) draft.items = {};
  if (b.dataset.bbRandom !== undefined) {
    while (boxCount(draft.items) < n) {
      const p = FILLABLE[Math.floor(Math.random() * FILLABLE.length)];
      draft.items[p.id] = (draft.items[p.id] || 0) + 1;
    }
  }
  if (b.dataset.bbClose !== undefined) { dlg.close(); return; }
  if (b.dataset.bbOk !== undefined && boxCount(it) === n) {
    boxes.push({ uid: ++boxUid, pid: draft.pid, items: { ...it } });
    const pid = draft.pid;
    dlg.close();
    setQty(pid, boxes.filter((x) => x.pid === pid).length);
    const cardBtn = document.querySelector(`.card [data-add="${pid}"]`) || document.getElementById("submitBtn");
    burst(cardBtn, byId(pid).emoji);
    return;
  }
  renderBuilder();
  const body = dlg.querySelector(".bb-body");
  if (body && scrollTop) body.scrollTop = scrollTop;
});
dlg.addEventListener("close", () => (draft = null));

setLang(lang);

function launchRocket(from) {
  const r = document.createElement("div");
  r.className = "rocket";
  r.textContent = "🚀";
  const box = from.getBoundingClientRect();
  r.style.left = box.left + box.width / 2 - 24 + "px";
  r.style.top = box.top - 20 + "px";
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 2300);
}
