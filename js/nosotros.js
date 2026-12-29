/* MEXVIRA · Nosotros: línea de tiempo que avanza al llegar a cada paso */
(() => {
  const linea = document.getElementById("nosLinea");
  if(!linea) return;
  const pasos = [...linea.children];
  let van = 0;
  const hasta = n => { if(n <= van) return; van = n; linea.style.setProperty("--p", n / pasos.length); pasos.forEach((li, i) => li.classList.toggle("on", i < n)); };
  if(!("IntersectionObserver" in window)) return hasta(pasos.length);
  const o = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ hasta(pasos.indexOf(e.target) + 1); o.unobserve(e.target); } }), {rootMargin:"0px 0px -30% 0px"});
  pasos.forEach(li => o.observe(li));
})();
