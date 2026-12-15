// Solo movimiento: si este archivo no carga, el sitio funciona igual.
(() => {
  if (QUIETO) return;
  const raiz = document.documentElement;
  raiz.classList.add("anima");

  // Dibujos que aparecen al llegar con el scroll
  const ver = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); ver.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll(".anio .sello, .anio ul").forEach((x) => ver.observe(x));

  // Reparto: las cartas salen de una pila debajo de la gata y se dan vuelta
  const mazo = $("#mazo");
  const cartas = [...mazo.querySelectorAll(".carta")];
  const pila = () => {
    const m = mazo.getBoundingClientRect();
    return cartas.map((c, i) => {
      const r = c.getBoundingClientRect();
      return `translate(${m.left + m.width / 2 - r.left - r.width / 2}px, ${m.top - r.top + i * 2}px) rotate(${(i % 2 ? 1 : -1) * (i + 1) * 0.8}deg)`;
    });
  };
  const curva = "cubic-bezier(.2,.75,.2,1)";
  const salidas = pila();
  const movs = cartas.flatMap((c, i) => {
    c.parentElement.style.zIndex = cartas.length - i;
    const viaje = c.animate([{ transform: salidas[i] }, { transform: "none" }],
      { duration: 850, delay: i * 130, easing: curva, fill: "backwards" });
    const giro = c.firstElementChild.animate(
      [{ transform: "rotateY(180deg)" }, { transform: "translateZ(60px) rotateY(90deg)", offset: 0.5 }, { transform: "rotateY(0deg)" }],
      { duration: 900, delay: 650 + i * 130, easing: "cubic-bezier(.45,.05,.25,1)", fill: "backwards" });
    viaje.pause(); giro.pause();
    giro.finished.then(() => c.classList.add("lista"), () => {});
    return [viaje, giro];
  });
  let repartido = false;
  const repartir = () => {
    if (repartido) return;
    repartido = true;
    movs.forEach((m) => m.play());
  };
  const llega = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    llega.disconnect();
    setTimeout(repartir, Math.max(0, 1500 - performance.now()));
  }, { rootMargin: "0px 0px -12% 0px" });
  llega.observe(mazo);
  // Si cambia el ancho antes de repartir, la pila ya no coincide: se muestran directo.
  // (En el celular la barra del navegador cambia solo el alto, y eso no importa.)
  const ancho = innerWidth;
  addEventListener("resize", () => {
    if (repartido || innerWidth === ancho) return;
    repartido = true;
    movs.forEach((m) => m.finish());
  });

  // Inclinación y reflejo del oro según el puntero
  if (matchMedia("(hover: hover)").matches) cartas.forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", (x - 0.5) * 22 + "deg");
      c.style.setProperty("--rx", (0.5 - y) * 16 + "deg");
      c.style.setProperty("--luz", 100 - x * 100 + "%");
    });
    c.addEventListener("pointerleave", () => ["--rx", "--ry", "--luz"].forEach((p) => c.style.removeProperty(p)));
  });
})();
