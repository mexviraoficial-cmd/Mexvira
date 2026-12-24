/* MEXVIRA · Videos de la portada, avisos flotantes y ajuste de textos */
/* Videos de fondo de la portada: se turnan con un fundido suave */
(() => {
  const caja = document.querySelector(".video-fondo"), b = document.getElementById("videoControl");
  if(!caja || !b) return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData){ b.hidden = true; return; }
  const cel = matchMedia("(max-width: 700px)").matches;
  const lista = ["equipo","diseno","tienda","laptop"].map(n => "img/video/" + n + (cel ? "-cel" : "") + ".mp4");
  const [v1, v2] = caja.querySelectorAll("video");
  let i = 0, actual = v1, siguiente = v2, pausado = false;
  const cargar = (v, k) => { v.src = lista[k % lista.length]; v.load(); };
  cargar(actual, 0); cargar(siguiente, 1);
  actual.play().catch(() => {});
  const turno = () => {
    if(pausado) return;
    i++;
    siguiente.currentTime = 0;
    siguiente.play().catch(() => {});
    siguiente.classList.add("activo"); actual.classList.remove("activo");
    const viejo = actual; actual = siguiente; siguiente = viejo;
    setTimeout(() => { viejo.pause(); cargar(viejo, i + 1); }, 1300);
  };
  [v1, v2].forEach(v => v.addEventListener("timeupdate", () => {
    if(v === actual && v.duration && v.currentTime > v.duration - 1.2 && !v.dataset.cambio){ v.dataset.cambio = "1"; turno(); }
  }));
  [v1, v2].forEach(v => v.addEventListener("play", () => { delete v.dataset.cambio; }));
  b.onclick = () => {
    pausado = !pausado;
    if(pausado){ actual.pause(); b.textContent = "Reproducir video"; } else { actual.play().catch(() => {}); b.textContent = "Pausar video"; }
    b.setAttribute("aria-pressed", String(pausado));
  };
  const enInicio = () => document.getElementById("inicio").classList.contains("activa");
  const revisar = () => { if(document.hidden || !enInicio()) actual.pause(); else if(!pausado) actual.play().catch(() => {}); };
  document.addEventListener("visibilitychange", revisar);
  addEventListener("hashchange", () => setTimeout(revisar, 50));
})();
/* Avisos flotantes: siguen un poco al cursor y llevan a su sección */
(() => {
  const mov = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(mov && matchMedia("(pointer: fine)").matches){
    document.querySelectorAll(".hero-img, .cab-img").forEach(caja => {
      const zona = caja.closest(".banda") || caja;
      zona.addEventListener("pointermove", e => {
        const r = zona.getBoundingClientRect();
        caja.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5) * 2);
        caja.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5) * 2);
      });
      zona.addEventListener("pointerleave", () => { caja.style.setProperty("--px", 0); caja.style.setProperty("--py", 0); });
    });
  }
  document.querySelectorAll(".aviso-flota[data-ir]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    const destino = document.getElementById(a.dataset.ir);
    if(!destino) return;
    const ir = () => destino.scrollIntoView({behavior: mov ? "smooth" : "auto", block: "start"});
    const tab = destino.closest("section.tab");
    if(tab && !tab.classList.contains("activa")){ location.hash = "#" + tab.id; setTimeout(ir, 150); } else ir();
  }));
})();
/* Texto justificado sin guiones: ajusta un poco el tamaño de letra y el espaciado
   de cada párrafo para que no queden huecos grandes entre palabras. */
function huecoMax(p){
  const fs = parseFloat(getComputedStyle(p).fontSize), w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let peor = 0, n;
  while((n = w.nextNode())){
    const re = / +/g; let m;
    while((m = re.exec(n.data))){
      const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      const rs = r.getClientRects(); if(rs.length === 1) peor = Math.max(peor, rs[0].width / fs);
    }
  }
  return peor;
}
const ESCALAS = [1, .97, 1.03, .94, 1.06, .92, .9, .88, .86];
const LETRAS = [0, -.01, .01, -.02];
/* Los párrafos de un mismo bloque (por ejemplo, todas las tarjetas de Valores)
   reciben el mismo ajuste para que se vean parejos. */
function grupoDe(p){
  let g = p.parentElement;
  const papa = g.parentElement;
  if(papa && [...papa.children].filter(c => c.className === g.className).length > 1) g = papa;
  return g;
}
function ajustarTexto(raiz){
  const grupos = new Map();
  (raiz || document).querySelectorAll("main p").forEach(p => {
    if(!p.offsetParent) return;
    p.style.fontSize = ""; p.style.letterSpacing = "";
    if(getComputedStyle(p).textAlign !== "justify") return;
    const g = grupoDe(p);
    if(!grupos.has(g)) grupos.set(g, []);
    grupos.get(g).push({p, base: parseFloat(getComputedStyle(p).fontSize)});
  });
  grupos.forEach(ps => {
    const peor = () => ps.reduce((t, x) => t + Math.max(0, huecoMax(x.p) - .45) ** 2, 0);
    const poner = (s, l) => ps.forEach(x => { x.p.style.fontSize = s === 1 ? "" : (x.base * s) + "px"; x.p.style.letterSpacing = l ? l + "em" : ""; });
    let mejor = {h: peor(), s: 1, l: 0};
    if(mejor.h <= .01) return;
    buscar: for(const s of ESCALAS){ for(const l of LETRAS){
      if(s === 1 && l === 0) continue;
      poner(s, l);
      const h = peor();
      if(h < mejor.h - .005) mejor = {h, s, l};
      if(mejor.h <= .01) break buscar;
    } }
    poner(mejor.s, mejor.l);
  });
}
let tAjuste;
function programarAjuste(){ clearTimeout(tAjuste); tAjuste = setTimeout(() => ajustarTexto(document.querySelector("section.tab.activa")), 120); }
addEventListener("resize", programarAjuste);
addEventListener("hashchange", programarAjuste);
new MutationObserver(programarAjuste).observe(document.querySelector("main"), {childList: true, subtree: true});
if(document.fonts) document.fonts.ready.then(programarAjuste);
programarAjuste();

/* Botón flotante de WhatsApp: en Inicio espera a que pase la portada, que ya tiene su propio botón */
(() => {
  const flota = document.querySelector(".wa-flota"), inicio = document.getElementById("inicio"), botones = document.querySelector("#inicio .hero .botones");
  if(!flota || !inicio || !botones) return;
  const revisar = () => flota.classList.toggle("espera", inicio.classList.contains("activa") && botones.getBoundingClientRect().bottom > 68);
  addEventListener("scroll", revisar, {passive:true});
  addEventListener("resize", revisar);
  new MutationObserver(revisar).observe(inicio, {attributes:true, attributeFilter:["class"]});
  revisar();
})();
