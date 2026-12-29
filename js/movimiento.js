/* MEXVIRA · Reglas de movimiento: máximo 3 cosas a la vez y versión quieta para equipos lentos */
const raizDoc = document.documentElement;
const esCel = matchMedia("(max-width:700px)").matches;
const quieto = () => raizDoc.classList.contains("quieto");
/* Cuántas cosas se están moviendo ahora (animaciones en marcha y videos) */
const moviendose = () => {
  const s = new Set();
  document.getAnimations().forEach(a => { if(a.playState === "running" && a.effect && a.effect.target && a.currentTime >= a.effect.getTiming().delay && (a.animationName || /transform|translate|scale|opacity/.test(a.transitionProperty))) s.add(a.effect.target); });
  document.querySelectorAll("video").forEach(v => { if(!v.paused) s.add(v); });
  return s.size;
};
/* Entrada de un grupo: se mueven máximo 2 (deja lugar para un video o una cinta); los demás aparecen ya en su lugar */
function entrar(els){
  let cupo = quieto() ? 0 : Math.max(0, 2 - moviendose());
  els.forEach(el => {
    el.classList.add("visto", "ver");
    if(cupo-- <= 0) return;
    el.classList.add("mueve");
    el.addEventListener("animationend", () => el.classList.remove("mueve"), {once:true});
  });
}
/* Imagen en dos tamaños: el navegador elige la chica cuando alcanza */
const tam = (f, grande, chico, sizes) => `src="${f}" srcset="${f.replace(".webp","-chico.webp")} ${chico}w, ${f} ${grande}w" sizes="${sizes}"`;
/* Si el equipo va lento al deslizar dos veces seguidas, pasa a la versión quieta (una sola puede ser por la carga) */
if(!quieto()){
  let malas = 0;
  const probar = () => addEventListener("scroll", () => {
    const t = []; let antes = performance.now();
    const paso = a => {
      t.push(a - antes); antes = a;
      if(t.length < 60) return requestAnimationFrame(paso);
      if(t.filter(x => x > 45).length <= 20) return;
      if(++malas < 2) return setTimeout(probar, 2000);
      raizDoc.classList.add("quieto"); document.querySelectorAll("video").forEach(v => v.pause());
    };
    requestAnimationFrame(paso);
  }, {once:true, passive:true});
  addEventListener("load", () => setTimeout(probar, 3000));
}
