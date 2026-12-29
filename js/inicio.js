/* MEXVIRA · Inicio: bandas con video, carrusel, mosaico y cintas */
/* ===== Inicio dinámico ===== */
(function(){
  const flecha = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const estrella = '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 0C55 35 65 45 100 50 65 55 55 65 50 100 45 65 35 55 0 50 35 45 45 35 50 0z"/></svg>';
  const cel = matchMedia("(max-width:700px)").matches;
  const ahorro = navigator.connection && navigator.connection.saveData;

  /* Frases grandes: aparecen completas, una sola vez */
  const verFrase = "IntersectionObserver" in window && !reducir ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("ver"); verFrase.unobserve(e.target); } }), {threshold:.15}) : null;
  document.querySelectorAll(".frase").forEach(f => {
    const claves = (f.dataset.claves || "").split("|");
    f.innerHTML = f.textContent.trim().split(/\s+/).map(w => `<span class="pal${claves.includes(w) ? " clave" : ""}">${esc(w)}</span>`).join(" ");
    if(verFrase) verFrase.observe(f); else f.classList.add("ver");
  });
  /* Cintas, mosaico y demos: solo se mueven cuando se ven */
  if("IntersectionObserver" in window){
    const mov = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("fuera", !e.isIntersecting)), {rootMargin:"80px"});
    document.querySelectorAll(".mosaico, .cinta-pista, .plataformas, .carrusel").forEach(x => mov.observe(x));
  }

  /* Carrusel de servicios */
  const CARRUSEL = SERV_CATS;
  const car = document.getElementById("carrusel");
  if(car){
    car.innerHTML = CARRUSEL.map((c,i) => `<a class="car-card" href="#servicios?cat=${c.cat}">
      ${c.vid ? `<video muted loop playsinline preload="none" ${vidAttr(c.vid, true)}></video><span class="car-video">Video</span>` : `<img src="${c.img}" alt="" loading="lazy" width="900" height="1125">`}
      <span class="car-num">0${i+1}</span>
      <div class="car-txt"><h3>${esc(c.t)}${flecha}</h3><p>${esc(c.d)}</p></div></a>`).join("")
      + `<a class="car-card final" href="#servicios"><b>Ver todos los servicios y paquetes</b><span>${flecha}</span></a>`;
    const prog = document.getElementById("carProg"), btns = document.querySelectorAll(".car-btn");
    const paso = () => (car.querySelector(".car-card").offsetWidth + 20);
    const act = () => {
      const max = car.scrollWidth - car.clientWidth, x = car.scrollLeft;
      const vis = car.clientWidth / car.scrollWidth;
      prog.style.transform = `translateX(${max ? (x / max) * (1 - vis) * 100 / vis : 0}%) scaleX(1)`;
      prog.style.width = (vis * 100) + "%";
      btns[0].disabled = x < 4; btns[1].disabled = x > max - 4;
    };
    car.addEventListener("scroll", act, {passive:true}); addEventListener("resize", act);
    btns.forEach(b => b.addEventListener("click", () => car.scrollBy({left: paso() * +b.dataset.dir * (cel ? 1 : 2), behavior: reducir ? "auto" : "smooth"})));
    car.addEventListener("keydown", e => { if(e.key === "ArrowRight" || e.key === "ArrowLeft"){ e.preventDefault(); car.scrollBy({left: paso() * (e.key === "ArrowRight" ? 1 : -1), behavior:"smooth"}); } });
    /* arrastrar con el mouse */
    let x0 = 0, s0 = 0, abajo = false, movio = false;
    car.addEventListener("pointerdown", e => { if(e.pointerType !== "mouse") return; abajo = true; movio = false; x0 = e.clientX; s0 = car.scrollLeft; });
    addEventListener("pointermove", e => { if(!abajo) return; const dx = e.clientX - x0; if(Math.abs(dx) > 5){ movio = true; car.classList.add("arrastrando"); } if(movio) car.scrollLeft = s0 - dx; });
    addEventListener("pointerup", () => { if(!abajo) return; abajo = false; if(movio){ const p = paso(); car.classList.remove("arrastrando"); car.scrollTo({left: Math.round(car.scrollLeft / p) * p, behavior:"smooth"}); } });
    car.addEventListener("click", e => { if(movio){ e.preventDefault(); movio = false; } }, true);
    car.addEventListener("dragstart", e => e.preventDefault());
    if("IntersectionObserver" in window && !reducir){ const o = new IntersectionObserver(es => { if(es[0].isIntersecting){ car.classList.add("ver"); o.disconnect(); } }, {threshold:.15}); o.observe(car); } else car.classList.add("ver");
    car.scrollLeft = 0; requestAnimationFrame(act); setTimeout(act, 400);
  }

  /* Mosaico inclinado */
  document.querySelectorAll(".mo-pista").forEach(p => {
    const imgs = p.dataset.imgs.split(",").map(n => `<img src="img/marketing/${n}.webp" alt="" loading="lazy" width="900" height="1125">`).join("");
    p.innerHTML = imgs + imgs;
  });

  /* Cintas en movimiento */
  /* Clientes reales. Para agregar: {nombre:"Marca", logo:"img/clientes/archivo.webp", url:"enlace"} */
  const CLIENTES = [
    {nombre:"Esta Perrón", logo:"img/clientes/estaperron.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/"}
  ];
  document.querySelectorAll(".cinta-txt .cinta-pista[data-items]").forEach(p => { const h = p.dataset.items.split("|").map(t => `<span>${esc(t)}${estrella}</span>`).join(""); p.innerHTML = h + h + h + h; });
  const ci = document.getElementById("cintaImg");
  if(ci){ const h = GALERIA.map(g => `<div class="c-tile"><img src="${esc(g.f)}" alt="${esc(g.t)}" loading="lazy" width="${g.w}" height="${g.h}"><span>${esc(g.t)}</span></div>`).join(""); ci.innerHTML = h + h.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"'); }
  document.querySelectorAll(".cinta-logos-pista").forEach(cl => {
    const reales = CLIENTES.map(c => `<a class="c-logo" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(c.nombre)}"><img src="${esc(c.logo)}" alt="${esc(c.nombre)}" loading="lazy"></a>`);
    /* Con pocos clientes se muestran fijos, sin repetirlos; desde 6 vuelven a pasar en movimiento */
    if(CLIENTES.length < 6){ cl.classList.add("fija"); cl.innerHTML = reales.join(""); return; }
    cl.innerHTML = reales.join("") + reales.join("");
  });
  document.querySelectorAll(".cinta-pista").forEach(p => p.style.setProperty("--t", (p.dataset.vel || 40) + "s"));

  /* Videos de fondo y de tarjetas: máximo uno de fondo y uno de tarjeta a la vez. Esperan a que dejes
     de deslizar y a tener carga suficiente; mientras tanto se ve su imagen fija. */
  const activa = v => { const t = v.closest("section.tab"); return t && t.classList.contains("activa"); };
  const lento = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;
  const vids = new Set(), vistos = new Set();
  let ov = null, tVid;
  const fuente = v => {
    /* Los fondos de Pexels van muy oscuros: basta la versión ligera. Los ejemplos usan la grande en computadora. */
    const ligera = cel || (/^https/.test(v.dataset.src) && !v.closest("#ejDetalle"));
    return (ligera && v.dataset.srcCel) || v.dataset.src;
  };
  const reproducir = v => {
    if(!v.src){ v.preload = "auto"; v.src = fuente(v); }
    if(v.readyState >= 4) v.play().catch(() => {});
    else v.oncanplaythrough = () => { v.oncanplaythrough = null; if(v.dataset.toca) v.play().catch(() => {}); };
  };
  const elegir = () => {
    const centro = innerHeight / 2, cerca = [...vistos].filter(v => v.isConnected && activa(v)).map(v => { const r = v.getBoundingClientRect(); return [Math.abs(r.top + r.height / 2 - centro), v]; }).sort((a,b) => a[0] - b[0]).map(x => x[1]);
    const fondo = cerca.find(v => v.closest(".bm-fondo")), tarjeta = cerca.find(v => !v.closest(".bm-fondo"));
    vids.forEach(v => {
      if(!v.isConnected){ if(ov) ov.unobserve(v); vids.delete(v); vistos.delete(v); return; }
      if(v === fondo || v === tarjeta){ v.dataset.toca = "1"; reproducir(v); } else { delete v.dataset.toca; v.pause(); }
    });
  };
  const programar = () => { clearTimeout(tVid); tVid = setTimeout(elegir, 220); };
  if(!reducir && !ahorro && !lento && "IntersectionObserver" in window){
    ov = new IntersectionObserver(es => { es.forEach(e => { if(e.isIntersecting) vistos.add(e.target); else { vistos.delete(e.target); delete e.target.dataset.toca; e.target.pause(); } }); programar(); }, {threshold:.25});
    addEventListener("scroll", programar, {passive:true});
    addEventListener("hashchange", programar);
  }
  /* La imagen fija de cada video se descarga poco antes de verse; las de otras pestañas, hasta abrirlas */
  const ponerFija = v => { if(v.dataset.poster){ v.poster = v.dataset.poster; delete v.dataset.poster; } };
  const of = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ ponerFija(e.target); of.unobserve(e.target); } }), {rootMargin:"900px"}) : null;
  window.mxVideos = raices => raices.forEach(r => r.querySelectorAll("video[data-src]").forEach(v => { if(v.dataset.poster){ if(of) of.observe(v); else ponerFija(v); } if(ov && !vids.has(v)){ vids.add(v); ov.observe(v); } }));
  window.mxVideos([document]);
})();


