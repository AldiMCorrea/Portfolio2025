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
    noteEs: "Lo más lindo que me podés regalar 🥹 ¡Sin límite, que escriban todos! Aviso: soy sagitario, si es muy linda lloro en público", noteEn: "The sweetest gift ever 🥹 No limit, everyone can write one! Warning: I'm a Sagittarius, if it's too sweet I'll cry in public",
    url: "#cartita", linkEs: "Escribila acá ✍️", linkEn: "Write it here ✍️" },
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
    noteEs: "Mantita, frutitas y charla, y si salen los astros mejor ✨", noteEn: "Blanket, fruit and good chats, bonus points if the stars come out ✨" },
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
  { id: "yerba", tier: "mini", img: "yerba.jpg", price: 10300,
    es: "Yerba orgánica 🧉", en: "Organic yerba mate 🧉",
    noteEs: "Anna Park 500 g. Una sagitario sin mate es un centauro sin galope", noteEn: "Anna Park 500 g. A Sagittarius without mate is a centaur without a gallop",
    url: ML + "/yerba-mate-organica-anna-park-500-gr/p/MLA2052834640" },
  { id: "stickers", tier: "mini", img: "stickers.jpg", price: 11100,
    es: "Stickers aesthetic para la notebook", en: "Aesthetic laptop stickers",
    noteEs: "Pack x48 neón. Mi notebook necesita personalidad (yo ya tengo de sobra)", noteEn: "Pack of 48 neon. My laptop needs personality (I have plenty)",
    url: ML + "/pack-48-stickers-pvc-neon-letreros-kawaii-aesthetic-vinilo-autoadhesivos-troquelados-impermeables-para-notebook-y-celular/p/MLA74780559" },
  { id: "garras", tier: "mini", img: "garras.jpg", price: 11400,
    es: "Pinzas garra para el pelo", en: "Claw hair clips",
    noteEs: "Set x3. Pierdo una por semana, así que es una inversión", noteEn: "Set of 3. I lose one a week, so it's an investment",
    url: ML + "/set-broches-garra-para-pelo-teu-bany-x-3-colores/up/MLAU5657172475" },
  { id: "bandas", tier: "mini", img: "bandas.jpg", price: 11900,
    es: "Bandas de resistencia de tela", en: "Fabric resistance bands",
    noteEs: "Set x3 para glúteos. Que el parlantito suene y las bandas aprieten 🍑", noteEn: "Set of 3 for glutes. Let the speaker play and the bands burn 🍑",
    url: ML + "/set-x3-bandas-tela-resistencia-gluteos-piernas-bolsa/up/MLAU5899951513" },
  { id: "agenda", tier: "mini", img: "agenda.jpg", price: 13000,
    es: "Agenda 2027", en: "2027 planner",
    noteEs: "Semanal A5. Para anotar todos los planes que me vas a invitar 📅", noteEn: "Weekly A5. To write down all the plans you'll invite me to 📅",
    url: ML + "/agenda-2027-y-lo-que-resta-del-2026-semanal-a5-tapa-dura/up/MLAU4033549809" },
  { id: "taza", tier: "mini", img: "taza.jpg", price: 13100,
    es: "Taza aesthetic beige", en: "Aesthetic beige mug",
    noteEs: "Cerámica texturada 400 ml, para el espresso tostado natural ☕", noteEn: "Textured ceramic 400 ml, for my natural-roast espresso ☕",
    url: ML + "/taza-ceramica-ambiente-urbano-texturada-400ml-beige-microondas/p/MLA46282997" },
  { id: "parches", tier: "mini", img: "parches.jpg", price: 15300,
    es: "Parches para ojeras", en: "Under-eye patches",
    noteEs: "30 pares de hidrogel. Para el lunes 15, después de la fiesta 🙈", noteEn: "30 pairs of hydrogel. For Monday the 15th, after the party 🙈",
    url: ML + "/parches-para-ojeras-hidrogel-colageno-30-pares/p/MLA2079475919" },
  { id: "gloss", tier: "mini", img: "gloss.jpg", price: 18500,
    es: "Brillo labial Maybelline Lifter Gloss", en: "Maybelline Lifter Gloss",
    noteEs: "Tono Moon, rosadito natural 💋", noteEn: "Shade Moon, soft natural pink 💋",
    url: ML + "/brillo-labial-maybelline-lifter-gloss-con-acido-hialuronico-tono-003-moon/p/MLA28930225" },
  { id: "mascarillas", tier: "mini", img: "mascarillas.jpg", price: 20800,
    es: "Mascarillas faciales coreanas", en: "Korean sheet masks",
    noteEs: "Pack x10. Noche de spa en casa, y si venís hacemos dos 🧖‍♀️", noteEn: "Pack of 10. Spa night at home, and if you come we'll do two 🧖‍♀️",
    url: ML + "/jmsolution-be-nature-pack-x10-mascarillas-faciales-coreanas/up/MLAU6002104933" },
  { id: "alfajores", tier: "mini", img: "alfajores.jpg", price: 24000,
    es: "Caja de alfajores Havanna", en: "Box of Havanna alfajores",
    noteEs: "x6 de chocolate. Prometo convidar uno (quizás)", noteEn: "6 chocolate ones. I promise to share one (maybe)",
    url: ML + "/alfajores-havanna-chocolate-6-unidades-clasico-argentino/p/MLA20014196" },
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
  { id: "sagitario", tier: "mini", img: "sagitario.jpg", price: 16900,
    es: "Collar dorado con dije de Sagitario ♐", en: "Gold Sagittarius necklace ♐",
    noteEs: "Para que nadie se olvide de que soy fuego 🔥🏹", noteEn: "So nobody forgets I'm a fire sign 🔥🏹",
    url: ML + "/collar-cadena-acero-quirurgico-dije-luna-y-signo-sagitario/up/MLAU5744060637" },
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
    noteEs: "78 cartas con bordes dorados 🔮 Una sagitario con tarot: que Dios nos ampare", noteEn: "78 cards, gold edges 🔮 A Sagittarius with tarot cards: heaven help us",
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
  { id: "parlante", tier: "mid", group: true, multi: true, img: "parlante.jpg", price: 87500,
    es: "Parlantito para entrenar al aire libre", en: "Portable speaker for outdoor workouts",
    noteEs: "JBL Go 5 para entrenar con mis amigas 🎶 Pero para, para, para: no me hago la fifi, ¡regalame el que venga mientras no chille! Andá al chino si querés 😂", noteEn: "JBL Go 5 for training with my friends 🎶 But hold on: I'm not fancy, any speaker works as long as it doesn't screech! 😂",
    url: ML + "/parlante-portable-jbl-go-5-bluetooth-48w-pro-sound-auracast-negro/p/MLA67497923" },
  { id: "short", tier: "mini", img: "short.jpg", price: 18500,
    es: "Short biker para el gym", en: "Gym biker shorts",
    noteEs: "Aesthetic, sin marca · blanco, negro, celeste o beige · talle M o L", noteEn: "Aesthetic, any brand · white, black, light blue or beige · size M or L",
    url: ML + "/short-deportivo-biker-mujer-liso-gym-yoga/up/MLAU5158360732",
    inspo: PIN("aesthetic gym outfit women beige white black light blue") },
  { id: "isadora", tier: "mid", group: true, multi: true, img: "isadora.jpg", price: 70200,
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
  { id: "freidora", tier: "dream", group: true, multi: true, img: "freidora.jpg", price: 112300,
    es: "Freidora de aire", en: "Air fryer",
    noteEs: "Cecotec 6,5 L digital (la famosa airfiasher 😂). Prometo invitarte las primeras papas, palabra de cumpleañera 🍟", noteEn: "Cecotec 6.5 L digital. I promise you get the first fries, birthday-girl's word 🍟",
    url: ML + "/freidora-de-aire-sin-aceite-cecotec-cecofry-fantastik-6500-inox-1700w-65l-12-menus-perfectcook-pantalla-tactil-temperatura-80-200c-acero-inoxidable/p/MLA53924845" },
  { id: "nb530", tier: "dream", group: true, multi: true, img: "nb530.jpg", price: 129900,
    es: "Zapas New Balance 530 blancas", en: "White New Balance 530 sneakers",
    noteEs: "O cualquier NB aesthetic blanca o beige · talle 36,5 👟 Con estas corro hacia mis sueños (bueno, camino, tampoco exageremos)", noteEn: "Or any aesthetic white/beige NB · size 36.5 (AR) / US 6.5 W 👟 To run towards my dreams (ok, walk, let's not exaggerate)",
    url: ML + "/nb-530-adultos-liso-ar/p/MLA29583559" },
  { id: "running", tier: "dream", group: true, multi: true, img: "adidas-run.jpg", price: 110000,
    es: "Zapas deportivas negras básicas", en: "Basic black running shoes",
    noteEs: "Nike o adidas, como estas Duramo · talle 36,5 🏃‍♀️ Porque entrenar con zapas rotas ya es deporte extremo (soy mitad caballo, necesito buenas patas 🐴🏹)", noteEn: "Nike or adidas, like these Duramo · size 36.5 (AR) / US 6.5 W 🏃‍♀️ Because training in broken shoes is an extreme sport (I'm half horse, I need good hooves 🐴🏹)",
    url: ML + "/zapatillas-adidas-running-duramo-rc2-mujer-negro-kk3209/up/MLAU3963290702" },
  { id: "joystick", tier: "dream", group: true, multi: true, img: "joystick.jpg", price: 200000,
    es: "Joystick PS5 DualSense Chroma Pearl", en: "PS5 DualSense controller · Chroma Pearl",
    noteEs: "Blanco perla cromado 🎮 Si me lo regalás, te dejo ganar una partida (una sola, no te agrandes)", noteEn: "Pearl white chrome 🎮 Gift it and I'll let you win one game (just one, don't get cocky)",
    url: ML + "/joystick-control-inalambrico-dualsense-ps5-chroma-pearl/up/MLAU3847672294" },
  { id: "dior", tier: "dream", group: true, multi: true, img: "dior.jpg", price: 249000,
    es: "Perfume Miss Dior Blooming Bouquet", en: "Miss Dior Blooming Bouquet perfume",
    noteEs: "EDT 50 ml (ok, me pasé 🙈). Si lo regalás vos solo/a, sos mi persona favorita por un año entero. Si hacen vaca, también 💐", noteEn: "EDT 50 ml (ok, I went big 🙈). Gift it solo and you're my favourite person for a whole year. Group gift works too 💐",
    url: ML + "/dior-miss-dior-blooming-bouquet-eau-de-toilette-50ml-floral-2023/p/MLA28860039" },
  { id: "trapecio", tier: "dream", group: true, multi: true, img: "trapecio.jpg", priceText: { es: "ver en su web", en: "see their site" },
    es: "Trapecio galvanizado de Delta Circus", en: "Galvanised trapeze by Delta Circus",
    noteEs: "Trapecio Profesional, barra galvanizada · hago dance trapeze: ¡es uno de mis sueños! 🤸‍♀️ Invitación de por vida a verme colgada (del trapecio, no de la luz). Los sagitario no le tenemos miedo a nada (salvo a la rutina)", noteEn: "Professional trapeze, galvanised bar · I do dance trapeze: a dream of mine! 🤸‍♀️ Lifetime invite to watch me hang around (literally). Sagittarians fear nothing (except routine)",
    url: "https://delta-circus.com/producto/trapecio-profesional/", linkEs: "Ver en Delta Circus", linkEn: "See at Delta Circus" },
  { id: "sierras", tier: "dream", group: true, multi: true, emoji: "⛰️", priceText: { es: "a elección", en: "your choice" },
    es: "Una escapada a las sierras de Córdoba", en: "A getaway to the Córdoba hills",
    noteEs: "Un finde, un día de río, ¡lo que sea con vista a las sierras! Yo pongo el mate y la buena onda, vos el auto 😇 Una sagitario sin aventura se marchita 🏹", noteEn: "A weekend, a river day, anything with a mountain view! I bring mate and good vibes, you bring the car 😇 A Sagittarius without adventures withers 🏹" },
];

const QUIZ = {"es": [{"q": "¿Dónde nació Aldi?", "o": ["Salta 🏔️", "Córdoba", "Mendoza", "Buenos Aires"], "f": "¡Salteña de pura cepa, pue! 🏔️"}, {"q": "¿Cuál es su comida favorita?", "o": ["Lasagna 🍝", "Sushi", "Asado", "Milanesa con puré"], "f": "Lasagna, siempre 🍝"}, {"q": "¿Qué es lo primero que hace a la mañana?", "o": ["Lavarse los dientes 🪥", "Tomar mate", "Chusmear Instagram", "Apagar 5 alarmas"], "f": "Se lava los dientes: no es cochina 😂🪥"}, {"q": "¿Qué toma en una fiesta?", "o": ["Gin tonic 🍸", "Fernet con coca", "Vino tinto", "Agüita (es fit)"], "f": "Gin tonic, obvio 🍸"}, {"q": "¿Cuál es su película favorita?", "o": ["Interstellar 🪐", "Titanic", "Shrek 2", "Mean Girls"], "f": "Interstellar 🪐 (llora con la escena de los videos, seguro)"}, {"q": "¿Qué no puede faltar en su fiesta?", "o": ["Bad Bunny 🐰", "Luis Miguel", "Taylor Swift", "Cuarteto de La Mona"], "f": "Bad Bunny: ella perrea sola 💃"}, {"q": "¿A qué le tiene miedo?", "o": ["Arañas, ratas y psicópatas 🕷️", "Los aviones", "Los payasos", "Al compromiso"], "f": "Arañas, ratas… y psicópatas 🕷️🐀"}, {"q": "¿Cuál es su mayor talento?", "o": ["La resiliencia 💪", "Cantar ópera", "Hacer malabares", "Dormir 14 horas"], "f": "Resiliencia: se cae y se levanta con glitter 💪✨"}, {"q": "¿Cuáles son sus emojis más usados?", "o": ["🤍🌸✨", "😂💀🔥", "👍🙏🙂", "🤡🫠🙃"], "f": "Corazón blanco, flor rosa y estrellitas 🤍🌸✨"}, {"q": "¿Qué haría con un millón de dólares?", "o": ["Llevar de viaje a sus amigos, su familia y a su mamá a la playa 🏖️", "Comprarse un yate", "Invertir todo en cripto", "Fundar un club de tortugas"], "f": "Llevaría a todos de viaje y a su mamá a la playa 🥹🏖️"}, {"q": "¿Cuántos años lleva programando?", "o": ["6 oficiales (pero desde chica) 💻", "2", "10 exactos", "0, es influencer"], "f": "6 años oficiales, pero programa desde chiquita 💻"}, {"q": "¿Cuál es su animal favorito?", "o": ["Las tortuguitas 🐢", "Los gatos", "Los perros", "Los caballos (es mitad centauro)"], "f": "¡Tortuguitas! 🐢💚"}], "en": [{"q": "Where was Aldi born?", "o": ["Salta 🏔️", "Córdoba", "Mendoza", "Buenos Aires"], "f": "A proud salteña! 🏔️"}, {"q": "What's her favourite food?", "o": ["Lasagna 🍝", "Sushi", "Asado", "Milanesa with mash"], "f": "Lasagna, always 🍝"}, {"q": "What's the first thing she does in the morning?", "o": ["Brush her teeth 🪥", "Drink mate", "Scroll Instagram", "Snooze 5 alarms"], "f": "Brushes her teeth: she's not gross 😂🪥"}, {"q": "What does she drink at a party?", "o": ["Gin & tonic 🍸", "Fernet & coke", "Red wine", "Water (she's fit)"], "f": "Gin & tonic, obviously 🍸"}, {"q": "What's her favourite movie?", "o": ["Interstellar 🪐", "Titanic", "Shrek 2", "Mean Girls"], "f": "Interstellar 🪐"}, {"q": "What can't be missing at her party?", "o": ["Bad Bunny 🐰", "Luis Miguel", "Taylor Swift", "Cuarteto (La Mona)"], "f": "Bad Bunny: she twerks alone 💃"}, {"q": "What is she afraid of?", "o": ["Spiders, rats and psychos 🕷️", "Planes", "Clowns", "Commitment"], "f": "Spiders, rats… and psychos 🕷️🐀"}, {"q": "What's her greatest talent?", "o": ["Resilience 💪", "Opera singing", "Juggling", "Sleeping 14 hours"], "f": "Resilience: falls down, gets up with glitter 💪✨"}, {"q": "Which emojis does she use the most?", "o": ["🤍🌸✨", "😂💀🔥", "👍🙏🙂", "🤡🫠🙃"], "f": "White heart, pink flower and sparkles 🤍🌸✨"}, {"q": "What would she do with a million dollars?", "o": ["Take her friends, family and her mum to the beach 🏖️", "Buy a yacht", "Put it all in crypto", "Start a turtle club"], "f": "She'd take everyone travelling and her mum to the beach 🥹🏖️"}, {"q": "How many years has she been coding?", "o": ["6 official (but since she was little) 💻", "2", "Exactly 10", "0, she's an influencer"], "f": "6 official years, but coding since she was little 💻"}, {"q": "What's her favourite animal?", "o": ["Little turtles 🐢", "Cats", "Dogs", "Horses (she's half centaur)"], "f": "Little turtles! 🐢💚"}]};   // la primera opción de cada pregunta es la correcta

const QUIZ_PRO = {"es": [{"q": "¿Qué signo es Aldi?", "o": ["Sagitario ♐", "Escorpio", "Leo", "Capricornio"], "f": ""}, {"q": "¿Qué día es su cumple?", "o": ["14 de diciembre 🎂", "13 de diciembre", "24 de diciembre", "1 de diciembre"], "f": ""}, {"q": "¿Cuántos cumple este año?", "o": ["27", "26", "28", "25 (eso dice ella)"], "f": ""}, {"q": "¿Dónde nació?", "o": ["Salta 🏔️", "Córdoba", "Jujuy", "Tucumán"], "f": ""}, {"q": "¿Qué deporte aéreo hace?", "o": ["Dance trapeze 🎪", "Tela", "Paracaidismo", "Parapente"], "f": ""}, {"q": "¿Qué celular tiene?", "o": ["iPhone 16 Pro 📱", "Samsung S24", "iPhone 11", "Un Nokia 1100"], "f": ""}, {"q": "¿Qué talle de zapatillas usa?", "o": ["36,5 👟", "38", "35", "40"], "f": ""}, {"q": "¿Qué café toma?", "o": ["Espresso tostado natural ☕", "Torrado, el más barato", "Café instantáneo", "No toma café"], "f": ""}, {"q": "¿Qué saborizante le pone al café?", "o": ["Chocolate blanco 🤍", "Caramelo", "Avellana", "Ninguno, es purista"], "f": ""}, {"q": "¿Cuál es su florería favorita?", "o": ["Amapolas Córdoba 💐", "La del semáforo", "Flores del Centro", "Una de Instagram random"], "f": ""}, {"q": "¿Qué marca de skincare le gusta?", "o": ["The Ordinary 🧴", "Nivea", "La Roche-Posay", "Jabón blanco y listo"], "f": ""}, {"q": "¿Qué perfume accesible le encanta?", "o": ["Isadora 🥥", "Paco Rabanne", "Avon", "Colonia Upa la la"], "f": ""}, {"q": "¿Cuál es su perfume soñado?", "o": ["Miss Dior 💐", "Chanel N°5", "CK One", "Axe"], "f": ""}, {"q": "¿Qué libros de esta lista YA tiene?", "o": ["Sapiens y Crónica de una muerte anunciada", "Homo Deus y El extranjero", "El ser y la nada", "Harry Potter completo"], "f": ""}, {"q": "¿Qué libro de Harari quiere?", "o": ["Homo Deus 📘", "Sapiens", "21 lecciones", "Nexus"], "f": ""}, {"q": "¿Qué filósofo quiere leer?", "o": ["Sartre (El ser y la nada) 🖤", "Nietzsche", "Platón", "Coelho"], "f": ""}, {"q": "¿A qué carnaval quiere ir?", "o": ["Río de Janeiro 🎭", "Gualeguaychú", "Venecia", "Oruro"], "f": ""}, {"q": "¿Cómo le gustan los piyamas?", "o": ["Cortos (odia los largos) 🩳", "Largos de franela", "Enteritos de unicornio", "Duerme con remera vieja"], "f": ""}, {"q": "¿De qué color quiere pintar el balcón?", "o": ["Gris 🎨", "Rosa", "Blanco", "Verde agua"], "f": ""}, {"q": "¿Qué planta quiere?", "o": ["Una Monstera 🌿", "Un cactus", "Un bonsái", "Un potus"], "f": ""}, {"q": "¿Qué colores le gustan para la ropa de gym?", "o": ["Blanco, negro, celeste o beige", "Flúo", "Rojo y amarillo", "Estampado de leopardo"], "f": ""}, {"q": "¿Qué talle de top usa?", "o": ["M", "XS", "XL", "L"], "f": ""}, {"q": "¿Qué talle de bata pidió?", "o": ["S o M", "XL", "XXL", "Única"], "f": ""}, {"q": "¿Cuándo es la fiesta?", "o": ["Domingo 13 a las 21 🪩", "Sábado 12 a las 22", "Lunes 14 al mediodía", "Viernes 11 a las 20"], "f": ""}, {"q": "¿Cuál es la temática de su cumple?", "o": ["Disco: Let's party! 🪩", "Hawaiana", "Años 20", "Halloween"], "f": ""}, {"q": "¿De qué color pidió la funda del celu?", "o": ["Lila 💜", "Negra", "Transparente", "Rosa"], "f": ""}, {"q": "¿Qué accesorio de pelo ama?", "o": ["Scrunchies 🎀", "Vinchas", "Hebillitas de los 90", "Gorras"], "f": ""}, {"q": "¿Cómo son las pantuflas que quiere?", "o": ["Blancas y abiertas adelante", "Con forma de dinosaurio", "Negras cerradas", "Ojotas"], "f": ""}, {"q": "¿Qué consola tiene?", "o": ["PlayStation 5 🎮", "Xbox", "Nintendo Switch", "Family Game"], "f": ""}, {"q": "¿Qué usa para ver el futuro?", "o": ["Tarot 🔮", "La borra del café", "Bola de cristal", "El pronóstico del clima"], "f": ""}, {"q": "¿De qué trabaja?", "o": ["Programadora 💻", "Contadora", "Influencer", "Chef"], "f": ""}, {"q": "¿Qué acaba de arrancar?", "o": ["Su propia empresa 🚀", "Un podcast", "Un curso de cerámica", "Una banda de cumbia"], "f": ""}, {"q": "¿Qué herramienta de chef quiere?", "o": ["Pinza de emplatar estilo Michelin 👩‍🍳", "Un soplete", "Una mandolina", "Un delantal de Masterchef"], "f": ""}, {"q": "¿Qué electrodoméstico pidió?", "o": ["Una freidora de aire (la airfiasher) 🍟", "Un microondas", "Una tostadora", "Un lavarropas"], "f": ""}, {"q": "¿Con quién entrena al aire libre?", "o": ["Con sus amigas 🏃‍♀️", "Sola, siempre", "Con un personal trainer", "Con su gato"], "f": ""}, {"q": "¿Qué perdió y necesita para yoga?", "o": ["Los bloques de yoga 🧱", "El mat", "Las ganas", "La paciencia"], "f": ""}, {"q": "¿Qué pidió para la cocina muerta de risa?", "o": ["Bolsas Ziploc 😂", "Un tupper", "Repasadores", "Un imán de heladera"], "f": ""}, {"q": "¿Qué limpiador facial pidió?", "o": ["Neutrogena 🫧", "Dove", "Cetaphil", "Detergente"], "f": ""}, {"q": "¿Qué perdió entre el cumple, el contrato y la empresa?", "o": ["Un riñón y medio 🫠", "El celular", "La cordura", "Las llaves"], "f": ""}, {"q": "¿Qué marca de zapas pidió (además de Nike/adidas)?", "o": ["New Balance 👟", "Converse", "Vans", "Topper"], "f": ""}, {"q": "¿Qué pidió para el gym además de ropa?", "o": ["Medias de algodón puro y una toallita", "Una pesa rusa", "Proteína", "Un cinturón de levantamiento"], "f": ""}, {"q": "¿Qué tipo de funda de almohada quiere?", "o": ["De seda o satén ✨", "De algodón con dibujitos", "De polar", "De Spiderman"], "f": ""}, {"q": "¿Qué le pidió a la gente para la vaquita?", "o": ["Plata para viajar ✈️", "Plata para un auto", "Para pagar el alquiler", "Para un tatuaje"], "f": ""}, {"q": "¿Cuál es su comida favorita?", "o": ["Lasagna 🍝", "Sushi", "Asado", "Empanadas salteñas"], "f": ""}, {"q": "¿Qué toma en una fiesta?", "o": ["Gin tonic 🍸", "Fernet", "Vino", "Cerveza"], "f": ""}, {"q": "¿Cuál es su película favorita?", "o": ["Interstellar 🪐", "Inception", "Titanic", "El Señor de los Anillos"], "f": ""}, {"q": "¿A qué le tiene miedo?", "o": ["Arañas, ratas y psicópatas 🕷️", "A la oscuridad", "A las alturas (hace trapecio, obvio que no)", "A los perros"], "f": ""}, {"q": "¿Cuáles son sus emojis favoritos?", "o": ["🤍🌸✨", "💀😂🔥", "❤️🥰😘", "👀🍿🤡"], "f": ""}, {"q": "¿Cuál es su animal favorito?", "o": ["Tortuguitas 🐢", "Pandas", "Delfines", "Gatos"], "f": ""}, {"q": "¿Qué haría con un millón de dólares?", "o": ["Llevar de viaje a amigos y familia, y a su mamá a la playa 🥹", "Comprarse una isla", "Guardarlo bajo el colchón", "Comprarse 1000 scrunchies"], "f": ""}], "en": [{"q": "What's Aldi's star sign?", "o": ["Sagittarius ♐", "Scorpio", "Leo", "Capricorn"], "f": ""}, {"q": "When is her birthday?", "o": ["December 14 🎂", "December 13", "December 24", "December 1"], "f": ""}, {"q": "How old is she turning?", "o": ["27", "26", "28", "25 (so she says)"], "f": ""}, {"q": "Where was she born?", "o": ["Salta 🏔️", "Córdoba", "Jujuy", "Tucumán"], "f": ""}, {"q": "What aerial sport does she do?", "o": ["Dance trapeze 🎪", "Aerial silks", "Skydiving", "Paragliding"], "f": ""}, {"q": "Which phone does she have?", "o": ["iPhone 16 Pro 📱", "Samsung S24", "iPhone 11", "A Nokia 1100"], "f": ""}, {"q": "What's her shoe size (AR)?", "o": ["36.5 👟", "38", "35", "40"], "f": ""}, {"q": "What coffee does she drink?", "o": ["Natural-roast espresso ☕", "Sugar-roasted 'torrado'", "Instant coffee", "She doesn't drink coffee"], "f": ""}, {"q": "Which syrup does she put in her coffee?", "o": ["White chocolate 🤍", "Caramel", "Hazelnut", "None, she's a purist"], "f": ""}, {"q": "What's her favourite flower shop?", "o": ["Amapolas Córdoba 💐", "The one at the traffic light", "Downtown Flowers", "A random Instagram one"], "f": ""}, {"q": "Which skincare brand does she like?", "o": ["The Ordinary 🧴", "Nivea", "La Roche-Posay", "Plain soap"], "f": ""}, {"q": "Which affordable perfume does she love?", "o": ["Isadora 🥥", "Paco Rabanne", "Avon", "Baby cologne"], "f": ""}, {"q": "What's her dream perfume?", "o": ["Miss Dior 💐", "Chanel No. 5", "CK One", "Axe"], "f": ""}, {"q": "Which books does she ALREADY own?", "o": ["Sapiens and Chronicle of a Death Foretold", "Homo Deus and The Stranger", "Being and Nothingness", "All of Harry Potter"], "f": ""}, {"q": "Which Harari book does she want?", "o": ["Homo Deus 📘", "Sapiens", "21 Lessons", "Nexus"], "f": ""}, {"q": "Which philosopher does she want to read?", "o": ["Sartre (Being and Nothingness) 🖤", "Nietzsche", "Plato", "Coelho"], "f": ""}, {"q": "Which carnival does she want to go to?", "o": ["Rio de Janeiro 🎭", "Gualeguaychú", "Venice", "Oruro"], "f": ""}, {"q": "How does she like her pyjamas?", "o": ["Short (she hates long ones) 🩳", "Long flannel", "Unicorn onesies", "An old T-shirt"], "f": ""}, {"q": "What colour does she want to paint the balcony?", "o": ["Grey 🎨", "Pink", "White", "Mint"], "f": ""}, {"q": "Which plant does she want?", "o": ["A Monstera 🌿", "A cactus", "A bonsai", "A pothos"], "f": ""}, {"q": "Which colours does she like for gym clothes?", "o": ["White, black, light blue or beige", "Neon", "Red and yellow", "Leopard print"], "f": ""}, {"q": "What top size does she wear?", "o": ["M", "XS", "XL", "L"], "f": ""}, {"q": "What bathrobe size did she ask for?", "o": ["S or M", "XL", "XXL", "One size"], "f": ""}, {"q": "When is the party?", "o": ["Sunday 13th at 9 PM 🪩", "Saturday 12th at 10 PM", "Monday 14th at noon", "Friday 11th at 8 PM"], "f": ""}, {"q": "What's the party theme?", "o": ["Disco: Let's party! 🪩", "Hawaiian", "Roaring 20s", "Halloween"], "f": ""}, {"q": "What colour phone case did she ask for?", "o": ["Lilac 💜", "Black", "Clear", "Pink"], "f": ""}, {"q": "Which hair accessory does she love?", "o": ["Scrunchies 🎀", "Headbands", "90s clips", "Caps"], "f": ""}, {"q": "What kind of slippers does she want?", "o": ["White and open-toe", "Dinosaur-shaped", "Black closed", "Flip-flops"], "f": ""}, {"q": "Which console does she have?", "o": ["PlayStation 5 🎮", "Xbox", "Nintendo Switch", "A 90s knock-off"], "f": ""}, {"q": "What does she use to see the future?", "o": ["Tarot 🔮", "Coffee grounds", "A crystal ball", "The weather forecast"], "f": ""}, {"q": "What does she do for a living?", "o": ["Developer 💻", "Accountant", "Influencer", "Chef"], "f": ""}, {"q": "What has she just started?", "o": ["Her own company 🚀", "A podcast", "A pottery course", "A cumbia band"], "f": ""}, {"q": "Which chef tool does she want?", "o": ["Michelin-style plating tweezers 👩‍🍳", "A blowtorch", "A mandoline", "A Masterchef apron"], "f": ""}, {"q": "Which appliance did she ask for?", "o": ["An air fryer 🍟", "A microwave", "A toaster", "A washing machine"], "f": ""}, {"q": "Who does she train outdoors with?", "o": ["With her girlfriends 🏃‍♀️", "Always alone", "With a personal trainer", "With her cat"], "f": ""}, {"q": "What did she lose and need for yoga?", "o": ["Her yoga blocks 🧱", "Her mat", "Her motivation", "Her patience"], "f": ""}, {"q": "What did she ask for the kitchen while laughing?", "o": ["Ziploc bags 😂", "A Tupperware", "Dish towels", "A fridge magnet"], "f": ""}, {"q": "Which face cleanser did she ask for?", "o": ["Neutrogena 🫧", "Dove", "Cetaphil", "Dish soap"], "f": ""}, {"q": "What did she lose between the party, the lease and the company?", "o": ["A kidney and a half 🫠", "Her phone", "Her sanity", "Her keys"], "f": ""}, {"q": "Which sneaker brand did she ask for (besides Nike/adidas)?", "o": ["New Balance 👟", "Converse", "Vans", "Topper"], "f": ""}, {"q": "What did she ask for the gym besides clothes?", "o": ["Pure cotton socks and a small towel", "A kettlebell", "Protein", "A lifting belt"], "f": ""}, {"q": "What kind of pillowcase does she want?", "o": ["Silk or satin ✨", "Cartoon cotton", "Fleece", "Spider-Man"], "f": ""}, {"q": "What did she ask for the travel fund?", "o": ["Money to travel ✈️", "Money for a car", "For the rent", "For a tattoo"], "f": ""}, {"q": "What's her favourite food?", "o": ["Lasagna 🍝", "Sushi", "Asado", "Salta empanadas"], "f": ""}, {"q": "What does she drink at a party?", "o": ["Gin & tonic 🍸", "Fernet", "Wine", "Beer"], "f": ""}, {"q": "What's her favourite movie?", "o": ["Interstellar 🪐", "Inception", "Titanic", "Lord of the Rings"], "f": ""}, {"q": "What is she afraid of?", "o": ["Spiders, rats and psychos 🕷️", "The dark", "Heights (she does trapeze, so no)", "Dogs"], "f": ""}, {"q": "What are her favourite emojis?", "o": ["🤍🌸✨", "💀😂🔥", "❤️🥰😘", "👀🍿🤡"], "f": ""}, {"q": "What's her favourite animal?", "o": ["Little turtles 🐢", "Pandas", "Dolphins", "Cats"], "f": ""}, {"q": "What would she do with a million dollars?", "o": ["Take friends and family travelling, and her mum to the beach 🥹", "Buy an island", "Hide it under the mattress", "Buy 1000 scrunchies"], "f": ""}]};

const T = {
  es: {
    kicker: "Wishlist de cumple", dow: "LUN", month: "DIC",
    intro: "Me pidieron una lista, así que acá va 🎀 Elegí lo que quieras, tocá <b>«¡Yo te lo regalo!»</b> y queda reservado para que nadie lo repita.",
    cKicker: "Para Aldi, con amor", cTitle: "Escribile una cartita 💌", cText: "Solo la lee Aldi (no aparece en la web). Completá lo que quieras:",
    cName: "Tu nombre", cHow: "¿Cómo nos conocimos?", cLike: "¿Qué te gusta de mí?", cWish: "Un deseo para mis 27",
    cHowPh: "Contame la historia, con todos los detalles vergonzosos 😂", cLikePh: "Podés exagerar, soy sagitario y me lo creo todo 🏹", cWishPh: "Que se cumpla todo lo que me desees ✨",
    cSend: "Enviar cartita 💌", cOk: "¡Cartita enviada! Aldi la va a leer con mucho amor 💖", cErr: "Escribí tu nombre y al menos una de las tres cosas 🙏",
    broke: "Che, la puta madre: entre mi cumple, renovar el contrato de la casa y mi nueva empresa perdí un riñón y medio 🫠 Maldito mundo cruel y capitalista. Así que si querés mandarme plata, acá tenés 👇",
    memeExp: "Expectativa", memeReal: "Realidad", memeExpTxt: "Yo en Río en Carnaval 🎭", memeRealTxt: "Yo tomando mate en el balcón (gris, recién pintado)", memeCap: "Ayudame a que gane la expectativa 🙏",
    cdBefore: "⏳ Faltan <b>{t}</b> para la fiesta 🪩", cdNow: "🪩 <b>¡ES HOY!</b> Estamos de fiesta", cdBday: "🎂 <b>¡Hoy cumplo 27!</b>", cdAfter: "💖 ¡Gracias por todo! Fue hermoso", cdUnits: ["d", "h", "min", "s"],
    agendar: "Agendar la fiesta 📅", gcal: "o agendala en Google Calendar", calTitle: "Cumple de Aldi 🪩 27", calDesc: "¡Let's party! Wishlist:",
    budget: "Tengo $", budgetPh: "tu presupuesto", noFit: "Con ese presupuesto no entra nada… ¡pero una cartita es gratis y vale oro! 💌",
    roulette: "No sé qué regalarle 😩", rouTitle: "Los astros eligieron por vos ♐", rouGo: "¡Este! Lo regalo 🎁", rouAgain: "Girar de nuevo 🎰", rouClose: "Cerrar", rouNone: "¡Ya reservaron todo! Sumate a la vaquita ✈️",
    prog: "Ya reservaron <b>{n}</b> de {t} regalos 🎁", progZero: "Todavía nadie reservó nada… ¡estrenala vos! 🎁",
    rSign: "Tu signo (opcional) ✨",
    signs: ["Aries ♈", "Tauro ♉", "Géminis ♊", "Cáncer ♋", "Leo ♌", "Virgo ♍", "Libra ♎", "Escorpio ♏", "Sagitario ♐", "Capricornio ♑", "Acuario ♒", "Piscis ♓"],
    compat: ["Fuego + fuego = fiesta asegurada 🔥", "Seguro elegiste algo rico y de calidad. Gracias por tu buen gusto 🐂", "Dudaste entre cinco regalos, pero elegiste bien 👯", "Me vas a hacer llorar con la dedicatoria, lo sé 🦀", "Regalo con estilo, como vos 🦁✨", "Seguro elegiste lo más práctico. Te quiero igual 🌾", "Lo pensaste tres días, pero quedó divino ⚖️", "Intenso pero funciona 🦂", "¡Sagitario con sagitario! Nos vamos de viaje YA ✈️", "Regalo responsable y con presupuesto. Respeto 🐐", "Seguro es el regalo más original de la lista 🌊", "Lo elegiste con el corazón, y se nota 🐟"],
    compatTitle: "{s} + Sagitario ♐",
    afterHint: "¡Seguí tocando mis bolas! Ya casi… 👀", ballHint: "🪩 Psst… tocá mis bolas 27 veces (la disco, mal pensado/a) 👀", afterOn: "🪩 MODO AFTER ACTIVADO", afterExit: "Salir del after 🌙",
    tKicker: "Para la fiesta", tTitle: "Pedí un tema 🎶", tText: "Aldi arma la playlist con lo que pidan. Prohibido el reggaetón triste (mentira, vale todo).", tSong: "Tema", tArtist: "Artista o link", tName: "Tu nombre (opcional)", tSend: "Mandar tema 🎧", tOk: "¡Tema anotado! Preparate para bailarlo 💃", tErr: "Escribí el nombre del tema 🙏",
    dev: "Página hecha a mano por una programadora con 6 años de experiencia y futura founder de renombre 💻✨ · Certificada en armar wishlists a las 3 AM · Campeona mundial de mate amargo · Debuggea con tarot 🔮 · Su código no tiene bugs, tiene features sorpresa · Sagitario (eso explica todo) 🏹",
    joinGroup: "Me sumo a la vaca (o lo regalo solo/a) 🐄", groupCount: (n) => n === 1 ? "🐄 1 persona se sumó a la vaca" : "🐄 " + n + " personas se sumaron a la vaca", groupHint: "🐄 Regalo grupal… o individual si te da la nafta ⛽😂", mineGroup: "Te sumaste a la vaca 🐄",
    vqPct: "Ya juntamos el <b>{p}%</b> del viaje ✈️", vqZero: "Vamos 0%… ¡estrená la vaquita! 🐄",
    lettersN: (n) => n === 1 ? "💌 Ya me escribió 1 persona" : "💌 Ya me escribieron " + n + " cartitas", lettersZero: "💌 Todavía nadie me escribió… ¡estrenala vos!",
    sing: "Cantame el feliz cumple 🎂", singing: "🎶 Feliz cumpleaños, Aldi… 🎶",
    bdayBanner: "🎂 ¡HOY CUMPLE ALDI! 🎂",
    qzPro: "Modo experto en Aldi: 50 preguntas 🔥",
    qzProLevels: [[100, "🧬 Sabés más de Aldi que Aldi", "50 de 50. ¿Sos su clon? ¿Su diario íntimo? Merecés un gin tonic doble 🍸🍸"], [85, "🏆 Doctorado en Aldi", "Nivel experto real. Te ganaste un abrazo de oso en la fiesta 🐻"], [70, "💖 Mejor amistad certificada", "Me conocés muchísimo, te quiero 🤍"], [50, "😎 Amistad de la vida", "Aprobado, pero te falta leer la wishlist con más atención 👀"], [25, "😅 Conocidos de la facu", "Leé la lista de nuevo y volvé a intentarlo 📚"], [0, "🤨 ¿Entraste por error?", "Igual te espero en la fiesta, así nos conocemos 😂"]],
    qzKicker: "Ponete a prueba", qzTitle: "¿Cuánto conocés a Aldi? 🧠", qzText: "Modo normal (12) o modo experto (50). Sin googlear (igual no está en Google 😂)", qzStart: "¡Empezar! 🚀", qzNext: "Siguiente →", qzOf: "Pregunta {i} de {n}", qzRight: "¡Bien! ✅", qzWrong: "¡Nooo! ❌", qzAgain: "Jugar de nuevo 🔁", qzScore: "Sacaste <b>{s}</b> de {n}",
    qzLevels: [[12, "🏆 Alma gemela sagitaria", "¡Sabés TODO! Te ganaste un gin tonic invitado por Aldi 🍸"], [9, "💖 Mejor amistad certificada", "Me conocés de memoria. Te quiero 🤍"], [6, "😎 Amistad de la vida", "Bien, pero te falta chusmear un poquito más 👀"], [3, "😅 Conocidos de la facu", "Venite a la fiesta y nos ponemos al día 🪩"], [0, "🤨 ¿Nos conocemos?", "Igual te espero en la fiesta, así arreglamos esto 😂"]],
    sagi: "♐ Sagitario de pura cepa: viajera, sincericida y con la valija siempre a medio hacer 🏹",
    thxKicker: "Le vas a regalar", skip: "Ver mi cartita 💌", thxClose: "¡De nada, Aldi! 💖", horoTitle: "Tu horóscopo por regalarle a una sagitario",
    letter: "<p>¡Graciaaas! 💖</p><p>De verdad, gracias por tomarte el tiempo de elegir algo para mí. Lo que más me importa es que estés festejando mis 27 conmigo; lo demás es la frutilla del postre (bueno, el regalo, bah).</p><p>Como buena sagitario te lo digo sin filtro: sos lo más. Nos vemos para bailar hasta que la bola disco diga basta 🪩</p><p class=\"sign\">Te quiero mucho,<br>Aldi 🏹</p>",
    horo: ["Mercurio entra en tu casa del buen gusto: elegiste muy bien ✨", "Los astros dicen que este año te va bárbaro (karma de buen regalo) 🌟", "Venus aprueba tu regalo. Aldi también 💅", "Se viene un viaje en tu futuro… probablemente con Aldi ✈️", "Tu suerte sube 27 puntos. ¿Coincidencia? No creo 🔮", "Júpiter, regente de Sagitario, te debe una 🪐"],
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
    nyText: "Soy sagitario: viajar no es un hobby, es mi signo 🏹 Si preferís sumar plata en vez de un regalo, ¡cualquier monto ayuda a que Aldi se vaya de viaje! Estos son mis destinos soñados (todavía no sé cuál va a ser 🙈):",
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
    cKicker: "For Aldi, with love", cTitle: "Write her a little letter 💌", cText: "Only Aldi reads it (it never shows on the page). Fill in whatever you like:",
    cName: "Your name", cHow: "How did we meet?", cLike: "What do you like about me?", cWish: "A wish for my 27th",
    cHowPh: "Tell me the story, embarrassing details included 😂", cLikePh: "Feel free to exaggerate, I'm a Sagittarius, I'll believe it all 🏹", cWishPh: "May everything you wish me come true ✨",
    cSend: "Send letter 💌", cOk: "Letter sent! Aldi will read it with lots of love 💖", cErr: "Add your name and at least one of the three 🙏",
    broke: "Ugh, honestly: between my birthday, renewing my lease and my new company, I've lost a kidney and a half 🫠 Cruel capitalist world. So if you feel like sending money, here you go 👇",
    memeExp: "Expectation", memeReal: "Reality", memeExpTxt: "Me at Rio Carnival 🎭", memeRealTxt: "Me drinking mate on my (freshly grey) balcony", memeCap: "Help expectation win 🙏",
    cdBefore: "⏳ <b>{t}</b> to go until the party 🪩", cdNow: "🪩 <b>IT'S TODAY!</b> We're partying", cdBday: "🎂 <b>I'm 27 today!</b>", cdAfter: "💖 Thank you for everything! It was beautiful", cdUnits: ["d", "h", "min", "s"],
    agendar: "Add the party to your calendar 📅", gcal: "or add it to Google Calendar", calTitle: "Aldi's birthday 🪩 27", calDesc: "Let's party! Wishlist:",
    budget: "I have $", budgetPh: "your budget (ARS)", noFit: "Nothing fits that budget… but a letter is free and priceless! 💌",
    roulette: "No idea what to get her 😩", rouTitle: "The stars picked for you ♐", rouGo: "This one! I'll gift it 🎁", rouAgain: "Spin again 🎰", rouClose: "Close", rouNone: "Everything's taken! Chip in to the travel fund ✈️",
    prog: "<b>{n}</b> of {t} gifts already reserved 🎁", progZero: "Nobody has reserved anything yet… be the first! 🎁",
    rSign: "Your star sign (optional) ✨",
    signs: ["Aries ♈", "Taurus ♉", "Gemini ♊", "Cancer ♋", "Leo ♌", "Virgo ♍", "Libra ♎", "Scorpio ♏", "Sagittarius ♐", "Capricorn ♑", "Aquarius ♒", "Pisces ♓"],
    compat: ["Fire + fire = guaranteed party 🔥", "You surely picked something tasty and high quality. Thanks for your good taste 🐂", "You hesitated between five gifts, but chose well 👯", "Your card will make me cry, I know it 🦀", "A gift with style, just like you 🦁✨", "You surely picked the most practical thing. Love you anyway 🌾", "You thought about it for three days, but it's gorgeous ⚖️", "Intense, but it works 🦂", "Sagittarius + Sagittarius! Let's go travelling NOW ✈️", "A responsible, on-budget gift. Respect 🐐", "Surely the most original gift on the list 🌊", "You picked it with your heart, and it shows 🐟"],
    compatTitle: "{s} + Sagittarius ♐",
    afterHint: "Keep touching my balls! Almost there… 👀", ballHint: "🪩 Psst… touch my balls 27 times (the disco one, dirty mind) 👀", afterOn: "🪩 AFTER-PARTY MODE ON", afterExit: "Leave the after-party 🌙",
    tKicker: "For the party", tTitle: "Request a song 🎶", tText: "Aldi builds the playlist from your requests. Sad reggaeton is banned (just kidding, anything goes).", tSong: "Song", tArtist: "Artist or link", tName: "Your name (optional)", tSend: "Send song 🎧", tOk: "Song added! Get ready to dance 💃", tErr: "Write the song name 🙏",
    dev: "Hand-coded by a developer with 6 years of experience and a future renowned founder 💻✨ · Certified in building wishlists at 3 AM · World mate-drinking champion · Debugs with tarot 🔮 · Her code has no bugs, only surprise features · Sagittarius (that explains everything) 🏹",
    joinGroup: "Chip in (or gift it solo) 🐄", groupCount: (n) => n === 1 ? "🐄 1 person chipped in" : "🐄 " + n + " people chipped in", groupHint: "🐄 Group gift… or solo if your wallet can handle it ⛽😂", mineGroup: "You chipped in 🐄",
    vqPct: "We've raised <b>{p}%</b> of the trip ✈️", vqZero: "We're at 0%… be the first to chip in! 🐄",
    lettersN: (n) => n === 1 ? "💌 1 person already wrote to me" : "💌 " + n + " letters so far", lettersZero: "💌 Nobody has written yet… be the first!",
    sing: "Sing me happy birthday 🎂", singing: "🎶 Happy birthday, Aldi… 🎶",
    bdayBanner: "🎂 IT'S ALDI'S BIRTHDAY TODAY! 🎂",
    qzPro: "Aldi expert mode: 50 questions 🔥",
    qzProLevels: [[100, "🧬 You know more about Aldi than Aldi", "50 out of 50. Are you her clone? Her diary? You deserve a double gin & tonic 🍸🍸"], [85, "🏆 PhD in Aldi", "Real expert level. You've earned a bear hug at the party 🐻"], [70, "💖 Certified best friend", "You know me so well, love you 🤍"], [50, "😎 Friend for life", "Passed, but read the wishlist more carefully 👀"], [25, "😅 Uni acquaintances", "Read the list again and retry 📚"], [0, "🤨 Did you get here by mistake?", "See you at the party anyway, we'll get to know each other 😂"]],
    qzKicker: "Test yourself", qzTitle: "How well do you know Aldi? 🧠", qzText: "Normal mode (12) or expert mode (50). No googling (it's not on Google anyway 😂)", qzStart: "Start! 🚀", qzNext: "Next →", qzOf: "Question {i} of {n}", qzRight: "Nice! ✅", qzWrong: "Nooo! ❌", qzAgain: "Play again 🔁", qzScore: "You got <b>{s}</b> out of {n}",
    qzLevels: [[12, "🏆 Sagittarius soulmate", "You know EVERYTHING! Aldi owes you a gin & tonic 🍸"], [9, "💖 Certified best friend", "You know me by heart. Love you 🤍"], [6, "😎 Friend for life", "Good, but you need to snoop a little more 👀"], [3, "😅 Uni acquaintances", "Come to the party and we'll catch up 🪩"], [0, "🤨 Do we know each other?", "See you at the party anyway, we'll fix this 😂"]],
    sagi: "♐ Sagittarius through and through: wanderer, brutally honest and always half-packed 🏹",
    thxKicker: "You're gifting", skip: "See my letter 💌", thxClose: "You're welcome, Aldi! 💖", horoTitle: "Your horoscope for gifting a Sagittarius",
    letter: "<p>Thank youuu! 💖</p><p>Really, thanks for taking the time to pick something for me. What matters most is having you there for my 27th; the rest is the cherry on top (well, the gift).</p><p>As a proper Sagittarius I'll say it with no filter: you're the best. See you on the dance floor until the disco ball gives up 🪩</p><p class=\"sign\">Lots of love,<br>Aldi 🏹</p>",
    horo: ["Mercury enters your house of good taste: great pick ✨", "The stars say this year goes great for you (good-gift karma) 🌟", "Venus approves your gift. So does Aldi 💅", "A trip is in your future… probably with Aldi ✈️", "Your luck goes up 27 points. Coincidence? I think not 🔮", "Jupiter, ruler of Sagittarius, owes you one 🪐"],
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
    nyText: "I'm a Sagittarius: travelling isn't a hobby, it's my star sign 🏹 If you'd rather chip in instead of a gift, any amount helps Aldi travel! These are my dream destinations (still deciding 🙈):",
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
  if (p && (p.action === "letter" || p.action === "song")) return { ok: true, items: {} };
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
  try { const d = await api(); counts = d.items || {}; extras.letters = d.letters ?? null; extras.vaquita = d.vaquita ?? null; render(); } catch (e) { console.warn(e); }
}

/* ---------- render ---------- */
function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { const v = T[lang][el.dataset.i18n]; if (typeof v === "string") el.innerHTML = v; });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { const v = T[lang][el.dataset.i18nPh]; if (typeof v === "string") el.placeholder = v; });
  const sel = $("#rSign");
  if (sel) { const v = sel.value || localStorage.getItem("wl_sign") || ""; sel.innerHTML = `<option value="">—</option>` + T[lang].signs.map((n, i) => `<option value="${i}">${n}</option>`).join(""); sel.value = v; }
  const g = $("#gcal");
  if (g) g.href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(t("calTitle")) + "&dates=20261214T000000Z/20261214T060000Z&details=" + encodeURIComponent(t("calDesc") + " https://www.aldicorrea.com/wishlist/");
  if (typeof tick === "function") tick();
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
    stamp = `<span class="stamp mine">${item.group ? t("mineGroup") : t("mine")}</span>`;
    extra = `<button class="release" data-release="${item.id}">${t("release")}</button>`;
  } else if (taken) {
    stamp = `<span class="stamp">${t("taken")}</span>`;
  } else {
    giveBtn = `<button class="btn btn-pink" data-give="${item.id}">${item.group ? t("joinGroup") : item.multi && n ? t("multiGive") : t("give")}</button>`;
  }
  if (item.multi && n) extra = `<span class="multi-count">${item.group ? t("groupCount")(n) : t("multiCount")(n)}</span>` + extra;
  if (item.group && !n && !isMine) extra = `<span class="multi-count group-hint">${t("groupHint")}</span>` + extra;

  return `<article class="card ${taken && !isMine ? "taken" : ""}" data-tier="${item.tier}">
    <div class="ph ${item.img ? "" : "art"}">${ph}<span class="tier ${item.tier}">${tierLabel}</span>${stamp}</div>
    <div class="body">
      <h3>${name}</h3>
      <p class="note">${note}</p>
      ${item.inspo ? `<span class="links-extra"><a href="${item.inspo}" target="_blank" rel="noopener">📌 ${t("inspo")}</a></span>` : ""}
      ${extra}
      <div class="price">${price}</div>
      <div class="actions">
        ${item.url ? `<a class="btn btn-ghost" href="${item.url}"${item.url[0] === "#" ? "" : ' target="_blank" rel="noopener"'}>${linkLabel}</a>` : ""}
        ${giveBtn}
      </div>
    </div>
  </article>`;
}

let budget = 0;
const extras = { letters: null, vaquita: null };
const fits = (it) => !budget || (it.price ? it.price <= budget : it.tier !== "dream");
const available = (it) => (it.multi || !(counts[it.id] > 0)) && !mine.has(it.id);

function render() {
  const grid = $("#grid");
  const show = (it) => (filter === "all" || it.tier === filter) && fits(it);
  // available first, then taken — inside each tier keep the price order
  const list = ITEMS.filter(show).sort((a, b) => {
    const ta = !a.multi && counts[a.id] > 0 && !mine.has(a.id), tb = !b.multi && counts[b.id] > 0 && !mine.has(b.id);
    const tier = { mini: 0, mid: 1, dream: 2 };
    const val = (i) => i.price ?? (i.tier === "dream" ? 1e9 : 0);   // experiences: first among mimitos, last among dreams
    return ta - tb || tier[a.tier] - tier[b.tier] || val(a) - val(b);
  });
  grid.innerHTML = list.length ? list.map(card).join("") : `<p class="no-fit">${t("noFit")}</p>`;
  const done = ITEMS.filter((i) => counts[i.id] > 0).length;
  $("#progBar").style.width = Math.max(2, (done / ITEMS.length) * 100) + "%";
  const vq = $("#vqTxt");
  if (vq) {
    const p = extras.vaquita;
    $("#vqBox").hidden = p === null;
    if (p !== null) { $("#vqBar").style.width = Math.max(2, p) + "%"; $(".cow-run").style.left = Math.max(2, p) + "%"; vq.innerHTML = p ? t("vqPct").replace("{p}", p) : t("vqZero"); }
  }
  const lc = $("#lettersCount");
  if (lc) { const n = extras.letters; lc.hidden = n === null; if (n !== null) lc.textContent = n ? t("lettersN")(n) : t("lettersZero"); }
  $("#progTxt").innerHTML = done ? t("prog").replace("{n}", done).replace("{t}", ITEMS.length) : t("progZero");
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
    const sign = $("#rSign").value; localStorage.setItem("wl_sign", sign);
    mine.add(current.id); saveMine();
    dlg.close(); render(); celebrate(current, sign);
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
  if (lb) { lang = lb.dataset.lang; localStorage.setItem("wl_lang", lang); applyI18n(); render(); quizView(); }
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

function celebrate(item, sign) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = T[lang], horo = L.horo[Math.floor(Math.random() * L.horo.length)];
  const ov = document.createElement("div");
  ov.className = "party-ov";
  ov.innerHTML = `<canvas></canvas><div class="words" aria-hidden="true"></div>
    <div class="cow" aria-hidden="true"><span class="halo"></span><span class="cape"></span><span class="moo">🐄</span></div>
    <button type="button" class="skip">${L.skip}</button>
    <div class="thx" role="dialog" aria-modal="true" aria-labelledby="thxT" hidden>
      <p class="kicker">${L.thxKicker}</p><h3 id="thxT">${item[lang]}</h3>
      <div class="letter">${L.letter}</div>
      ${sign !== undefined && sign !== "" ? `<div class="horo compat"><b>${L.compatTitle.replace("{s}", L.signs[sign])}</b><span>${L.compat[sign]}</span></div>` : ""}
      <div class="horo"><b>♐ ${L.horoTitle}</b><span>${horo}</span></div>
      <button type="button" class="btn btn-pink close">${L.thxClose}</button>
    </div>`;
  document.body.appendChild(ov);
  let alive = true, shown = false;
  const thx = ov.querySelector(".thx");
  const showLetter = () => {
    if (shown) return; shown = true;
    ov.querySelector(".skip").remove(); thx.hidden = false; ov.classList.add("letter-on");
    setTimeout(() => thx.querySelector(".close").focus(), 60);
  };
  const close = () => { alive = false; ov.classList.add("bye"); setTimeout(() => ov.remove(), 350); };
  thx.querySelector(".close").onclick = close;
  ov.querySelector(".skip").onclick = showLetter;
  document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { shown ? close() : showLetter(); if (shown && !alive) document.removeEventListener("keydown", esc); } });
  if (calm) { ov.querySelector(".cow").remove(); showLetter(); return; }
  setTimeout(showLetter, 5600);
  confetti();

  // "gracias" en muchos idiomas
  const words = ["¡Gracias!", "Thank you!", "Merci !", "Grazie!", "Obrigada!", "Danke!", "ありがとう", "감사합니다", "Спасибо!", "شكراً", "谢谢", "תודה", "Ευχαριστώ", "Tack!", "Dank je!", "Kiitos!", "Dziękuję!", "Gràcies!", "Asante!", "Mahalo!", "Teşekkürler!", "धन्यवाद", "Aguyje!", "Eskerrik asko!"];
  const wbox = ov.querySelector(".words");
  words.sort(() => Math.random() - 0.5).forEach((w, i) => {
    const el = document.createElement("span");
    el.textContent = w;
    el.style.cssText = `left:${4 + Math.random() * 82}%;top:${12 + Math.random() * 70}%;font-size:${18 + Math.random() * 22}px;animation-delay:${i * 0.2}s;--r:${-12 + Math.random() * 24}deg;color:${["#ffd1e3", "#fff", "#e9dcff", "#ffe08a", "#bfeaff"][i % 5]}`;
    wbox.appendChild(el);
  });

  // estela mágica de la vaquita
  const cow = ov.querySelector(".cow");
  const trail = setInterval(() => {
    if (!alive || shown) return clearInterval(trail);
    const r = cow.getBoundingClientRect();
    if (r.right < 0 || r.left > innerWidth) return;
    for (let k = 0; k < 2; k++) {
      const sp = document.createElement("i");
      sp.className = "trail";
      sp.textContent = ["✨", "⭐", "💖", "🌈", "✨", "💫"][Math.floor(Math.random() * 6)];
      sp.style.left = r.left + r.width * 0.15 + (Math.random() * 20 - 10) + "px";
      sp.style.top = r.top + r.height * (0.3 + Math.random() * 0.4) + "px";
      ov.appendChild(sp);
      setTimeout(() => sp.remove(), 1400);
    }
  }, 70);

  // muchos fuegos artificiales
  const cv = ov.querySelector("canvas"), cx = cv.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  size(); addEventListener("resize", size);
  const cols = ["#f04a86", "#ffd1e3", "#b79be6", "#ffffff", "#ffe08a", "#7fd6ff", "#9dffb0"];
  let parts = [], rockets = [], t0 = performance.now(), next = 0;
  const launch = () => rockets.push({ x: (0.08 + Math.random() * 0.84) * cv.width, y: cv.height, vy: -(10 + Math.random() * 5) * dpr, ty: (0.08 + Math.random() * 0.42) * cv.height, c: cols[Math.floor(Math.random() * cols.length)] });
  const boom = (r) => {
    const n = 80 + Math.floor(Math.random() * 50), ring = Math.random() < 0.35, c2 = cols[Math.floor(Math.random() * cols.length)];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, v = (ring ? 4.5 : 1.5 + Math.random() * 5) * dpr;
      parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, d: 0.009 + Math.random() * 0.008, c: Math.random() < 0.2 ? "#fff" : i % 2 ? r.c : c2 });
    }
  };
  for (let i = 0; i < 4; i++) launch();
  (function frame(now) {
    if (!alive) return removeEventListener("resize", size);
    const el = now - t0;
    if (el < 9000 && now > next) { launch(); if (Math.random() < 0.5) launch(); next = now + (shown ? 500 : 140) + Math.random() * 200; }
    cx.globalCompositeOperation = "destination-out"; cx.fillStyle = "rgba(0,0,0,.2)"; cx.fillRect(0, 0, cv.width, cv.height);
    cx.globalCompositeOperation = "lighter";
    rockets = rockets.filter((r) => { r.y += r.vy; r.vy *= 0.985; cx.fillStyle = r.c; cx.fillRect(r.x - 1.5 * dpr, r.y, 3 * dpr, 9 * dpr); if (r.y <= r.ty) { boom(r); return false; } return true; });
    parts = parts.filter((p) => { p.x += p.vx; p.y += p.vy; p.vy += 0.045 * dpr; p.vx *= 0.986; p.vy *= 0.986; p.life -= p.d; if (p.life <= 0) return false; cx.globalAlpha = p.life; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.3 * dpr, 0, 7); cx.fill(); cx.globalAlpha = 1; return true; });
    if (el < 12000 || parts.length) requestAnimationFrame(frame); else cx.clearRect(0, 0, cv.width, cv.height);
  })(t0);
}

function sparkles() {
  const box = $(".sparkles"); let html = "";
  for (let i = 0; i < 28; i++) {
    const cls = i % 7 === 0 ? "bk" : i % 4 === 0 ? "pk" : "";
    html += `<i class="${cls}" style="--s:${10 + Math.random() * 22}px;--d:${3 + Math.random() * 4}s;--dl:${-Math.random() * 5}s;left:${Math.random() * 100}%;top:${Math.random() * 100}%"></i>`;
  }
  box.innerHTML = html;
}

$("#cartaForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, v = (n) => f.elements[n].value.trim();
  const body = { action: "letter", id: "carta", token, name: v("name"), how: v("how"), like: v("like"), wish: v("wish") };
  const err = $("#cErr");
  if (!body.name || !(body.how || body.like || body.wish)) { err.textContent = t("cErr"); err.hidden = false; return; }
  err.hidden = true;
  const btn = f.querySelector("button[type=submit]"); btn.disabled = true;
  try {
    const d = await api(body);
    if (!d.ok) throw new Error(d.error);
    localStorage.setItem("wl_name", body.name);
    f.reset(); f.elements.name.value = body.name;
    toast(t("cOk")); confetti();
  } catch { err.textContent = t("errNet"); err.hidden = false; }
  finally { btn.disabled = false; }
});
if ($("#cartaForm")) $("#cartaForm").elements.name.value = localStorage.getItem("wl_name") || "";

/* ---------- cuenta regresiva ---------- */
const PARTY = Date.parse("2026-12-14T00:00:00Z");     // domingo 13, 21 h (Argentina)
const BDAY_END = Date.parse("2026-12-15T03:00:00Z");  // fin del lunes 14
function tick() {
  const el = $("#countdown"); if (!el) return;
  const now = Date.now();
  if (now < PARTY) {
    let x = Math.floor((PARTY - now) / 1000); const u = t("cdUnits");
    const d = Math.floor(x / 86400); x %= 86400; const hh = Math.floor(x / 3600); x %= 3600; const mm = Math.floor(x / 60), ss = x % 60;
    const parts = (d ? [`${d} ${u[0]}`] : []).concat([`${hh} ${u[1]}`, `${mm} ${u[2]}`, `${ss} ${u[3]}`]);
    el.innerHTML = t("cdBefore").replace("{t}", parts.join(" "));
  } else if (now < PARTY + 9 * 3600e3) el.innerHTML = t("cdNow");
  else if (now < BDAY_END) el.innerHTML = t("cdBday");
  else el.innerHTML = t("cdAfter");
}
setInterval(tick, 1000);

/* ---------- agendar ---------- */
$("#agendar").onclick = () => {
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//aldi27//wishlist//ES", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    "UID:aldi27-party@aldicorrea.com", "DTSTAMP:20261211T000000Z", "DTSTART:20261214T000000Z", "DTEND:20261214T060000Z",
    "SUMMARY:" + t("calTitle"), "DESCRIPTION:" + t("calDesc") + " https://www.aldicorrea.com/wishlist/",
    "BEGIN:VALARM", "TRIGGER:-PT3H", "ACTION:DISPLAY", "DESCRIPTION:" + t("calTitle"), "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "cumple-aldi-27.ics"; document.body.appendChild(a); a.click(); a.remove();
};

/* ---------- presupuesto ---------- */
$("#budget").addEventListener("input", (e) => { budget = Math.max(0, Number(e.target.value) || 0); render(); });

/* ---------- ruleta ---------- */
$("#roulette").onclick = () => {
  const pool = ITEMS.filter((i) => available(i) && fits(i));
  const ov = document.createElement("div");
  ov.className = "roul-ov";
  ov.innerHTML = `<div class="roul" role="dialog" aria-modal="true"><p class="kicker">🎰</p><div class="slot"><div class="pic"></div><h3></h3><p class="price"></p></div>
    <p class="verdict" hidden>${t("rouTitle")}</p>
    <div class="r-actions"><button type="button" class="btn btn-ghost again">${t("rouAgain")}</button><button type="button" class="btn btn-pink go" disabled>${t("rouGo")}</button></div>
    <button type="button" class="x" aria-label="${t("rouClose")}">✕</button></div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector(".x").onclick = close;
  ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
  if (!pool.length) { ov.querySelector(".slot h3").textContent = t("rouNone"); ov.querySelector(".r-actions").remove(); return; }
  let pick = null;
  const show = (it) => {
    ov.querySelector(".pic").innerHTML = it.img ? `<img src="img/${it.img}" alt="">` : `<span>${it.emoji}</span>`;
    ov.querySelector(".slot h3").textContent = it[lang];
    ov.querySelector(".price").textContent = it.price ? "$" + it.price.toLocaleString("es-AR") + (it.each ? " c/u" : "") : it.priceText[lang];
  };
  const spin = () => {
    const go = ov.querySelector(".go"), verdict = ov.querySelector(".verdict");
    go.disabled = true; verdict.hidden = true; ov.querySelector(".slot").classList.add("spinning");
    const final = pool[Math.floor(Math.random() * pool.length)];
    const steps = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 16;
    let k = 0;
    (function step() {
      if (k < steps) { show(pool[Math.floor(Math.random() * pool.length)]); k++; setTimeout(step, 40 + k * k * 1.1); }
      else { pick = final; show(final); ov.querySelector(".slot").classList.remove("spinning"); verdict.hidden = false; go.disabled = false; confetti(); }
    })();
  };
  ov.querySelector(".again").onclick = spin;
  ov.querySelector(".go").onclick = () => { close(); openReserve(pick.id); };
  spin();
};

/* ---------- modo after (tocá la bola 27 veces) ---------- */
let taps = 0, tapTimer;
const setAfter = (on) => {
  document.body.classList.toggle("after", on);
  window.discoBoost = on ? 4 : 1;
  $("#afterExit").hidden = !on;
  if (on) { toast(t("afterOn")); confetti(); }
};
$(".disco").addEventListener("click", () => {
  clearTimeout(tapTimer); tapTimer = setTimeout(() => (taps = 0), 4000);
  taps++;
  if (taps === 15) toast(t("afterHint"));
  if (taps >= 27) { taps = 0; setAfter(!document.body.classList.contains("after")); }
});
$("#afterExit").onclick = () => setAfter(false);

/* ---------- pedir un tema ---------- */
$("#temaForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, v = (n) => f.elements[n].value.trim();
  const body = { action: "song", id: "tema", token, name: v("name"), song: v("song"), artist: v("artist") };
  const err = $("#tErr");
  if (!body.song) { err.textContent = t("tErr"); err.hidden = false; return; }
  err.hidden = true;
  const btn = f.querySelector("button[type=submit]"); btn.disabled = true;
  try {
    const d = await api(body);
    if (!d.ok) throw new Error(d.error);
    if (body.name) localStorage.setItem("wl_name", body.name);
    f.elements.song.value = ""; f.elements.artist.value = "";
    toast(t("tOk")); confetti();
  } catch { err.textContent = t("errNet"); err.hidden = false; }
  finally { btn.disabled = false; }
});
$("#temaForm").elements.name.value = localStorage.getItem("wl_name") || "";

/* ---------- feliz cumple (cajita de música, melodía de dominio público) ---------- */
let singing = false;
$("#sing").onclick = () => {
  if (singing) return;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const ac = new AC(); singing = true;
  const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  const song = [["G4",.75],["G4",.25],["A4",1],["G4",1],["C5",1],["B4",2],
                ["G4",.75],["G4",.25],["A4",1],["G4",1],["D5",1],["C5",2],
                ["G4",.75],["G4",.25],["G5",1],["E5",1],["C5",1],["B4",1],["A4",2],
                ["F5",.75],["F5",.25],["E5",1],["C5",1],["D5",1],["C5",2.5]];
  const beat = 0.42; let tt = ac.currentTime + 0.1;
  const master = ac.createGain(); master.gain.value = 0.22; master.connect(ac.destination);
  song.forEach(([n, d]) => {
    [1, 2].forEach((h, i) => {                       // tono + armónico = cajita de música
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = i ? "sine" : "triangle"; o.frequency.value = N[n] * h;
      g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(i ? 0.25 : 1, tt + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, tt + d * beat + 0.6);
      o.connect(g); g.connect(master); o.start(tt); o.stop(tt + d * beat + 0.7);
    });
    tt += d * beat;
  });
  toast(t("singing")); confetti();
  const every = setInterval(confetti, 1600);
  setTimeout(() => { clearInterval(every); singing = false; ac.close(); }, (tt - ac.currentTime + 1) * 1000);
};

/* ---------- modo cumple (lunes 14) ---------- */
(function bday() {
  const now = Date.now(), start = Date.parse("2026-12-14T03:00:00Z"), end = Date.parse("2026-12-15T03:00:00Z");
  if (now < start || now >= end) return;
  document.body.classList.add("bday");
  const b = document.createElement("div"); b.className = "bday-banner"; b.setAttribute("data-i18n", "bdayBanner"); b.textContent = t("bdayBanner");
  document.body.prepend(b);
  const box = document.createElement("div"); box.className = "balloons"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="left:${Math.random() * 96}%;--d:${7 + Math.random() * 6}s;--dl:${-Math.random() * 10}s;--c:${["#f04a86","#b79be6","#ffd1e3","#ffe08a","#c9ccd6"][i % 5]}"></i>`).join("");
  document.body.appendChild(box);
  setTimeout(confetti, 800); setTimeout(confetti, 1800);
})();

/* ---------- quiz ---------- */
const quiz = { i: -1, score: 0, order: [], mode: "normal" };
const QZ = () => (quiz.mode === "pro" ? QUIZ_PRO : QUIZ);
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quizView() {
  const box = $("#quizBox"), n = QZ().es.length;
  if (quiz.i < 0) {
    box.innerHTML = `<div class="qz-modes"><button type="button" class="btn btn-pink" data-qz="start" data-mode="normal">${t("qzStart")}</button>
      <button type="button" class="btn btn-dark" data-qz="start" data-mode="pro">${t("qzPro")}</button></div>`;
  } else if (quiz.i >= n) {
    const pct = (quiz.score / n) * 100;
    const lv = t(quiz.mode === "pro" ? "qzProLevels" : "qzLevels").find(([min]) => pct >= (quiz.mode === "pro" ? min : (min / 12) * 100));
    box.innerHTML = `<div class="qz-result"><p class="qz-score">${t("qzScore").replace("{s}", quiz.score).replace("{n}", n)}</p><h3>${lv[1]}</h3><p>${lv[2]}</p>
      <div class="qz-modes"><button type="button" class="btn btn-ghost" data-qz="start" data-mode="${quiz.mode}">${t("qzAgain")}</button>
      <button type="button" class="btn btn-dark" data-qz="start" data-mode="${quiz.mode === "pro" ? "normal" : "pro"}">${quiz.mode === "pro" ? t("qzStart") : t("qzPro")}</button></div></div>`;
  } else {
    const q = QZ()[lang][quiz.i], opts = quiz.order[quiz.i];
    box.innerHTML = `<p class="qz-step">${t("qzOf").replace("{i}", quiz.i + 1).replace("{n}", n)}</p>
      <div class="qz-bar"><i style="width:${(quiz.i / n) * 100}%"></i></div>
      <h3 class="qz-q">${q.q}</h3>
      <div class="qz-opts">${opts.map((k) => `<button type="button" class="qz-opt" data-qz="pick" data-k="${k}">${q.o[k]}</button>`).join("")}</div>
      <p class="qz-fb" hidden></p>`;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-qz]"); if (!b) return;
  const act = b.dataset.qz;
  if (act === "start") {
    quiz.mode = b.dataset.mode || "normal"; quiz.i = 0; quiz.score = 0;
    quiz.order = QZ().es.map((q) => shuffle(q.o.map((_, k) => k))); quizView();
    $("#quiz").scrollIntoView({ behavior: "smooth", block: "start" }); return;
  }
  if (act === "next") { quiz.i++; quizView(); if (quiz.i >= QZ().es.length) { confetti(); if (quiz.score / QZ().es.length >= 0.75) setTimeout(confetti, 600); } return; }
  if (act === "pick") {
    const box = $("#quizBox"); if (box.querySelector(".qz-opt[disabled]")) return;
    const k = Number(b.dataset.k), ok = k === 0;
    if (ok) quiz.score++;
    box.querySelectorAll(".qz-opt").forEach((o) => { o.disabled = true; if (o.dataset.k === "0") o.classList.add("right"); });
    if (!ok) b.classList.add("wrong");
    const fb = box.querySelector(".qz-fb"); fb.hidden = false;
    fb.innerHTML = `<b>${ok ? t("qzRight") : t("qzWrong")}</b> ${QZ()[lang][quiz.i].f || (ok ? "" : "→ " + QZ()[lang][quiz.i].o[0])} <button type="button" class="btn btn-pink" data-qz="next">${t("qzNext")}</button>`;
    if (ok) confetti();
  }
});
quizView();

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
