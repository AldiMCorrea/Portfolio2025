// Música ambiental generada con Web Audio (composición propia, sin archivos ni derechos de terceros).
function crearMusica(ctx) {
  const salida = ctx.createGain(), suma = ctx.createGain(), limite = ctx.createDynamicsCompressor();
  salida.gain.value = 0;
  suma.gain.value = 4;
  suma.connect(limite).connect(salida).connect(ctx.destination);
  // Reverberación amplia, como de templo
  const eco = ctx.createConvolver(), largo = ctx.sampleRate * 5, sala = ctx.createBuffer(2, largo, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = sala.getChannelData(c);
    for (let i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / largo) ** 3.2;
  }
  eco.buffer = sala;
  const aEco = ctx.createGain();
  aEco.gain.value = 0.5;
  aEco.connect(eco).connect(suma);

  const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
  const nota = ({ f, t, vol, sube, dura, tipo = "sine", filtro, lado = 0, seco = 0.6 }) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), p = ctx.createStereoPanner(), s = ctx.createGain();
    o.type = tipo; o.frequency.value = f; p.pan.value = lado; s.gain.value = seco;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + sube);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    let fin = o;
    if (filtro) { const b = ctx.createBiquadFilter(); b.frequency.value = filtro; o.connect(b); fin = b; }
    fin.connect(g).connect(p);
    p.connect(s).connect(suma);
    p.connect(aEco);
    o.start(t); o.stop(t + dura + 0.1);
  };
  const colchon = (m, t) => [-5, 5].forEach((d) => nota({ f: hz(m) * 2 ** (d / 1200), t, vol: 0.026, sube: 4, dura: 14, tipo: "triangle", filtro: 750, lado: d / 12 }));
  const arpa = (m, t, v) => {
    const lado = Math.random() * 1.2 - 0.6;
    nota({ f: hz(m), t, vol: 0.07 * v, sube: 0.012, dura: 2.6, tipo: "triangle", filtro: 2200, lado });
    nota({ f: hz(m) * 2, t, vol: 0.018 * v, sube: 0.008, dura: 1.2, lado });
  };
  const cuenco = (m, t) => [[1, 0.06, 9], [1.004, 0.05, 9], [2.76, 0.02, 5], [5.4, 0.006, 2.5]].forEach(([k, vol, dura]) => nota({ f: hz(m) * k, t, vol, sube: 0.03, dura, seco: 0.35 }));

  // Re menor 9, Si bemol mayor 7, Sol menor 9, La menor 7: diez segundos cada uno
  const ACORDES = [[38, 50, 57, 60, 64], [34, 53, 58, 62, 69], [43, 50, 58, 62, 69], [45, 52, 55, 60, 64]];
  const ESCALA = [[69, 72, 74, 76, 81], [70, 74, 77, 81, 82], [70, 74, 77, 79, 81], [69, 72, 76, 79, 81]];
  let compas = 0, hora = ctx.currentTime + 0.1;
  const programar = (hasta) => {
    while (hora < hasta) {
      const k = compas % 4;
      ACORDES[k].forEach((m) => colchon(m, hora));
      for (let i = 0; i < 8; i++) if (i === 0 || Math.random() < 0.62) arpa(ESCALA[k][(i * 2 + compas) % 5], hora + 1 + i * 1.125 + Math.random() * 0.05, 0.6 + Math.random() * 0.4);
      if (compas % 2 === 0) cuenco(k ? 62 : 57, hora + 0.2);
      if (Math.random() < 0.6) nota({ f: hz(ESCALA[k][4] + 12), t: hora + 6 + Math.random() * 2, vol: 0.014, sube: 0.01, dura: 4, lado: Math.random() * 1.4 - 0.7, seco: 0.2 });
      hora += 10; compas++;
    }
  };
  return { salida, programar };
}

(() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "musica";
  boton.innerHTML = '<span class="ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="musica-texto"></span>';
  document.body.append(boton);

  const guardado = (v) => { try { return v === undefined ? localStorage.getItem("musica") : localStorage.setItem("musica", v); } catch { return null; } };
  let ctx = null, musica = null, quiere = guardado() !== "no";
  const suena = () => quiere && ctx?.state === "running";
  const mostrar = () => {
    boton.classList.toggle("suena", !!suena());
    boton.querySelector(".musica-texto").textContent = suena() ? "Pausar música" : "Poner música";
  };
  const tocar = () => {
    if (!quiere) return;
    if (!ctx) {
      ctx = new AC();
      musica = crearMusica(ctx);
      ctx.onstatechange = mostrar;
      setInterval(() => { if (suena()) musica.programar(ctx.currentTime + 12); }, 1500);
    }
    ctx.resume().then(() => {
      if (!suena()) return;
      musica.programar(ctx.currentTime + 12);
      const g = musica.salida.gain;
      g.cancelScheduledValues(ctx.currentTime);
      g.setValueAtTime(g.value, ctx.currentTime);
      g.linearRampToValueAtTime(0.75, ctx.currentTime + 2.5);
      mostrar();
    }, () => {});
  };
  const callar = () => {
    if (!ctx) return;
    const g = musica.salida.gain;
    g.cancelScheduledValues(ctx.currentTime);
    g.setValueAtTime(g.value, ctx.currentTime);
    g.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    setTimeout(() => { if (!quiere || document.hidden) ctx.suspend(); }, 550);
  };
  boton.onclick = () => {
    quiere = !suena();
    guardado(quiere ? "si" : "no");
    if (quiere) tocar(); else callar();
    mostrar();
  };
  // Si el navegador bloquea el sonido automático, arranca con el primer toque en cualquier parte
  const primero = (e) => {
    if (boton.contains(e.target)) return;
    if (!suena()) tocar();
    else ["pointerup", "keydown"].forEach((t) => removeEventListener(t, primero));
  };
  ["pointerup", "keydown"].forEach((t) => addEventListener(t, primero));
  document.addEventListener("visibilitychange", () => { if (document.hidden) callar(); else tocar(); });
  mostrar();
  tocar();
})();
