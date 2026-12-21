/* MEXVIRA · Nosotros: contadores y línea de tiempo */
/* Nosotros: contadores y línea de tiempo ligada al scroll */
(() => {
  const sec = document.getElementById("nosotros"), linea = document.getElementById("nosLinea");
  if(!sec) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Contadores: solo los datos reales (data-n); los pendientes se quedan como marcador */
  const contar = el => {
    const fin = +el.dataset.n; if(quieto) return;
    const t0 = performance.now(), dur = 900;
    const paso = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))); if(k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  };
  if("IntersectionObserver" in window){
    const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ contar(e.target); io.unobserve(e.target); } }), {threshold:.6});
    sec.querySelectorAll("[data-n]").forEach(el => io.observe(el));
  }
  if(!linea) return;
  const pasos = [...linea.children];
  let pendiente = false;
  const medir = () => {
    pendiente = false;
    if(!sec.classList.contains("activa")) return;
    const r = linea.getBoundingClientRect(), meta = innerHeight * .65;
    const p = Math.max(0, Math.min(1, (meta - r.top) / r.height));
    linea.style.setProperty("--p", p.toFixed(3));
    pasos.forEach(li => li.classList.toggle("on", li.getBoundingClientRect().top < meta));
  };
  const pedir = () => { if(!pendiente){ pendiente = true; requestAnimationFrame(medir); } };
  addEventListener("scroll", pedir, {passive:true});
  addEventListener("resize", pedir);
  addEventListener("hashchange", () => setTimeout(medir, 80));
  medir();
})();

