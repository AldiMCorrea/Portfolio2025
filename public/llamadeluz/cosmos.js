// Cielo de fondo: estrellas con profundidad, polvo dorado y estrellas fugaces.
(() => {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lienzo = document.getElementById("cosmos"), g = lienzo.getContext("2d");
  let W = 0, H = 0, astros = [], fugaz = null, proxima = 2600, px = 0, py = 0, mx = 0, my = 0;
  const medir = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    const ancho = innerWidth !== W;
    W = innerWidth; H = innerHeight;
    lienzo.width = W * d; lienzo.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    if (ancho || !astros.length) astros = Array.from({ length: Math.min(230, Math.round((W * H) / 5200)) }, () => {
      const z = Math.random() ** 2.2;
      return { x: Math.random(), y: Math.random(), z: 0.15 + z * 0.85, f: Math.random() * 6.3, v: 600 + Math.random() * 1300,
        c: Math.random() < 0.55 ? "#f2cf7e" : Math.random() < 0.6 ? "#fff6e0" : "#c9b4ff" };
    });
  };
  const pintar = (t) => {
    mx += (px - mx) * 0.05; my += (py - my) * 0.05;
    document.documentElement.style.setProperty("--mx", mx.toFixed(3));
    document.documentElement.style.setProperty("--my", my.toFixed(3));
    g.clearRect(0, 0, W, H);
    const alto = H + 20;
    for (const a of astros) {
      let y = (a.y * alto - scrollY * a.z * 0.28 - (t / 1000) * a.z * 5) % alto;
      if (y < 0) y += alto;
      const x = a.x * W - mx * 34 * a.z, r = 0.45 + a.z * 1.35;
      g.globalAlpha = (0.55 + 0.4 * Math.sin(t / a.v + a.f)) * (0.35 + a.z * 0.65);
      g.fillStyle = a.c;
      g.beginPath(); g.arc(x, y - 10 - my * 20 * a.z, r, 0, 7); g.fill();
      if (a.z > 0.82) { // las más cercanas tienen destello
        g.fillRect(x - r * 4, y - 10.3 - my * 20 * a.z, r * 8, 0.6);
        g.fillRect(x - 0.3, y - 10 - r * 4 - my * 20 * a.z, 0.6, r * 8);
      }
    }
    if (!fugaz && t > proxima) fugaz = { x: W * (0.2 + Math.random() * 0.8), y: H * Math.random() * 0.45, t, s: Math.random() < 0.5 ? -1 : 1 };
    if (fugaz) {
      const k = (t - fugaz.t) / 900;
      if (k >= 1) { fugaz = null; proxima = t + 3500 + Math.random() * 5000; }
      else {
        const x = fugaz.x + fugaz.s * k * 380, y = fugaz.y + k * 190, s = fugaz.s * 120;
        const estela = g.createLinearGradient(x, y, x - s, y - 60);
        estela.addColorStop(0, "#fff3cb"); estela.addColorStop(1, "#f2cf7e00");
        g.globalAlpha = Math.sin(k * Math.PI); g.strokeStyle = estela; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - s, y - 60); g.stroke();
      }
    }
    if (!quieto && !document.hidden) requestAnimationFrame(pintar);
  };
  medir();
  addEventListener("resize", () => { medir(); if (quieto) pintar(0); });
  if (quieto) { proxima = Infinity; pintar(0); return; }
  requestAnimationFrame(pintar);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(pintar); });
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5;
  }, { passive: true });
})();
