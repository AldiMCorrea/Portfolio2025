// ─── Todo lo que Cele puede querer cambiar está en este archivo ───
const CONTACTO = {
  instagram: "cele_lopez1",
  whatsapp: "5493874625930", // Si se deja vacío, los pedidos van por Instagram.
};

// Poner en false cuando termine la temporada de fin de año.
const MOSTRAR_FIN_DE_ANIO = true;

const LECTURAS = [
  { id: "general", nombre: "Tirada general", carta: "La Rueda", numero: "X", arte: "rueda", precio: 5000,
    preguntas: ["Amor", "Trabajo", "Dinero", "Espiritualidad", "Consejo"] },
  { id: "vincular", nombre: "Tirada vincular", bajada: "Pareja actual", carta: "Los Enamorados", numero: "VI", arte: "enamorados", precio: 6000,
    preguntas: ["¿Qué siente por mí?", "¿Qué intenciones tiene conmigo?", "¿Qué bloqueos afectan la relación?", "¿Es pasajero o de largo plazo?", "Consejo"] },
  { id: "casi-algo", nombre: "Tirada del casi algo", carta: "La Luna", numero: "XVIII", arte: "luna", precio: 6000, precioExtra: 7000,
    preguntas: ["¿Qué siente por mí?", "¿Qué intenciones tiene conmigo?", "¿Solo está conmigo?", "¿Me ve para algo serio?"] },
  { id: "ex", nombre: "Tirada del ex", carta: "La Torre", numero: "XVI", arte: "torre", precio: 6000, precioExtra: 7000,
    preguntas: ["¿Qué siente por mí?", "¿Me extraña?", "¿Está con otra persona?", "¿Va a volver a buscarme?"] },
  { id: "laboral", nombre: "Tirada laboral", carta: "El Mago", numero: "I", arte: "mago", precio: 5000,
    preguntas: ["Energía actual", "¿En qué me destaco?", "¿Cuál es mi bloqueo?", "¿Qué tengo que usar a mi favor?", "Consejo"] },
  { id: "autoconocimiento", nombre: "Lectura de autoconocimiento", carta: "El Ermitaño", numero: "IX", arte: "ermitano", precio: 5000,
    preguntas: ["¿Cómo estoy en el plano físico?", "¿Cómo estoy en el plano emocional?", "¿Cómo estoy en el plano mental?", "¿Cómo estoy en el plano espiritual?", "Consejo"] },
];

const FIN_DE_ANIO = { id: "fin-de-anio", nombre: "Lectura de fin de año", precio: 6000,
  preguntas: ["¿Qué situación o patrón debo soltar?", "¿Qué parte de mí necesita sanar?", "¿Qué tengo que tener en cuenta para el próximo año?", "Pregunta libre"] };

// Cantidad de preguntas puntuales → precio
const PUNTUALES = { 1: 3000, 2: 5000, 3: 8000, 4: 9000, 5: 10000 };

const CON_AMIGA = [
  { id: "2-vinculares", nombre: "2 lecturas vinculares", precio: 10000, normal: 12000 },
  { id: "2-generales", nombre: "2 lecturas generales", precio: 8000, normal: 10000 },
];

// Opciones del formulario de eventos
const TIPOS_DE_EVENTO = ["Cumpleaños", "Despedida", "Casamiento", "Evento de empresa", "Feria", "Otro"];

// ─── BORRADOR ───
// true: muestra lo que falta completar con un aviso. Poner en false antes de publicar:
// todo lo que siga vacío se oculta solo.
const BORRADOR = false;

const SOBRE_CELE = {
  foto: "cele.jpg",
  foto2: "cele-2.jpg", // medallón chico; vacío para no mostrarlo
  // Cada línea entre comillas es un párrafo.
  texto: [
    "Desde muy chica sentí una conexión especial con lo espiritual y con todo aquello que no siempre podemos ver o explicar. Siempre hubo en mí una sensibilidad particular hacia este mundo, una curiosidad por lo invisible, por las energías y por todo lo que va más allá de lo que conocemos.",
    "Con el tiempo descubrí el tarot, y fue un antes y un después en mi vida. Encontré en las cartas una forma de conectar con esa sensibilidad que siempre estuvo presente en mí, de explorar la intuición y de encontrar mensajes, respuestas y nuevas perspectivas.",
    "Hoy este camino se convirtió en algo muy especial para mí. No veo el tarot solamente como un conjunto de cartas, sino como una herramienta de autoconocimiento, reflexión y conexión con nuestra propia intuición.",
    "Mi intención es acompañarte en cada lectura con respeto, sensibilidad y sinceridad, brindándote un espacio donde puedas encontrar claridad, mirar las situaciones desde otra perspectiva y conectar con vos mismo/a.",
    "Gracias por estar acá y permitirme compartir un pedacito de este camino con vos. 🤍",
  ],
  firma: "Con cariño, Cele.",
};

// Solo opiniones reales y con permiso. Cada texto entre comillas es una burbuja.
const OPINIONES = [
  { texto: ["Me resonó un montón realmente necesitaba esta guía para poder tener certeza al avanzar", "Me dejas mucha claridad y esa orientación para ver por donde ir"], nombre: "Por WhatsApp" },
  { texto: ["Hoy después de unas casi 3 semanas que me leíste las cartas, te confirmo los hechos! Lo que me dijiste pasó así tal cual"], nombre: "Por Instagram" },
  { texto: ["Solo puedo decir OMG", "Es como que le diste al clavo", "A TODO", "Me sentí demasiado identificada"], nombre: "Por WhatsApp" },
  { texto: ["Te voy a recomendar con mis amigas de aqui", "Todo lo que me dijiste le re encontré relación con muchas cosas que pasaron y pasan"], nombre: "Por WhatsApp" },
  { texto: ["Gracias me sirvió un montón 💘", "Ya te voy a estar hablando para que me tires para otras cosas"], nombre: "Por WhatsApp" },
];

// Si la respuesta está vacía, la pregunta se oculta al publicar.
const PREGUNTAS_FRECUENTES = [
  ["¿Cómo recibo mi lectura?", "Por WhatsApp. Cele te manda la foto de tus cartas y te explica la lectura en audios."],
  ["¿También atiende en persona?", "Solo en eventos. Las lecturas individuales son por redes."],
  ["¿Cuánto dura una lectura?", "Una pregunta lleva unos 15 minutos y una lectura completa, unos 40. Puede extenderse, depende de vos: hay quienes reciben su lectura y listo, y quienes se quedan charlando con Cele sobre lo que les resonó y lo que no."],
  ["¿Cómo se paga?", "Por transferencia al alias Llamadeluz (Celeste Micaela Lopez Jerez, Brubank). Cele comienza a trabajar solo cuando la transferencia está hecha y le mandaste el comprobante por WhatsApp."],
  ["¿Cuánto tarda Cele en responder?", ""],
  ["¿Qué lectura elijo?", "Si querés un panorama completo, la tirada general toca amor, trabajo, dinero y espiritualidad. Si tenés una duda concreta, elegí preguntas puntuales."],
  ["¿Hay temas que Cele no lee?", "Sí. No hace lecturas sobre embarazo ni salud. Para esos temas, consultá a un profesional de la salud."],
  ["¿Necesito saber de tarot?", "No. De interpretar las cartas se ocupa Cele."],
  ["¿Cómo funciona la gift card?", "Completás la tarjeta y le mandás el pedido a Cele. Cuando te lo confirma, le pasás el link a quien la recibe: abre el sobre y desde ahí le escribe a Cele para coordinar su lectura."],
];

// Carta del día. Textos para que Cele revise o reescriba.
const CARTAS_DEL_DIA = [
  { carta: "El Mago", numero: "I", arte: "mago", mensaje: "Ya tenés lo que hace falta para empezar. Elegí una sola cosa y dale forma hoy." },
  { carta: "Los Enamorados", numero: "VI", arte: "enamorados", mensaje: "Hay una elección dando vueltas. Fijate qué opción se parece más a vos." },
  { carta: "El Ermitaño", numero: "IX", arte: "ermitano", mensaje: "Bajá el volumen de afuera. Un rato a solas puede aclararte algo." },
  { carta: "La Rueda", numero: "X", arte: "rueda", mensaje: "Algo se está moviendo. No hace falta controlarlo todo para acompañar el cambio." },
  { carta: "La Templanza", numero: "XIV", arte: "templanza", mensaje: "Ni todo ni nada. Hoy suma más la paciencia que el apuro." },
  { carta: "La Torre", numero: "XVI", arte: "torre", mensaje: "Si algo se cae, mirá qué estaba flojo. También es espacio para construir distinto." },
  { carta: "La Estrella", numero: "XVII", arte: "estrella", mensaje: "Volvé a lo que te da esperanza, aunque sea en una versión chiquita." },
  { carta: "La Luna", numero: "XVIII", arte: "luna", mensaje: "No todo está claro todavía. Escuchá tu intuición y dale tiempo a lo que falta ver." },
  { carta: "El Sol", numero: "XIX", arte: "sol", mensaje: "Dejate ver. Compartí una alegría con alguien que quieras." },
  { carta: "El Mundo", numero: "XXI", arte: "mundo", mensaje: "Algo se completa. Antes de ir por lo próximo, reconocé lo que lograste." },
];

// Signos y su arcano mayor (asociación tradicional). Puntos y líneas: constelación simplificada.
const SIGNOS = [
  { n: "Aries", d: [3, 21], f: "21 de marzo al 19 de abril", a: "IV. El Emperador", t: "Iniciativa, decisión y ganas de abrir camino.", p: [[15,60],[50,38],[72,42],[82,55]], l: [[0,1,2,3]] },
  { n: "Tauro", d: [4, 20], f: "20 de abril al 20 de mayo", a: "V. El Hierofante", t: "Constancia, valores firmes y gusto por lo que dura.", p: [[88,12],[95,40],[60,52],[52,44],[46,60],[28,70],[10,82]], l: [[0,3,4,5,6],[1,2,4]] },
  { n: "Géminis", d: [5, 21], f: "21 de mayo al 20 de junio", a: "VI. Los Enamorados", t: "Curiosidad, vínculos y el desafío de elegir.", p: [[32,10],[30,34],[22,60],[14,86],[62,12],[64,38],[66,62],[62,88],[84,80]], l: [[0,1,2,3],[4,5,6,7],[1,5],[6,8]] },
  { n: "Cáncer", d: [6, 21], f: "21 de junio al 22 de julio", a: "VII. El Carro", t: "Sensibilidad que protege y avanza a su manera.", p: [[50,50],[48,30],[42,10],[20,84],[82,76]], l: [[2,1,0,3],[0,4]] },
  { n: "Leo", d: [7, 23], f: "23 de julio al 22 de agosto", a: "VIII. La Fuerza", t: "Corazón, coraje y calma para usar la propia potencia.", p: [[28,72],[26,54],[38,42],[34,24],[20,16],[9,26],[74,44],[94,66],[72,66]], l: [[5,4,3,2,1,0,8,7,6,2],[6,8]] },
  { n: "Virgo", d: [8, 23], f: "23 de agosto al 22 de septiembre", a: "IX. El Ermitaño", t: "Detalle, búsqueda interior y tiempo para entender.", p: [[8,28],[26,36],[42,48],[54,88],[62,44],[60,14],[82,60],[94,80]], l: [[0,1,2,3],[2,4,5],[4,6,7]] },
  { n: "Libra", d: [9, 23], f: "23 de septiembre al 22 de octubre", a: "XI. La Justicia", t: "Equilibrio, buen trato y decisiones pensadas.", p: [[50,12],[22,42],[74,38],[14,82],[82,78]], l: [[0,1,2,0],[1,3],[2,4]] },
  { n: "Escorpio", d: [10, 23], f: "23 de octubre al 21 de noviembre", a: "XIII. La Muerte", t: "Cierres, transformación y volver a empezar.", p: [[84,8],[92,24],[88,42],[70,30],[60,42],[53,60],[48,78],[34,90],[18,86],[10,72],[20,64]], l: [[0,3,4,5,6,7,8,9,10],[1,3],[2,3]] },
  { n: "Sagitario", d: [11, 22], f: "22 de noviembre al 21 de diciembre", a: "XIV. La Templanza", t: "Aventura con rumbo y la búsqueda de un punto justo.", p: [[26,78],[62,80],[70,50],[52,30],[36,48],[8,54],[86,44],[92,66]], l: [[0,1,2,3,4,0],[4,5,0],[2,6,7,1],[4,2]] },
  { n: "Capricornio", d: [12, 22], f: "22 de diciembre al 19 de enero", a: "XV. El Diablo", t: "Ambición, deseo y la pregunta por lo que te ata.", p: [[8,22],[14,36],[34,66],[48,84],[62,74],[94,34],[58,38]], l: [[0,1,2,3,4,5,6,1]] },
  { n: "Acuario", d: [1, 20], f: "20 de enero al 18 de febrero", a: "XVII. La Estrella", t: "Ideas nuevas, libertad y confianza en el futuro.", p: [[6,42],[30,30],[50,20],[60,28],[68,18],[58,50],[44,64],[70,72],[86,90]], l: [[0,1,2,3,4],[2,5,6],[5,7,8]] },
  { n: "Piscis", d: [2, 19], f: "19 de febrero al 20 de marzo", a: "XVIII. La Luna", t: "Intuición, sueños y mucha empatía.", p: [[10,20],[20,10],[31,18],[24,32],[38,52],[54,88],[66,66],[78,46],[90,38],[95,24],[83,22]], l: [[0,1,2,3,0],[3,4,5,6,7,8,9,10,7]] },
];

// Lectura de carta astral. Con precio null no se muestra ninguno y Cele lo pasa por chat.
// Con activa: false la sección no se muestra.
const CARTA_ASTRAL = { activa: false, precio: null };

const LIMPIEZA = { nombre: "Limpieza energética", precio: 10000 };

// Datos para transferir. Se muestran en "Forma de trabajo" y al mandar un pedido.
const PAGO = { alias: "Llamadeluz", titular: "Celeste Micaela Lopez Jerez", banco: "Brubank" };

// Duración aproximada, se muestra al abrir cada carta
const DURACION_LECTURA = "Dura unos 40 minutos y puede extenderse.";
