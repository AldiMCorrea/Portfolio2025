// Página que abre quien recibe la gift card. Los datos viajan en el link, después del #.
const $ = (s) => document.querySelector(s);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let r = null;
try {
  const bytes = Uint8Array.from(atob(location.hash.slice(1).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const [lectura, para, de, mensaje, codigo] = JSON.parse(new TextDecoder().decode(bytes)).map((x) => String(x).slice(0, 80));
  if (lectura && codigo) r = { lectura, para, de, mensaje, codigo };
} catch {}

const chat = (texto) => CONTACTO.whatsapp
  ? `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`
  : `https://ig.me/m/${CONTACTO.instagram}`;

if (!r) {
  $("#sobre").remove();
  $(".zodiaco").remove();
  $("#rg-titulo").textContent = "Este link está incompleto";
  $("#rg-texto").textContent = "Pedile a quien te lo mandó que te lo pase de nuevo, o escribile a Cele.";
  $("#rg-coordinar span").textContent = "Escribirle a Cele";
  $("#rg-coordinar").href = chat("¡Hola Cele! Me regalaron una lectura pero el link no me abre.");
  $("#rg-fin").classList.add("lista");
} else {
  $("#rg-titulo").textContent = r.para ? `${r.para}, tenés un regalo` : "Tenés un regalo";
  $("#gc-lectura").textContent = r.lectura;
  $("#gc-para").textContent = r.para && "Para " + r.para;
  $("#gc-mensaje").textContent = r.mensaje;
  $("#gc-de").textContent = r.de && "De " + r.de;
  $("#rg-texto").textContent = `${r.de || "Alguien que te quiere"} te regaló una lectura de tarot con Cele. Código: ${r.codigo}`;
  $("#rg-coordinar").href = chat(`¡Hola Cele! ${r.para ? `Soy ${r.para}. ` : ""}Me regalaron una lectura: ${r.lectura}${r.de ? `, de parte de ${r.de}` : ""}. Código: ${r.codigo}. ¿Cuándo la hacemos?`);
  $(".tarjeta").inert = true;
  $("#rg-fin").inert = true;
  $("#abrir").onclick = () => {
    $("#sobre").classList.add("abierto");
    $("#abrir").disabled = true;
    $(".tarjeta").inert = $("#rg-fin").inert = false;
    $("#rg-fin").classList.add("lista");
    if (!quieto) setTimeout(festejar, 950);
  };
}

// Estrellas y signos dorados que salen del sobre
function festejar() {
  const sobre = $("#sobre");
  for (let i = 0; i < 34; i++) {
    const e = document.createElement("i");
    e.className = "chispa";
    e.innerHTML = i % 3
      ? '<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 0L23 17 36 20 23 23 20 40 17 23 4 20 17 17z"/></svg>'
      : `<svg viewBox="0 0 24 24"><use href="#z-${(i / 3) % 12}"/></svg>`;
    const lado = i % 3 ? 8 + Math.random() * 16 : 24;
    e.style.width = lado + "px";
    sobre.append(e);
    const a = -Math.PI * (0.08 + Math.random() * 0.84), d = 150 + Math.random() * 260;
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    e.animate([
      { transform: "translate(0,0) scale(.2)", opacity: 0 },
      { transform: `translate(${x}px,${y}px) scale(1) rotate(${Math.random() * 120 - 60}deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${x * 1.12}px,${y + 130}px) scale(.5) rotate(${Math.random() * 240 - 120}deg)`, opacity: 0 },
    ], { duration: 2200 + Math.random() * 1400, easing: "cubic-bezier(.15,.8,.4,1)", fill: "both" }).finished.then(() => e.remove());
  }
}
