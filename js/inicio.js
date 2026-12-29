/* MEXVIRA · Inicio: bandas con video, carrusel, mosaico y cintas */
/* ===== Inicio dinámico ===== */
(function(){
  const flecha = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const estrella = '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 0C55 35 65 45 100 50 65 55 55 65 50 100 45 65 35 55 0 50 35 45 45 35 50 0z"/></svg>';
  const cel = matchMedia("(max-width:700px)").matches;

  /* Frases grandes: aparecen completas, una sola vez */
  const verFrase = "IntersectionObserver" in window && !reducir ? new IntersectionObserver(es => { const n = es.filter(e => e.isIntersecting).map(e => e.target); n.forEach(x => verFrase.unobserve(x)); if(n.length) entrar(n); }, {threshold:.01}) : null;
  document.querySelectorAll(".frase").forEach(f => {
    const claves = (f.dataset.claves || "").split("|");
    f.innerHTML = f.textContent.trim().split(/\s+/).map(w => `<span class="pal${claves.includes(w) ? " clave" : ""}">${esc(w)}</span>`).join(" ");
    if(verFrase) verFrase.observe(f); else f.classList.add("ver");
  });
  /* Cintas y mosaico: se mueve uno a la vez y solo cuando se ve */
  if("IntersectionObserver" in window){
    /* Solo el último que entró a la pantalla; los demás esperan quietos */
    const enVista = new Set(), continuos = document.querySelectorAll(".mosaico, .cinta-pista");
    const mov = new IntersectionObserver(es => { es.forEach(e => { enVista.delete(e.target); if(e.isIntersecting) enVista.add(e.target); }); const uno = [...enVista].pop(); continuos.forEach(x => x.classList.toggle("fuera", x !== uno)); });
    continuos.forEach(x => { x.classList.add("fuera"); mov.observe(x); });
  }

  /* Carrusel de servicios */
  const CARRUSEL = SERV_CATS;
  const car = document.getElementById("carrusel");
  if(car){
    car.innerHTML = CARRUSEL.map((c,i) => `<a class="car-card" href="#servicios?cat=${c.cat}">
      ${c.vid ? `<video muted loop playsinline preload="none" ${vidAttr(c.vid, true)}></video><span class="car-video">Video</span>` : `<img ${tam(c.img, 900, 600, "(max-width:700px) 78vw, 350px")} alt="" loading="lazy" width="900" height="1125">`}
      <span class="car-num">0${i+1}</span>
      <div class="car-txt"><h3>${esc(c.t)}${flecha}</h3><p>${esc(c.d)}</p></div></a>`).join("")
      + `<a class="car-card final" href="#servicios"><b>Ver todos los servicios y paquetes</b><span>${flecha}</span></a>`;
    const prog = document.getElementById("carProg"), btns = document.querySelectorAll(".car-btn");
    const paso = () => (car.querySelector(".car-card").offsetWidth + 20);
    const act = () => {
      const max = car.scrollWidth - car.clientWidth, x = car.scrollLeft;
      const vis = car.clientWidth / car.scrollWidth;
      prog.style.transform = `translateX(${max ? (x / max) * (1 - vis) * 100 / vis : 0}%) scaleX(1)`;
      btns[0].disabled = x < 4; btns[1].disabled = x > max - 4;
    };
    car.addEventListener("scroll", act, {passive:true}); const medir = () => { prog.style.width = (car.clientWidth / car.scrollWidth * 100) + "%"; act(); }; addEventListener("resize", medir);
    btns.forEach(b => b.addEventListener("click", () => car.scrollBy({left: paso() * +b.dataset.dir * (cel ? 1 : 2), behavior: reducir ? "auto" : "smooth"})));
    car.addEventListener("keydown", e => { if(e.key === "ArrowRight" || e.key === "ArrowLeft"){ e.preventDefault(); car.scrollBy({left: paso() * (e.key === "ArrowRight" ? 1 : -1), behavior:"smooth"}); } });
    /* arrastrar con el mouse */
    let x0 = 0, s0 = 0, abajo = false, movio = false;
    car.addEventListener("pointerdown", e => { if(e.pointerType !== "mouse") return; abajo = true; movio = false; x0 = e.clientX; s0 = car.scrollLeft; });
    addEventListener("pointermove", e => { if(!abajo) return; const dx = e.clientX - x0; if(Math.abs(dx) > 5){ movio = true; car.classList.add("arrastrando"); } if(movio) car.scrollLeft = s0 - dx; });
    addEventListener("pointerup", () => { if(!abajo) return; abajo = false; if(movio){ const p = paso(); car.classList.remove("arrastrando"); car.scrollTo({left: Math.round(car.scrollLeft / p) * p, behavior:"smooth"}); } });
    car.addEventListener("click", e => { if(movio){ e.preventDefault(); movio = false; } }, true);
    car.addEventListener("dragstart", e => e.preventDefault());
    car.classList.add("ver");
    car.scrollLeft = 0; requestAnimationFrame(medir); setTimeout(medir, 400);
  }

  /* Mosaico inclinado */
  document.querySelectorAll(".mo-pista").forEach(p => {
    const imgs = p.dataset.imgs.split(",").map(n => `<img ${tam(`img/marketing/${n}.webp`, 900, 600, "(max-width:700px) 45vw, 300px")} alt="" loading="lazy" width="900" height="1125">`).join("");
    p.innerHTML = imgs + imgs;
  });

  /* Cintas en movimiento */
  /* Clientes reales. Para agregar: {nombre:"Marca", logo:"img/clientes/archivo.webp", url:"enlace"} */
  const CLIENTES = [
    {nombre:"Esta Perrón", logo:"img/clientes/estaperron.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/"}
  ];
  document.querySelectorAll(".cinta-txt .cinta-pista[data-items]").forEach(p => { const h = p.dataset.items.split("|").map(t => `<span>${esc(t)}${estrella}</span>`).join(""); p.innerHTML = h + h + h + h; });
  const ci = document.getElementById("cintaImg");
  if(ci){ const h = GALERIA.map(g => `<div class="c-tile"><img ${tam(esc(g.f), 900, 600, "320px")} alt="${esc(g.t)}" loading="lazy" width="${g.w}" height="${g.h}"><span>${esc(g.t)}</span></div>`).join(""); ci.innerHTML = h + h.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"'); }
  document.querySelectorAll(".cinta-logos-pista").forEach(cl => {
    const reales = CLIENTES.map(c => `<a class="c-logo" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(c.nombre)}"><img src="${esc(c.logo)}" alt="${esc(c.nombre)}" loading="lazy"></a>`);
    /* Con pocos clientes se muestran fijos, sin repetirlos; desde 6 vuelven a pasar en movimiento */
    if(CLIENTES.length < 6){ cl.classList.add("fija"); cl.innerHTML = reales.join(""); return; }
    cl.innerHTML = reales.join("") + reales.join("");
  });
  document.querySelectorAll(".cinta-pista").forEach(p => p.style.setProperty("--t", (p.dataset.vel || 40) + "s"));

  /* Videos (solo computadora): corre uno a la vez, el más cercano al centro. Espera a que dejes de deslizar
     y a tener carga suficiente; mientras tanto se ve su imagen fija. En celular siempre queda la imagen. */
  const activa = v => { const t = v.closest("section.tab"); return t && t.classList.contains("activa"); };
  const vids = new Set(), vistos = new Set();
  let ov = null, tVid;
  /* Los fondos de Pexels van muy oscuros: basta la versión ligera. Los ejemplos usan la grande. */
  const fuente = v => (/^https/.test(v.dataset.src) && !v.closest("#ejDetalle") && v.dataset.srcCel) || v.dataset.src;
  const reproducir = v => {
    if(!v.src){ v.preload = "auto"; v.src = fuente(v); }
    if(v.readyState >= 4) v.play().catch(() => {});
    else v.oncanplaythrough = () => { v.oncanplaythrough = null; if(v.dataset.toca) v.play().catch(() => {}); };
  };
  const elegir = () => {
    const centro = innerHeight / 2;
    const uno = quieto() ? null : [...vistos].filter(v => v.isConnected && activa(v)).map(v => { const r = v.getBoundingClientRect(); return [Math.abs(r.top + r.height / 2 - centro), v]; }).sort((a,b) => a[0] - b[0]).map(x => x[1])[0];
    vids.forEach(v => {
      if(!v.isConnected){ if(ov) ov.unobserve(v); vids.delete(v); vistos.delete(v); return; }
      if(v === uno){ v.dataset.toca = "1"; reproducir(v); } else { delete v.dataset.toca; v.pause(); }
    });
  };
  const programar = () => { clearTimeout(tVid); tVid = setTimeout(elegir, 220); };
  if(!cel && !quieto() && "IntersectionObserver" in window){
    ov = new IntersectionObserver(es => { es.forEach(e => { if(e.intersectionRatio >= .25) vistos.add(e.target); else { vistos.delete(e.target); delete e.target.dataset.toca; e.target.pause(); } }); programar(); }, {threshold:[0,.25,.5,.75,1]});
    addEventListener("hashchange", programar);
  }
  /* La imagen fija de cada video se descarga poco antes de verse; las de otras pestañas, hasta abrirlas */
  const ligera = p => cel ? p.replace("w=1280","w=640").replace(/(img\/video\/[\w-]+?)(-cel)?\.webp/, "$1-cel.webp") : p;
  const ponerFija = v => { if(v.dataset.poster){ v.poster = ligera(v.dataset.poster); delete v.dataset.poster; } };
  const of = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ ponerFija(e.target); of.unobserve(e.target); } }), {rootMargin:"900px"}) : null;
  window.mxVideos = raices => raices.forEach(r => r.querySelectorAll("video[data-src]").forEach(v => { if(v.dataset.poster){ if(of) of.observe(v); else ponerFija(v); } if(ov && !vids.has(v)){ vids.add(v); ov.observe(v); } }));
  window.mxVideos([document]);
})();


