const $ = (s, r = document) => r.querySelector(s);
const pesos = (n) => "$" + n.toLocaleString("es-AR");
const arte = (id) => `<svg viewBox="0 0 200 260" aria-hidden="true"><use href="#a-${id}"/></svg>`;

const logo = (id) => `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${id}"/></svg>`;
document.querySelectorAll(".wpp").forEach((a) => {
  if (CONTACTO.whatsapp) a.href = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent("¡Hola Cele! Quiero hacerte una consulta.")}`;
  else a.remove();
});

// Dorso de las cartas
const DORSO = `<svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMid slice"><g class="art">
  <path stroke-width="1" d="${Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12, r = i % 2 ? 78 : 92;
    return `M${100 + 46 * Math.cos(a)} ${160 + 46 * Math.sin(a)}L${100 + r * Math.cos(a)} ${160 + r * Math.sin(a)}`;
  }).join("")}"/>
  <circle cx="100" cy="160" r="40"/><circle cx="100" cy="160" r="34" stroke-width="1"/>
  <path class="solid" d="M112 136A25 25 0 1 0 112 184A20 20 0 1 1 112 136Z"/>
  <path class="solid" d="M100 22l4 14 12 4-12 4-4 14-4-14-12-4 12-4zM100 262l4 14 12 4-12 4-4 14-4-14-12-4 12-4z"/>
  </g></svg>`;

// Mazo
$("#mazo").innerHTML = LECTURAS.map((l) => `
  <li><button class="carta" data-id="${l.id}" aria-haspopup="dialog"><span class="giro">
    <span class="cara frente"><span class="lamina">${arte(l.arte)}</span>
    <span class="titulo"><b>${l.nombre}</b><span>${pesos(l.precio)}</span></span></span>
    <span class="cara dorso" aria-hidden="true">${DORSO}</span>
  </span></button></li>`).join("");

// La lámina viaja de un lugar a otro (donde el navegador lo soporta)
const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
function volar(desde, hasta, cambio) {
  if (QUIETO || !document.startViewTransition) return cambio();
  desde.style.viewTransitionName = "lamina";
  let fin;
  const t = document.startViewTransition(() => {
    desde.style.viewTransitionName = "";
    cambio();
    fin = hasta();
    if (fin) fin.style.viewTransitionName = "lamina";
  });
  t.finished.finally(() => { if (fin) fin.style.viewTransitionName = ""; });
}
let abierta = null;
function cerrar(d) {
  if (d !== detalle || !abierta) return d.close();
  volar($("#detalle .lamina"), () => abierta.querySelector(".lamina"), () => d.close());
}

// Detalle de una lectura
const detalle = $("#detalle");
$("#mazo").addEventListener("click", (e) => {
  const boton = e.target.closest(".carta");
  if (!boton) return;
  abierta = boton;
  const l = LECTURAS.find((x) => x.id === boton.dataset.id);
  $("#detalle-cuerpo").innerHTML = `
    <figure><div class="lamina">${arte(l.arte)}</div><figcaption class="arcano">${l.numero}. ${l.carta}</figcaption></figure>
    <div>
      <h2 id="detalle-titulo">${l.nombre}</h2>
      ${l.bajada ? `<p class="baj">${l.bajada}</p>` : ""}
      <ol>${l.preguntas.map((p, i) => `<li style="--i:${i}">${p}</li>`).join("")}</ol>
      <p class="duracion">${DURACION_LECTURA}</p>
      ${l.precioExtra ? `<label class="extra"><input type="checkbox" id="extra"> Sumar 1 pregunta puntual (${pesos(l.precioExtra)} en total)</label>` : ""}
      <div class="pie-precio"><span class="precio" id="detalle-precio" aria-live="polite">${pesos(l.precio)}</span>
      <button class="btn" id="elegir">Quiero esta lectura</button></div>
    </div>`;
  const extra = $("#extra");
  const total = () => (extra?.checked ? l.precioExtra : l.precio);
  extra?.addEventListener("change", () => ($("#detalle-precio").textContent = pesos(total())));
  $("#elegir").onclick = () => {
    detalle.close();
    pedir(l.nombre + (extra?.checked ? " + 1 pregunta puntual" : ""), total());
  };
  volar(boton.querySelector(".lamina"), () => $("#detalle .lamina"), () => detalle.showModal());
});

// Cómo funciona: escena en tres pasos (el movimiento está en styles.css, según data-paso)
{
  const escena = $("#escena"), botones = [...document.querySelectorAll("#pasos button")];
  const DURACION = [0, 4200, 4600, 6500];
  const ejemplo = LECTURAS.find((l) => l.id === "vincular") || LECTURAS[0];
  $("#minis").innerHTML = ["luna", "rueda", "mago", ejemplo.arte, "torre"].map((a, i) =>
    `<div class="mini m${i}"><div class="mini-giro"><div class="mini-frente">${arte(a)}</div><div class="mini-dorso">${DORSO}</div></div></div>`).join("");
  $("#demo-texto").textContent = `¡Hola Cele! Quiero pedir: ${ejemplo.nombre} (${pesos(ejemplo.precio)}).`;
  $("#paso-canal").textContent = CONTACTO.whatsapp
    ? "Se escribe solo y se abre el WhatsApp de Cele."
    : "Se copia solo y se abre el Instagram de Cele para que lo pegues.";

  let paso = 0, reloj = 0, enVista = false, pausado = QUIETO;
  const corre = () => enVista && !pausado;
  const ir = (n) => {
    clearTimeout(reloj);
    paso = n;
    botones.forEach((b, i) => {
      b.style.setProperty("--dura", DURACION[i + 1] + "ms");
      if (i === n - 1) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    if (n === 1 && !QUIETO) { // primero se abre el abanico, después sale la carta
      escena.dataset.paso = 0;
      reloj = setTimeout(() => { escena.dataset.paso = 1; sigue(DURACION[1] - 1100); }, 1100);
    } else { escena.dataset.paso = n; sigue(DURACION[n]); }
  };
  const sigue = (ms) => { if (corre()) reloj = setTimeout(() => ir((paso % 3) + 1), ms); };
  const estado = () => {
    $("#pasos").classList.toggle("corre", corre());
    if ($("#pausa")) $("#pausa").textContent = pausado ? "Ver animación" : "Pausar animación";
  };
  botones.forEach((b, i) => (b.onclick = () => { pausado = true; estado(); ir(i + 1); }));
  $("#pausa").onclick = () => { pausado = !pausado; estado(); if (pausado) clearTimeout(reloj); else ir((paso % 3) + 1); };
  if (QUIETO) { $("#pausa").remove(); ir(1); }
  else new IntersectionObserver(([e]) => {
    enVista = e.isIntersecting;
    estado();
    if (corre()) ir(paso || 1); else if (!enVista) clearTimeout(reloj);
  }, { threshold: 0.35 }).observe(escena);
}

// Fin de año
if (MOSTRAR_FIN_DE_ANIO) {
  $("#anio-preguntas").innerHTML = FIN_DE_ANIO.preguntas.map((p, i) => `<li style="--i:${i}">${p}</li>`).join("");
  $("#anio-precio").textContent = pesos(FIN_DE_ANIO.precio);
  $("#anio-btn").onclick = () => pedir(FIN_DE_ANIO.nombre, FIN_DE_ANIO.precio);
} else $("#fin-de-anio").remove();

// Limpieza energética
$("#limpieza-precio").textContent = pesos(LIMPIEZA.precio);
$("#limpieza-btn").onclick = () => pedir(LIMPIEZA.nombre, LIMPIEZA.precio);

// Preguntas puntuales
const escritas = [];
let cantidad = 3;
$("#cantidades").insertAdjacentHTML("beforeend", Object.keys(PUNTUALES).map((n) =>
  `<label><input type="radio" name="cantidad" value="${n}" ${+n === cantidad ? "checked" : ""}>${n}</label>`).join(""));
function pintarPuntuales() {
  $("#campos").innerHTML = Array.from({ length: cantidad }, (_, i) =>
    `<input type="text" maxlength="200" aria-label="Pregunta ${i + 1}" placeholder="Pregunta ${i + 1} (opcional)">`).join("");
  $("#campos").querySelectorAll("input").forEach((c, i) => {
    c.value = escritas[i] || "";
    c.oninput = () => (escritas[i] = c.value);
  });
  const ahorro = cantidad * PUNTUALES[1] - PUNTUALES[cantidad];
  $("#puntual-precio").textContent = pesos(PUNTUALES[cantidad]);
  $("#ahorro").textContent = ahorro > 0 ? `Ahorrás ${pesos(ahorro)}` : "";
}
$("#cantidades").addEventListener("change", (e) => { cantidad = +e.target.value; pintarPuntuales(); });
pintarPuntuales();
$("#puntual-btn").onclick = () => {
  const lista = escritas.slice(0, cantidad).map((p) => (p || "").trim()).filter(Boolean);
  pedir(cantidad === 1 ? "1 pregunta puntual" : `${cantidad} preguntas puntuales`, PUNTUALES[cantidad], lista);
};

// Con amiga
$("#promos").innerHTML = CON_AMIGA.map((p) => `
  <div class="promo"><h3>${p.nombre}</h3>
  <span class="precio">${pesos(p.precio)}<s aria-label="Precio normal ${pesos(p.normal)}">${pesos(p.normal)}</s></span>
  <button class="btn" data-id="${p.id}">Pedir para dos</button></div>`).join("");
$("#promos").addEventListener("click", (e) => {
  const p = CON_AMIGA.find((x) => x.id === e.target.dataset.id);
  if (p) pedir(p.nombre + " (promo con amig@)", p.precio);
});

// Gift card
{
  const opciones = [
    ...LECTURAS.map((l) => [l.nombre, l.precio]),
    ...(MOSTRAR_FIN_DE_ANIO ? [[FIN_DE_ANIO.nombre, FIN_DE_ANIO.precio]] : []),
    ...Object.entries(PUNTUALES).filter(([n]) => n > 1).map(([n, p]) => [`${n} preguntas puntuales`, p]),
  ];
  const lectura = $("#rg-lectura"), valor = (id) => $(id).value.trim();
  lectura.innerHTML = opciones.map(([n, p], i) => `<option value="${i}">${n} (${pesos(p)})</option>`).join("");
  const pintar = () => {
    const [nombre, precio] = opciones[lectura.value];
    $("#gc-lectura").textContent = nombre;
    $("#gc-para").textContent = "Para " + (valor("#rg-para") || "alguien especial");
    $("#gc-mensaje").textContent = valor("#rg-mensaje");
    $("#gc-de").textContent = valor("#rg-de") ? "De " + valor("#rg-de") : "";
    $("#rg-precio").textContent = pesos(precio);
  };
  // El link lleva los datos después del #, así no pasan por ningún servidor.
  const codigo = "LUZ-" + Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[b % 31]).join("");
  const link = () => {
    const datos = [opciones[lectura.value][0], valor("#rg-para"), valor("#rg-de"), valor("#rg-mensaje"), codigo];
    const b = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(datos))));
    return new URL("regalo.html#" + b.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), location.href.split("#")[0]).href;
  };
  $("#rg-ver").onclick = () => { $("#rg-ver").href = link(); };
  $("#rg-ver").href = "regalo.html";
  $("#form-regalo").oninput = pintar;
  pintar();
  $("#form-regalo").onsubmit = (e) => {
    e.preventDefault();
    const [que, precio] = opciones[lectura.value];
    if (valor("#rg-de")) $("#nombre").value = valor("#rg-de");
    abrirEnvio({ que, precio, regalo: [
      `Para: ${valor("#rg-para")}`,
      valor("#rg-de") && `De: ${valor("#rg-de")}`,
      valor("#rg-mensaje") && `Dedicatoria: ${valor("#rg-mensaje")}`,
      `Código: ${codigo}`,
      `\nLink para entregar el regalo cuando me confirmes:\n${link()}`,
    ].filter(Boolean) });
  };
  if (QUIETO) $("#sobre").classList.add("abierto");
  else new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) { $("#sobre").classList.add("abierto"); o.disconnect(); }
  }, { threshold: 0.55 }).observe($("#sobre"));
}

// Eventos
$("#tipos").insertAdjacentHTML("beforeend", TIPOS_DE_EVENTO.map((t, i) =>
  `<label><input type="radio" name="tipo" value="${t}" ${i ? "" : "checked"}>${t}</label>`).join(""));
{
  const hoy = new Date();
  $("#ev-fecha").min = [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  // Cartas y lucecitas colgadas sobre la curva de la cuerda
  const en = (t) => `left:${t * 100}%;top:${400 * t * (1 - t)}%`;
  const cartas = ["mago", "luna", "enamorados", "rueda", "ermitano", "torre"];
  $("#guirnalda").insertAdjacentHTML("beforeend",
    cartas.map((a, i) => `<div class="colgada" style="${en((i + 0.5) / 6)};--i:${i}"><div>${arte(a)}</div></div>`).join("") +
    Array.from({ length: 13 }, (_, i) => `<i style="${en(i / 12)};--i:${i}"></i>`).join(""));
}
$("#form-evento").onsubmit = (e) => {
  e.preventDefault();
  const fecha = $("#ev-fecha").value.split("-").reverse().join("/");
  const personas = $("#ev-personas").value, lugar = $("#ev-lugar").value.trim();
  abrirEnvio({ evento: [
    `Tipo: ${$("[name=tipo]:checked").value}`,
    fecha && `Fecha: ${fecha}`,
    personas && `Invitados: ${personas}`,
    lugar && `Lugar: ${lugar}`,
  ].filter(Boolean) });
};

// Los cuatro palos
$("#palos").innerHTML = [
  ["copas", "Copas", "Emociones y vínculos"], ["oros", "Oros", "Trabajo y dinero"],
  ["espadas", "Espadas", "Ideas y decisiones"], ["bastos", "Bastos", "Energía y proyectos"],
].map(([a, n, t], i) => `<li style="--i:${i}"><div class="palo"><div class="palo-giro"><div class="mini-frente">${arte(a)}</div><div class="mini-dorso">${DORSO}</div></div></div><b>${n}</b><span>${t}</span></li>`).join("");
if (QUIETO) $("#palos").classList.add("visible");
else new IntersectionObserver(([e], o) => {
  if (e.isIntersecting) { $("#palos").classList.add("visible"); o.disconnect(); }
}, { threshold: 0.35 }).observe($("#palos"));

// Rueda del zodíaco
{
  const hoy = (new Date().getMonth() + 1) * 100 + new Date().getDate();
  const inicio = (s) => s.d[0] * 100 + s.d[1];
  // El signo actual es el último que ya empezó; antes del 20 de enero sigue siendo Capricornio.
  const actual = SIGNOS.filter((s) => inicio(s) <= hoy).sort((a, b) => inicio(b) - inicio(a))[0] || SIGNOS[9];
  $("#rueda").insertAdjacentHTML("beforeend", SIGNOS.map((s, i) => {
    const a = ((i * 30 - 90) * Math.PI) / 180;
    return `<button type="button" data-i="${i}" aria-label="${s.n}" title="${s.n}" style="left:${50 + 40 * Math.cos(a)}%;top:${50 + 40 * Math.sin(a)}%"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#z-${i}"/></svg></button>`;
  }).join(""));
  const elegir = (i) => {
    const s = SIGNOS[i];
    $("#rueda").querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    $("#constelacion").innerHTML =
      s.l.map((l, k) => `<path pathLength="1" style="--i:${k}" d="M${l.map((n) => s.p[n].join(" ")).join("L")}"/>`).join("") +
      s.p.map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${k % 3 ? 1.7 : 2.6}" style="--i:${k}"/>`).join("");
    $("#signo").innerHTML = `<h3>${s.n}</h3><p>${s.f}</p><p class="arcano-signo">${s.a}</p><p>${s.t}</p>`;
  };
  $("#rueda").onclick = (e) => { const b = e.target.closest("button"); if (b) elegir(+b.dataset.i); };
  elegir(SIGNOS.indexOf(actual));
}

// Carta del día: una por día, guardada en este navegador
{
  const f = new Date(), hoy = `${f.getFullYear()}-${f.getMonth() + 1}-${f.getDate()}`;
  let previa = null;
  try { previa = JSON.parse(localStorage.getItem("carta-del-dia")); } catch {}
  const caja = $("#dia-cartas");
  caja.innerHTML = [0, 1, 2].map((i) =>
    `<button type="button" class="dia-carta" style="--i:${i}" aria-label="Carta ${i + 1}"><span class="dia-giro"><span class="mini-frente"></span><span class="mini-dorso">${DORSO}</span></span></button>`).join("");
  const mostrar = (lugar, i) => {
    const c = CARTAS_DEL_DIA[i];
    [...caja.children].forEach((b, j) => {
      b.disabled = true;
      if (j !== lugar) return b.classList.add("afuera");
      b.querySelector(".mini-frente").innerHTML = arte(c.arte);
      b.setAttribute("aria-label", c.carta);
      b.classList.add("elegida");
    });
    $("#dia-guia").textContent = "Mañana podés sacar otra.";
    $("#dia-texto").innerHTML = `<h3>${c.numero}. ${c.carta}</h3><p>${c.mensaje}</p>`;
  };
  const yaSalio = previa?.fecha === hoy && CARTAS_DEL_DIA[previa.i];
  // La brujita reparte las tres cartas cuando la sección entra en pantalla
  if (!yaSalio && !QUIETO) {
    const tiros = [...caja.children].map((b, i) => {
      const t = b.animate([
        { transform: `translate(${(1 - i) * 100}%, -95%) scale(.15) rotate(${(i - 1) * 200 - 160}deg)`, opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${(i - 1) * 8}%, -38%) scale(.8) rotate(${(i - 1) * 25}deg)`, offset: 0.6 },
        { transform: "translateY(-5px)", opacity: 1 },
      ], { duration: 1000, delay: 350 + i * 320, easing: "cubic-bezier(.3,.6,.3,1)", fill: "backwards" });
      t.pause();
      return t;
    });
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { o.disconnect(); tiros.forEach((t) => t.play()); }
    }, { threshold: 0.4 }).observe(caja);
  }
  if (yaSalio) mostrar(1, previa.i);
  else caja.onclick = (e) => {
    const b = e.target.closest(".dia-carta");
    if (!b || b.disabled) return;
    let i;
    do i = Math.floor(Math.random() * CARTAS_DEL_DIA.length); while (i === previa?.i);
    try { localStorage.setItem("carta-del-dia", JSON.stringify({ fecha: hoy, i })); } catch {}
    mostrar([...caja.children].indexOf(b), i);
    $("#bruja").classList.add("festeja");
  };
}

// Sobre Cele, opiniones y preguntas: lo vacío solo se ve en borrador
{
  const falta = (t) => `<span class="falta">Falta completar: ${t}</span>`;
  if (SOBRE_CELE.texto.length || SOBRE_CELE.foto || BORRADOR) {
    $("#cele").hidden = false;
    if (SOBRE_CELE.foto) $("#retrato").innerHTML = `<img src="${SOBRE_CELE.foto}" alt="Cele" width="900" height="1124" loading="lazy">`;
    else $("#retrato").innerHTML = BORRADOR ? falta("foto de Cele") : "";
    if (SOBRE_CELE.foto2) { $("#medallon").src = SOBRE_CELE.foto2; $("#medallon").hidden = false; }
    $("#cele-texto").innerHTML = SOBRE_CELE.texto.length
      ? SOBRE_CELE.texto.map((p) => `<p>${p}</p>`).join("") + `<p class="firma">${SOBRE_CELE.firma}</p>`
      : BORRADOR ? falta("unas líneas sobre ella, escritas por Cele.") : "";
  }
  if (OPINIONES.length || BORRADOR) {
    $("#opiniones").hidden = false;
    $("#voces").innerHTML = (OPINIONES.length ? OPINIONES : [0, 1, 2]).map((o, i) =>
      `<figure style="--i:${i}">${o.texto ? `<blockquote>${o.texto.map((x) => `<p>${x}</p>`).join("")}</blockquote><figcaption>${/whatsapp/i.test(o.nombre) ? logo("whatsapp") : /instagram/i.test(o.nombre) ? logo("instagram") : ""}${o.nombre}</figcaption>` : falta("opinión real de una persona, con su permiso.")}</figure>`).join("");
  }
  $("#faq").innerHTML = PREGUNTAS_FRECUENTES.filter(([, r]) => r || BORRADOR).map(([p, r]) =>
    `<details><summary>${p}</summary><p>${r || falta("respuesta de Cele.")}</p></details>`).join("");
}

// Carta astral: se juntan los datos de nacimiento y la hace Cele
$("#ca-fecha").max = $("#ev-fecha").min; // hasta hoy
if (CARTA_ASTRAL.activa) document.querySelectorAll('#astral, a[href="#astral"]').forEach((e) => (e.hidden = false));
$("#astral-precio").textContent = CARTA_ASTRAL.precio ? pesos(CARTA_ASTRAL.precio) : "";
$("#form-astral").onsubmit = (e) => {
  e.preventDefault();
  abrirEnvio({ precio: CARTA_ASTRAL.precio, astral: [
    `Fecha de nacimiento: ${$("#ca-fecha").value.split("-").reverse().join("/")}`,
    `Hora: ${$("#ca-hora").value || "no la sé"}`,
    `Lugar: ${$("#ca-ciudad").value.trim()}`,
  ] });
};

// Pago por transferencia
$("#pago-alias").textContent = $("#envio-alias").textContent = PAGO.alias;
$("#pago-titular").textContent = $("#envio-titular").textContent = PAGO.titular;
$("#pago-banco").textContent = $("#envio-banco").textContent = PAGO.banco;
if (CONTACTO.whatsapp) $("#pago-comprobante").href = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent("¡Hola Cele! Te mando el comprobante de mi transferencia.")}`;
else $("#pago-comprobante").remove();
document.querySelectorAll(".copiar").forEach((b) => (b.onclick = async () => {
  try { await navigator.clipboard.writeText(PAGO.alias); b.textContent = "Alias copiado"; }
  catch { b.textContent = `Alias: ${PAGO.alias}`; }
  setTimeout(() => (b.textContent = "Copiar alias"), 2500);
}));

// Envío del pedido
const envio = $("#envio");
let pedido = null;
const texto = () => pedidoEnTexto() + (pedido.precio ? `\n\nTransfiero al alias ${PAGO.alias} y te mando el comprobante por acá.` : "");
const pedidoEnTexto = () => {
  const nombre = $("#nombre").value.trim();
  if (pedido.evento) return `¡Hola Cele!${nombre ? ` Soy ${nombre}.` : ""} Quiero consultarte por tarot para un evento.\n\n${pedido.evento.join("\n")}`;
  if (pedido.astral) return `¡Hola Cele!${nombre ? ` Soy ${nombre}.` : ""} Quiero pedir mi carta astral${pedido.precio ? ` (${pesos(pedido.precio)})` : ""}.\n\n${pedido.astral.join("\n")}`;
  if (pedido.regalo) return `¡Hola Cele!${nombre ? ` Soy ${nombre}.` : ""} Quiero regalar una lectura: ${pedido.que} (${pesos(pedido.precio)}).\n\n${pedido.regalo.join("\n")}`;
  return `¡Hola Cele!${nombre ? ` Soy ${nombre}.` : ""} Quiero pedir: ${pedido.que} (${pesos(pedido.precio)}).` +
    (pedido.lista.length ? "\n\nMis preguntas:\n" + pedido.lista.map((p, i) => `${i + 1}. ${p}`).join("\n") : "");
};
function pedir(que, precio, lista = []) {
  abrirEnvio({ que, precio, lista });
}
function abrirEnvio(nuevo) {
  pedido = nuevo;
  $("#aviso").textContent = "";
  $("#envio-pago").hidden = !nuevo.precio; // sin precio todavía no hay nada que transferir
  $("#mensaje").textContent = texto();
  $("#enviar").innerHTML = CONTACTO.whatsapp ? logo("whatsapp") + "Enviar por WhatsApp" : logo("instagram") + "Copiar mensaje y abrir Instagram";
  envio.showModal();
}
$("#nombre").oninput = () => ($("#mensaje").textContent = texto());
$("#enviar").onclick = async () => {
  if (CONTACTO.whatsapp) {
    window.open(`https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto())}`, "_blank", "noopener");
    return;
  }
  // Instagram no permite prellenar el chat: se copia el mensaje y la persona lo pega.
  const chat = `https://ig.me/m/${CONTACTO.instagram}`;
  try {
    await navigator.clipboard.writeText(texto());
    $("#aviso").textContent = "Mensaje copiado. Pegalo en el chat de Cele.";
    if (!window.open(chat, "_blank")) location.href = chat;
  } catch {
    getSelection().selectAllChildren($("#mensaje"));
    $("#aviso").innerHTML = `No se pudo copiar solo. Copiá el mensaje seleccionado y <a href="${chat}" target="_blank" rel="noopener">abrí el chat de Cele</a>.`;
  }
};

document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest(".cerrar")) cerrar(d); });
});
