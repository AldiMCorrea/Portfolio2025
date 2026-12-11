/* Aldi 27 · Wishlist
   Reservas compartidas a través de una planilla de Google (Apps Script).
   Pegá la URL de la implementación en API_URL. Si queda vacía, la página
   funciona en "modo prueba" guardando las reservas solo en este navegador. */
const API_URL = "https://script.google.com/macros/s/AKfycbwPWGEzDYYQ0_bJYOi5bb1ZBN45I681buyOQckAuR6ao86Cj_yL5TxCkVKMiITxUx-OCA/exec";

const ML = "https://www.mercadolibre.com.ar";
const PIN = (q) => "https://ar.pinterest.com/search/pins/?q=" + encodeURIComponent(q);

// tier: mini (hasta ~$30k) · mid · dream. multi: lo pueden regalar varias personas.
const ITEMS = [
  { id: "carta", tier: "mini", emoji: "💌", priceText: { es: "gratis y vale oro", en: "free & priceless" }, multi: true,
    es: "Una carta escrita a mano", en: "A handwritten letter",
    noteEs: "Lo más lindo que me podés regalar 🥹 ¡Sin límite, que escriban todos!", noteEn: "The sweetest gift ever 🥹 No limit, everyone can write one!" },
  { id: "salida", tier: "mini", emoji: "🌸", priceText: { es: "a elección", en: "your choice" }, multi: true,
    es: "Una salida a pasear", en: "A day out together",
    noteEs: "Un café, una caminata, un paseo… ¡vos elegís!", noteEn: "Coffee, a walk, a stroll… you pick!" },
  { id: "exp-pintar", tier: "mini", emoji: "🎨", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Ayudarme a pintar el balcón", en: "Help me paint my balcony",
    noteEs: "Traé ganas y un rodillo, yo pongo el mate y la música 🎶", noteEn: "Bring a roller, I'll bring mate and music 🎶" },
  { id: "exp-pelis", tier: "mini", emoji: "🍿", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Una noche de pelis con pochoclos", en: "A movie night with popcorn",
    noteEs: "Vos elegís la peli, yo pongo la manta", noteEn: "You pick the movie, I bring the blanket" },
  { id: "exp-playlist", tier: "mini", emoji: "🎧", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Una playlist hecha por vos", en: "A playlist made by you",
    noteEs: "Para entrenar, para el auto o para llorar, ¡vos sabés!", noteEn: "For training, driving or crying, you decide!" },
  { id: "exp-picnic", tier: "mini", emoji: "🧺", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Un picnic en el parque", en: "A picnic in the park",
    noteEs: "Mantita, frutitas y charla", noteEn: "Blanket, fruit and good chats" },
  { id: "exp-cocinar", tier: "mini", emoji: "🍝", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Cocinarme algo rico", en: "Cook me something yummy",
    noteEs: "Tu especialidad, en tu casa o en la mía", noteEn: "Your specialty, at your place or mine" },
  { id: "exp-entrenar", tier: "mini", emoji: "🏃‍♀️", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Acompañarme a entrenar al aire libre", en: "Join me for an outdoor workout",
    noteEs: "Una mañana de entreno juntas y después licuado", noteEn: "A morning workout together, then a smoothie" },
  { id: "exp-juegos", tier: "mini", emoji: "🎲", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Una tarde de juegos de mesa", en: "A board games afternoon",
    noteEs: "Uno, Jenga, truco… ¡lo que haya!", noteEn: "Uno, Jenga, cards… whatever we've got!" },
  { id: "exp-brunch", tier: "mini", emoji: "🥐", priceText: { es: "gratis o casi", en: "free-ish" }, multi: true,
    es: "Un desayuno o brunch juntas", en: "Breakfast or brunch together",
    noteEs: "En un café lindo o casero, ¡invita la casa!", noteEn: "At a cute café or homemade!" },
  { id: "pintura", tier: "mini", img: "pintura.jpg", price: 26900,
    es: "Pintura gris para el balcón", en: "Grey paint for my balcony",
    noteEs: "Látex lavable, ~5 L (acá de 4 L, ¡con eso arrancamos!) 😂", noteEn: "Washable latex, ~5 L (this one's 4 L, good start!) 😂",
    url: ML + "/pintura-latex-tecza-colores-intensos-gris-oscuro-mate-4-l-lavable/p/MLA47806216" },
  { id: "cafe", tier: "mini", img: "cafe.jpg", price: 14000, multi: true,
    es: "Café molido para espresso ☕", en: "Ground espresso coffee ☕",
    noteEs: "¡Que diga TOSTADO NATURAL, nada de torrado! (está re caro, cualquier paquete suma)", noteEn: "Must say natural roast, no sugar-roasted 'torrado'! (any bag helps)",
    url: ML + "/cafe-ruiz-crema-tostado-natural-molido-espresso-250gr/up/MLAU371798611" },
  { id: "te", tier: "mini", img: "te.jpg", price: 13800, multi: true,
    es: "Té en hebras 🍵", en: "Loose-leaf tea 🍵",
    noteEs: "Un blend rico en lata", noteEn: "A nice blend in a tin",
    url: ML + "/happy-berry-te-en-hebras-lata-premium-50g-cura-te-alma/up/MLAU5661009324" },
  { id: "ziploc", tier: "mini", img: "ziploc.jpg", price: 9500,
    es: "Bolsas Ziploc para la cocina", en: "Ziploc bags for the kitchen",
    noteEs: "Sí, en serio, las amo 😂", noteEn: "Yes, really, I love them 😂",
    url: ML + "/bolsa-ziploc-organizar-grande-resistente-expandible-15u/p/MLA19935649" },
  { id: "toalla", tier: "mini", img: "toalla.jpg", price: 8500,
    es: "Toallita para el gym", en: "Gym towel",
    noteEs: "Microfibra de secado rápido", noteEn: "Quick-dry microfibre",
    url: ML + "/toalla-secado-rapido-microfibra-entrenamiento-gim-34x80cm/up/MLAU5663602872" },
  { id: "syrup", tier: "mini", img: "syrup.jpg", price: 31000,
    es: "Saborizante de café · Chocolate blanco", en: "White chocolate coffee syrup",
    noteEs: "Pehuenia 1 L con dosificador", noteEn: "Pehuenia 1 L with pump",
    url: ML + "/jarabe-syrup-chocolate-blanco-dosificador-cafe-pehuenia-1l/up/MLAU4086127715" },
  { id: "minisyrup", tier: "mini", img: "minisyrup.jpg", price: 9000, each: true, multi: true,
    es: "Minis de sabores para el café", en: "Mini coffee syrups (different flavours)",
    noteEs: "250 ml: pistacho, avellana… ¡varios sabores suman!", noteEn: "250 ml: pistachio, hazelnut… more flavours = better!",
    url: ML + "/mini-jarabe-syrup-cafe-pehuenia-pistacho-250-ml-sin-gluten/up/MLAU3910375537" },
  { id: "bloques", tier: "mini", img: "bloques.jpg", price: 20000,
    es: "Bloques de yoga", en: "Yoga blocks",
    noteEs: "Par de madera (o negros) · perdí los míos 😭", noteEn: "Wooden pair (or black) · I lost mine 😭",
    url: ML + "/bloque-de-yoga-pilates-de-madera-maciza-natural-par-set-x2/up/MLAU3832324068" },
  { id: "mat", tier: "mini", img: "mat.jpg", price: 30000,
    es: "Mat de yoga blanco", en: "White yoga mat",
    noteEs: "TPE 6 mm con bolso 🤍", noteEn: "6 mm TPE with bag 🤍",
    url: ML + "/hygge-mat-tpe-mat-yoga-colchoneta-bicolor-pilates-fitness-tpe-6mm-color-blanco-y-gris/p/MLA58575171" },
  { id: "neutrogena", tier: "mini", img: "neutrogena.jpg", price: 16900,
    es: "Limpiador facial Neutrogena", en: "Neutrogena face cleanser",
    noteEs: "Hydro Boost gel, 150 ml", noteEn: "Hydro Boost gel, 150 ml",
    url: ML + "/neutrogena-hydro-boost-gel-limpiador-facial-hidratante-150ml/p/MLA62109489" },
  { id: "aros", tier: "mini", img: "aros.jpg", price: 20200,
    es: "Aritos dorados", en: "Gold earrings",
    noteEs: "Set x3 pares, acero con baño de oro 18k ✨", noteEn: "Set of 3 pairs, 18k gold-plated steel ✨",
    url: ML + "/set-x3-pares-aros-mujer-acero-quirurgico-enchapados-oro-18k/up/MLAU4762562053" },
  { id: "funda", tier: "mini", img: "funda.jpg", price: 13000,
    es: "Funda de silicona lila", en: "Lilac silicone case",
    noteEs: "Para iPhone 16 Pro 💜", noteEn: "For iPhone 16 Pro 💜",
    url: ML + "/funda-silicone-case-para-iphone-16-pro-colores-a-elegir/up/MLAU3724915740" },
  { id: "vela", tier: "mini", img: "vela.jpg", price: 13800, multi: true,
    es: "Velas aromáticas 🕯️", en: "Scented candles 🕯️",
    noteEs: "¡Amo las velas! Esta u otra que te guste", noteEn: "I love candles! This one or any you like",
    url: ML + "/vela-aromatica-vela-de-soja-220-ml-salir-del-frasco/up/MLAU3937889507" },
  { id: "scrunchies", tier: "mini", img: "scrunchies.jpg", price: 19000,
    es: "Scrunchies de satén", en: "Satin scrunchies",
    noteEs: "Pack x12, antifrizz", noteEn: "Pack of 12, anti-frizz",
    url: ML + "/scrunchies-saten-raso-pack-x12-colitas-antifrizz/up/MLAU4990530226" },
  { id: "pinza", tier: "mini", img: "pinza.jpg", price: 21500,
    es: "Pinza de emplatar estilo chef Michelin", en: "Michelin-style chef plating tweezers",
    noteEs: "Curva de precisión, 24 cm 👩‍🍳", noteEn: "Curved precision, 24 cm 👩‍🍳",
    url: ML + "/pinza-curva-para-emplatar-de-precision-24cm/up/MLAU4974187287" },
  { id: "camus", tier: "mini", img: "camus.jpg", price: 22000,
    es: "Libro: El extranjero, Albert Camus", en: "Book: The Stranger, Albert Camus",
    noteEs: "En español", noteEn: "Spanish edition",
    url: ML + "/libro-el-extranjero-albert-camus-de-camus-albert-editorial-debolsillo-tapa-blanda-en-espanol-2021/p/MLA21243426" },
  { id: "ordinary-peeling", tier: "mini", img: "ordinary-peeling.jpg", price: 29000,
    es: "The Ordinary · Peeling AHA 30% + BHA 2%", en: "The Ordinary · AHA 30% + BHA 2% Peeling",
    noteEs: "El famoso peeling rojo, 30 ml (soy re fifi 💅)", noteEn: "The famous red peel, 30 ml (I'm fancy 💅)",
    url: ML + "/the-ordinary-peeling-aha-30-bha-2-30ml-adultos-momento-de-aplicacion-dianoche-tipo-de-piel-todo-tipo-de-piel/p/MLA62061189" },
  { id: "ordinary-cleanser", tier: "mid", img: "ordinary-cleanser.jpg", price: 59800,
    es: "The Ordinary · Squalane Cleanser", en: "The Ordinary · Squalane Cleanser",
    noteEs: "Limpiador facial de escualano. Mi cara te lo va a agradecer más que yo ✨", noteEn: "Squalane face cleanser. My face will thank you more than I will ✨",
    url: ML + "/the-ordinary-squalane-cleanser-hydrating-makeup-remover/p/MLA2089120141" },
  { id: "medias", tier: "mini", img: "medias.jpg", price: 29600,
    es: "Medias de gym de algodón", en: "Cotton gym socks",
    noteEs: "Pack x12 soquetes de algodón", noteEn: "Pack of 12 cotton ankle socks",
    url: ML + "/pack-x12-soquetes-elemento-algodon-unisex-art102/up/MLAU4597170369" },
  { id: "pantuflas", tier: "mini", img: "pantuflas.jpg", price: 29900,
    es: "Pantuflas blancas aesthetic", en: "Aesthetic white slippers",
    noteEs: "Abiertas adelante, peluche suave · talle 36/37", noteEn: "Open toe, soft plush · size 36/37 (AR)",
    url: "https://articulo.mercadolibre.com.ar/MLA-1777711886-pantuflas-piel-soft-peluche-peludas-cruzadas-pantuflon-moda-_JM",
    inspo: PIN("white fluffy open toe slippers aesthetic") },
  { id: "mate", tier: "mini", emoji: "🧉", priceText: { es: "a elección", en: "your choice" }, multi: true,
    es: "Una salida a tomar mate", en: "A mate date",
    noteEs: "Plaza, parque o donde pinte, ¡llevá bizcochitos! 🧉", noteEn: "Park, plaza, anywhere: bring pastries! 🧉" },
  { id: "funda-almohada", tier: "mid", img: "funda-almohada.jpg", price: 31300,
    es: "Fundas de almohada de satén", en: "Satin pillowcases",
    noteEs: "Tipo seda, x2 + scrunchie de regalo (el color que quieras)", noteEn: "Silky, pair + bonus scrunchie (any colour)",
    url: ML + "/fundas-de-saten-rame-70x45-x2-antifrizz-scrunchie-regalo/up/MLAU208810083" },
  { id: "pijama", tier: "mid", img: "pijama.jpg", price: 56900,
    es: "Piyama corto de satén", en: "Short satin pyjamas",
    noteEs: "Camisa + short, ¡nada de largos! · talle S o M. Dormir fea ya no es opción 💅", noteEn: "Shirt + shorts, no long ones! · size S or M. Sleeping ugly is no longer an option 💅",
    url: "https://articulo.mercadolibre.com.ar/MLA-1576828749-pijama-saten-mujer-corto-camisero-short-verano-scrunchie-_JM",
    inspo: PIN("short satin pajama set aesthetic") },
  { id: "tarot", tier: "mid", img: "tarot.jpg", price: 36800,
    es: "Mazo de tarot Rider Waite Gold", en: "Rider Waite Gold tarot deck",
    noteEs: "78 cartas con bordes dorados 🔮", noteEn: "78 cards, gold edges 🔮",
    url: ML + "/cartas-de-tarot-rider-waite-mazo-rdr-gold-iluminarte/up/MLAU5186830728" },
  { id: "planta", tier: "mid", img: "planta.jpg", price: 31000,
    es: "Una Monstera (o una palmerita pal balcón) 🌿", en: "A Monstera (or a balcony palm) 🌿",
    noteEs: "Monstera deliciosa en maceta, o una palmera para el balcón", noteEn: "Monstera in a pot, or a palm for the balcony",
    url: ML + "/monstera-deliciosa-en-maceta-milan-plato-plantas-reales/up/MLAU3198846416" },
  { id: "homodeus", tier: "mid", img: "homodeus.jpg", price: 39000,
    es: "Libro: Homo Deus, Yuval Noah Harari", en: "Book: Homo Deus, Yuval Noah Harari",
    noteEs: "En español (Sapiens ya lo tengo)", noteEn: "Spanish edition (I already have Sapiens)",
    url: ML + "/libro-homo-deus-de-harari-yuval-noah-vol-1-editorial-debolsillo-tapa-blanda-2023/p/MLA24696398" },
  { id: "flores", tier: "mid", img: "flores.jpg", priceText: { es: "a elección", en: "your choice" }, multi: true,
    es: "Un ramo de rosas 🌹", en: "A bouquet of roses 🌹",
    noteEs: "De Amapolas Córdoba, ¡me encantan!", noteEn: "From Amapolas Córdoba, I love them!",
    url: "https://www.instagram.com/amapolascordoba/", linkEs: "Ver en Instagram", linkEn: "See on Instagram" },
  { id: "sartre", tier: "mid", img: "sartre.jpg", price: 55000,
    es: "Libro: El ser y la nada, Jean-Paul Sartre", en: "Book: Being and Nothingness, J.-P. Sartre",
    noteEs: "Mi sueño filosófico 🖤 (en español). Si me lo regalás, prometo no ponerme existencialista en la fiesta… mucho", noteEn: "My philosophy dream 🖤 (Spanish edition). Gift it and I promise not to get existential at the party… much",
    url: ML + "/el-ser-y-la-nada-obras-maestras-del-pensamiento-de-sartre-jean-paul-editorial-losada-tapa-blanda-en-espanol-2004/p/MLA21289851" },
  { id: "almohada", tier: "mid", img: "almohada.jpg", price: 58500,
    es: "Almohada de hotel", en: "Hotel-style pillow",
    noteEs: "Pluma/duvet 50x70, como de hotel ☁️ Para dormir como si viviera en un 5 estrellas (spoiler: no)", noteEn: "Feather/duvet 50x70 ☁️ To sleep like I live in a 5-star hotel (spoiler: I don't)",
    url: ML + "/almohada-pluma-hotelera-50x70-linea-premium-duvet/p/MLA74225613" },
  { id: "bata", tier: "mid", img: "bata.jpg", price: 61800,
    es: "Bata de ducha blanca", en: "White bathrobe",
    noteEs: "100% algodón · talle S o M. Para salir de la ducha como señora de novela de las 3 de la tarde 🛁", noteEn: "100% cotton · size S or M. To step out of the shower like a soap-opera diva 🛁",
    url: ML + "/bata-de-toalla-palette-crepe-100-algodon-400-grm2/up/MLAU3571466985" },
  { id: "parlante", tier: "mid", img: "parlante.jpg", price: 87500,
    es: "Parlantito para entrenar al aire libre", en: "Portable speaker for outdoor workouts",
    noteEs: "JBL Go 5 para entrenar con mis amigas 🎶 Pero para, para, para: no me hago la fifi, ¡regalame el que venga mientras no chille! Andá al chino si querés 😂", noteEn: "JBL Go 5 for training with my friends 🎶 But hold on: I'm not fancy, any speaker works as long as it doesn't screech! 😂",
    url: ML + "/parlante-portable-jbl-go-5-bluetooth-48w-pro-sound-auracast-negro/p/MLA67497923" },
  { id: "short", tier: "mini", img: "short.jpg", price: 18500,
    es: "Short biker para el gym", en: "Gym biker shorts",
    noteEs: "Aesthetic, sin marca · blanco, negro, celeste o beige · talle M o L", noteEn: "Aesthetic, any brand · white, black, light blue or beige · size M or L",
    url: ML + "/short-deportivo-biker-mujer-liso-gym-yoga/up/MLAU5158360732",
    inspo: PIN("aesthetic gym outfit women beige white black light blue") },
  { id: "isadora", tier: "mid", img: "isadora.jpg", price: 70200,
    es: "Perfume Isadora Caramel", en: "Isadora Caramel perfume",
    noteEs: "Notas de almendra y coco, 75 ml. Para oler a postre todo el día 🥥", noteEn: "Almond & coconut notes, 75 ml. To smell like dessert all day 🥥",
    url: ML + "/perfume-caramel-isadora-con-notas-de-almendras-y-coco-75ml/p/MLA68459047" },
  { id: "top", tier: "mini", img: "top.jpg", price: 14100,
    es: "Top deportivo aesthetic", en: "Aesthetic sports top",
    noteEs: "Sin marca · blanco, negro, celeste o beige · talle M", noteEn: "Any brand · white, black, light blue or beige · size M",
    url: ML + "/top-deportivo-mujer-tazas-corpino-gym-running-yoga-tc-3412/up/MLAU5500971718",
    inspo: PIN("aesthetic gym top women neutral colors") },
  { id: "conjunto", tier: "mid", img: "conjunto.jpg", price: 32200,
    es: "Conjunto de gym acanalado", en: "Ribbed gym set",
    noteEs: "Top + short seamless · beige, blanco, negro o celeste · talle M", noteEn: "Seamless top + shorts · beige, white, black or light blue · size M",
    url: "https://articulo.mercadolibre.com.ar/MLA-1942724056-short-con-frunce-top-seamless-acanalado-702-boreal-store-_JM",
    inspo: PIN("aesthetic matching gym set women beige") },
  { id: "freidora", tier: "dream", img: "freidora.jpg", price: 112300,
    es: "Freidora de aire", en: "Air fryer",
    noteEs: "Cecotec 6,5 L digital (la famosa airfiasher 😂). Prometo invitarte las primeras papas, palabra de cumpleañera 🍟", noteEn: "Cecotec 6.5 L digital. I promise you get the first fries, birthday-girl's word 🍟",
    url: ML + "/freidora-de-aire-sin-aceite-cecotec-cecofry-fantastik-6500-inox-1700w-65l-12-menus-perfectcook-pantalla-tactil-temperatura-80-200c-acero-inoxidable/p/MLA53924845" },
  { id: "nb530", tier: "dream", img: "nb530.jpg", price: 129900,
    es: "Zapas New Balance 530 blancas", en: "White New Balance 530 sneakers",
    noteEs: "O cualquier NB aesthetic blanca o beige · talle 36,5 👟 Con estas corro hacia mis sueños (bueno, camino, tampoco exageremos)", noteEn: "Or any aesthetic white/beige NB · size 36.5 (AR) / US 6.5 W 👟 To run towards my dreams (ok, walk, let's not exaggerate)",
    url: ML + "/nb-530-adultos-liso-ar/p/MLA29583559" },
  { id: "running", tier: "dream", img: "adidas-run.jpg", price: 110000,
    es: "Zapas deportivas negras básicas", en: "Basic black running shoes",
    noteEs: "Nike o adidas, como estas Duramo · talle 36,5 🏃‍♀️ Porque entrenar con zapas rotas ya es deporte extremo", noteEn: "Nike or adidas, like these Duramo · size 36.5 (AR) / US 6.5 W 🏃‍♀️ Because training in broken shoes is an extreme sport",
    url: ML + "/zapatillas-adidas-running-duramo-rc2-mujer-negro-kk3209/up/MLAU3963290702" },
  { id: "joystick", tier: "dream", img: "joystick.jpg", price: 200000,
    es: "Joystick PS5 DualSense Chroma Pearl", en: "PS5 DualSense controller · Chroma Pearl",
    noteEs: "Blanco perla cromado 🎮 Si me lo regalás, te dejo ganar una partida (una sola, no te agrandes)", noteEn: "Pearl white chrome 🎮 Gift it and I'll let you win one game (just one, don't get cocky)",
    url: ML + "/joystick-control-inalambrico-dualsense-ps5-chroma-pearl/up/MLAU3847672294" },
  { id: "dior", tier: "dream", img: "dior.jpg", price: 249000,
    es: "Perfume Miss Dior Blooming Bouquet", en: "Miss Dior Blooming Bouquet perfume",
    noteEs: "EDT 50 ml (ok, me pasé 🙈). Si lo regalás vos solo/a, sos mi persona favorita por un año entero. Si hacen vaca, también 💐", noteEn: "EDT 50 ml (ok, I went big 🙈). Gift it solo and you're my favourite person for a whole year. Group gift works too 💐",
    url: ML + "/dior-miss-dior-blooming-bouquet-eau-de-toilette-50ml-floral-2023/p/MLA28860039" },
  { id: "trapecio", tier: "dream", img: "trapecio.jpg", priceText: { es: "ver en su web", en: "see their site" },
    es: "Trapecio galvanizado de Delta Circus", en: "Galvanised trapeze by Delta Circus",
    noteEs: "Trapecio Profesional, barra galvanizada · hago dance trapeze: ¡es uno de mis sueños! 🤸‍♀️ Invitación de por vida a verme colgada (del trapecio, no de la luz)", noteEn: "Professional trapeze, galvanised bar · I do dance trapeze: a dream of mine! 🤸‍♀️ Lifetime invite to watch me hang around (literally)",
    url: "https://delta-circus.com/producto/trapecio-profesional/", linkEs: "Ver en Delta Circus", linkEn: "See at Delta Circus" },
  { id: "sierras", tier: "dream", emoji: "⛰️", priceText: { es: "a elección", en: "your choice" },
    es: "Una escapada a las sierras de Córdoba", en: "A getaway to the Córdoba hills",
    noteEs: "Un finde, un día de río, ¡lo que sea con vista a las sierras! Yo pongo el mate y la buena onda, vos el auto 😇", noteEn: "A weekend, a river day, anything with a mountain view! I bring mate and good vibes, you bring the car 😇" },
];

const T = {
  es: {
    kicker: "Wishlist de cumple", dow: "LUN", month: "DIC",
    intro: "Me pidieron una lista, así que acá va 🎀 Elegí lo que quieras, tocá <b>«¡Yo te lo regalo!»</b> y queda reservado para que nadie lo repita.",
    secret: "🤫 Tu nombre no aparece en la web: la sorpresa queda a salvo.",
    cta: "Ver la lista ✨", listTitle: "Mi lista ✨",
    listHint: "Hay de todo, desde una cartita. Lo que más me importa es que vengas 💖",
    fAll: "Todo", fMini: "Mimitos 💌", fMid: "Intermedios 🎁", fDream: "Sueños ✨", fNy: "Vaquita viajera ✈️",
    pricesNote: "Precios aproximados de Mercado Libre (diciembre 2026). Podés comprarlo donde quieras 😉",
    tierMini: "Mimito", tierMid: "Intermedio", tierDream: "Sueño ✨",
    buy: "Ver / comprar", give: "¡Yo te lo regalo!", taken: "Ya reservado ✓", mine: "Lo regalás vos 💝",
    release: "Me arrepentí, liberar", each: "c/u", inspo: "Inspo en Pinterest",
    multiCount: (n) => n === 1 ? "1 persona ya regala esto" : n + " personas ya regalan esto",
    multiGive: "¡Yo también!",
    nyKicker: "El sueño grande", d1: "Río en Carnaval", d2: "Cusco y Machu Picchu", d3: "Nueva York", nyTitle: "Vaquita viajera",
    nyText: "Si preferís sumar plata en vez de un regalo, ¡cualquier monto ayuda a que Aldi se vaya de viaje! Estos son mis destinos soñados (todavía no sé cuál va a ser 🙈):",
    copy: "Copiar alias", intl: "desde el exterior", payWise: "Pagar con Wise", payoneerLabel: "Link de pago", payPayoneer: "Pagar en USD",
    footer: "Hecho con 💖 por Aldi · ¡Gracias por estar!",
    rText: "¡Qué lindo! Dejá tu nombre para reservarlo (no aparece en la web, la sorpresa queda a salvo).",
    rName: "Tu nombre", cancel: "Cancelar", confirm: "¡Lo reservo! 🎁",
    okReserved: "¡Listo! Quedó reservado a tu nombre 🎉", okReleased: "Listo, lo liberaste para otra persona",
    errTaken: "¡Uy! Alguien lo reservó recién. Elegí otro 💖", errNet: "No se pudo conectar. Probá de nuevo en un ratito.",
    copied: "¡Alias copiado! 💸", demo: "Modo prueba: falta conectar la planilla de reservas",
    confirmRelease: "¿Seguro que querés liberar este regalo?",
  },
  en: {
    kicker: "Birthday wishlist", dow: "MON", month: "DEC",
    intro: "People asked for a list, so here it is 🎀 Pick anything, tap <b>“I'll gift this!”</b> and it gets reserved so nobody repeats it.",
    secret: "🤫 Your name never shows on the page: the surprise is safe.",
    cta: "See the list ✨", listTitle: "My list ✨",
    listHint: "Something for every budget. Honestly, you coming is what matters most 💖",
    fAll: "All", fMini: "Little treats 💌", fMid: "Mid-range 🎁", fDream: "Dreams ✨", fNy: "Travel fund ✈️",
    pricesNote: "Approximate prices in Argentine pesos from Mercado Libre (Dec 2026). Feel free to buy it anywhere 😉",
    tierMini: "Little treat", tierMid: "Mid-range", tierDream: "Dream ✨",
    buy: "View / buy", give: "I'll gift this!", taken: "Already taken ✓", mine: "You're gifting this 💝",
    release: "Changed my mind, release it", each: "each", inspo: "Pinterest inspo",
    multiCount: (n) => n === 1 ? "1 person is already gifting this" : n + " people are already gifting this",
    multiGive: "Me too!",
    nyKicker: "The big dream", d1: "Rio for Carnival", d2: "Cusco & Machu Picchu", d3: "New York", nyTitle: "Travel fund",
    nyText: "If you'd rather chip in instead of a gift, any amount helps Aldi travel! These are my dream destinations (still deciding 🙈):",
    copy: "Copy alias", intl: "from abroad", payWise: "Pay with Wise", payoneerLabel: "Payment link", payPayoneer: "Pay in USD",
    footer: "Made with 💖 by Aldi · Thanks for being here!",
    rText: "Aww, thank you! Leave your name to reserve it (it never shows on the page, the surprise is safe).",
    rName: "Your name", cancel: "Cancel", confirm: "Reserve it! 🎁",
    okReserved: "Done! It's reserved under your name 🎉", okReleased: "Done, it's free for someone else now",
    errTaken: "Oops! Someone just reserved it. Pick another one 💖", errNet: "Couldn't connect. Please try again in a bit.",
    copied: "Alias copied! 💸", demo: "Test mode: the reservations sheet isn't connected yet",
    confirmRelease: "Are you sure you want to release this gift?",
  },
};

/* ---------- state ---------- */
let lang = localStorage.getItem("wl_lang") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
let filter = "all";
let counts = {};                       // id -> number of active reservations
const token = localStorage.getItem("wl_token") || (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
localStorage.setItem("wl_token", token);
const mine = new Set(JSON.parse(localStorage.getItem("wl_mine") || "[]"));
const saveMine = () => localStorage.setItem("wl_mine", JSON.stringify([...mine]));
const t = (k) => T[lang][k];
const $ = (s, r = document) => r.querySelector(s);
const fmt = (n) => "$" + n.toLocaleString("es-AR");

/* ---------- backend ---------- */
const demo = !API_URL;
async function api(payload) {
  if (demo) return demoApi(payload);
  const opts = payload ? { method: "POST", body: JSON.stringify(payload) } : {};   // text/plain → no CORS preflight
  const res = await fetch(API_URL + (payload ? "" : "?action=list&t=" + Date.now()), opts);
  if (!res.ok) throw new Error("http " + res.status);
  return res.json();
}
function demoApi(p) {
  const db = JSON.parse(localStorage.getItem("wl_demo") || "[]");
  const list = () => { const items = {}; db.filter((r) => r.on).forEach((r) => (items[r.id] = (items[r.id] || 0) + 1)); return { ok: true, items }; };
  if (!p) return list();
  const item = ITEMS.find((i) => i.id === p.id);
  if (p.action === "reserve") {
    if (!item?.multi && db.some((r) => r.on && r.id === p.id)) return { ...list(), ok: false, error: "taken" };
    db.push({ id: p.id, name: p.name, token: p.token, on: true });
  } else if (p.action === "release") {
    const r = db.find((r) => r.on && r.id === p.id && r.token === p.token); if (r) r.on = false;
  }
  localStorage.setItem("wl_demo", JSON.stringify(db));
  return list();
}
async function refresh() {
  try { const d = await api(); counts = d.items || {}; render(); } catch (e) { console.warn(e); }
}

/* ---------- render ---------- */
function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { const v = T[lang][el.dataset.i18n]; if (typeof v === "string") el.innerHTML = v; });
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}

function card(item) {
  const n = counts[item.id] || 0;
  const isMine = mine.has(item.id);
  const taken = !item.multi && n > 0;
  const name = item[lang];
  const note = item[lang === "es" ? "noteEs" : "noteEn"];
  const tierLabel = { mini: t("tierMini"), mid: t("tierMid"), dream: t("tierDream") }[item.tier];
  const price = item.price ? `${fmt(item.price)} ${item.each ? `<small>${t("each")}</small>` : ""}${lang === "en" ? " <small>ARS</small>" : ""}` : `<small>${item.priceText[lang]}</small>`;
  const ph = item.img ? `<img src="img/${item.img}" alt="${name}" loading="lazy" />` : `<span class="emoji">${item.emoji}</span>`;
  const linkLabel = item.linkEs ? item[lang === "es" ? "linkEs" : "linkEn"] : t("buy");

  let stamp = "", giveBtn = "", extra = "";
  if (isMine) {
    stamp = `<span class="stamp mine">${t("mine")}</span>`;
    extra = `<button class="release" data-release="${item.id}">${t("release")}</button>`;
  } else if (taken) {
    stamp = `<span class="stamp">${t("taken")}</span>`;
  } else {
    giveBtn = `<button class="btn btn-pink" data-give="${item.id}">${item.multi && n ? t("multiGive") : t("give")}</button>`;
  }
  if (item.multi && n) extra = `<span class="multi-count">${t("multiCount")(n)}</span>` + extra;

  return `<article class="card ${taken && !isMine ? "taken" : ""}" data-tier="${item.tier}">
    <div class="ph ${item.img ? "" : "art"}">${ph}<span class="tier ${item.tier}">${tierLabel}</span>${stamp}</div>
    <div class="body">
      <h3>${name}</h3>
      <p class="note">${note}</p>
      ${item.inspo ? `<span class="links-extra"><a href="${item.inspo}" target="_blank" rel="noopener">📌 ${t("inspo")}</a></span>` : ""}
      ${extra}
      <div class="price">${price}</div>
      <div class="actions">
        ${item.url ? `<a class="btn btn-ghost" href="${item.url}" target="_blank" rel="noopener">${linkLabel}</a>` : ""}
        ${giveBtn}
      </div>
    </div>
  </article>`;
}

function render() {
  const grid = $("#grid");
  const show = (it) => filter === "all" || it.tier === filter;
  // available first, then taken — inside each tier keep the price order
  const list = ITEMS.filter(show).sort((a, b) => {
    const ta = !a.multi && counts[a.id] > 0 && !mine.has(a.id), tb = !b.multi && counts[b.id] > 0 && !mine.has(b.id);
    const tier = { mini: 0, mid: 1, dream: 2 };
    const val = (i) => i.price ?? (i.tier === "dream" ? 1e9 : 0);   // experiences: first among mimitos, last among dreams
    return ta - tb || tier[a.tier] - tier[b.tier] || val(a) - val(b);
  });
  grid.innerHTML = list.map(card).join("");
  grid.dataset.hidden = filter === "ny" ? "1" : "0";
  $("#vaquita").dataset.hidden = filter === "all" || filter === "ny" ? "0" : "1";
}

/* ---------- interactions ---------- */
const dlg = $("#reserve");
let current = null;
function openReserve(id) {
  current = ITEMS.find((i) => i.id === id);
  $("#rTitle").textContent = current[lang];
  const img = $("#rImg");
  if (current.img) { img.src = "img/" + current.img; img.hidden = false; } else img.hidden = true;
  $("#rErr").hidden = true;
  $("#rName").value = localStorage.getItem("wl_name") || "";
  dlg.showModal();
  setTimeout(() => $("#rName").focus(), 50);
}
$("#rCancel").onclick = () => dlg.close();
$("#reserveForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = $("#rName").value.trim();
  if (!name) return;
  const ok = $("#rOk"); ok.disabled = true;
  try {
    const d = await api({ action: "reserve", id: current.id, title: current.es, name, token });
    counts = d.items || counts;
    if (!d.ok) {
      $("#rErr").textContent = d.error === "taken" ? t("errTaken") : t("errNet");
      $("#rErr").hidden = false; render(); return;
    }
    localStorage.setItem("wl_name", name);
    mine.add(current.id); saveMine();
    dlg.close(); render(); toast(t("okReserved")); confetti();
  } catch (err) {
    $("#rErr").textContent = t("errNet"); $("#rErr").hidden = false;
  } finally { ok.disabled = false; }
});

document.addEventListener("click", async (e) => {
  const g = e.target.closest("[data-give]"); if (g) return openReserve(g.dataset.give);
  const r = e.target.closest("[data-release]");
  if (r) {
    if (!confirm(t("confirmRelease"))) return;
    try {
      const d = await api({ action: "release", id: r.dataset.release, token });
      counts = d.items || counts; mine.delete(r.dataset.release); saveMine(); render(); toast(t("okReleased"));
    } catch { toast(t("errNet")); }
    return;
  }
  const c = e.target.closest("[data-copy]");
  if (c) { navigator.clipboard?.writeText(c.dataset.copy).then(() => toast(t("copied"))); return; }
  const chip = e.target.closest("[data-filter]");
  if (chip) {
    filter = chip.dataset.filter;
    document.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", b === chip));
    render();
    if (filter === "ny") $("#vaquita").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const lb = e.target.closest("[data-lang]");
  if (lb) { lang = lb.dataset.lang; localStorage.setItem("wl_lang", lang); applyI18n(); render(); }
});

let toastTimer;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#f04a86", "#b79be6", "#c9ccd6", "#ffd1e3", "#1b1418"];
  for (let i = 0; i < 70; i++) {
    const p = document.createElement("i");
    p.style.cssText = `position:fixed;z-index:60;left:50%;top:40%;width:8px;height:12px;border-radius:2px;background:${colors[i % colors.length]};pointer-events:none`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, v = 180 + Math.random() * 260;
    p.animate([{ transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * v}px, ${Math.sin(a) * v + 260}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
      { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
  }
}

function sparkles() {
  const box = $(".sparkles"); let html = "";
  for (let i = 0; i < 28; i++) {
    const cls = i % 7 === 0 ? "bk" : i % 4 === 0 ? "pk" : "";
    html += `<i class="${cls}" style="--s:${10 + Math.random() * 22}px;--d:${3 + Math.random() * 4}s;--dl:${-Math.random() * 5}s;left:${Math.random() * 100}%;top:${Math.random() * 100}%"></i>`;
  }
  box.innerHTML = html;
}

/* ---------- boot ---------- */
sparkles();
applyI18n();
render();
refresh();
setInterval(refresh, 20000);                       // keep everyone's view in sync
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
if (demo) {
  const b = document.createElement("div"); b.className = "demo-banner"; b.textContent = "⚠️ " + t("demo"); document.body.appendChild(b);
}
