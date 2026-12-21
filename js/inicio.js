/* MEXVIRA · Inicio: bandas con video, carrusel, mosaico y cintas */
/* ===== Inicio dinámico ===== */
(function(){
  const flecha = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const estrella = '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 0C55 35 65 45 100 50 65 55 55 65 50 100 45 65 35 55 0 50 35 45 45 35 50 0z"/></svg>';
  const cel = matchMedia("(max-width:700px)").matches;
  const ahorro = navigator.connection && navigator.connection.saveData;

  /* Frases que se iluminan palabra por palabra */
  const frases = [...document.querySelectorAll(".frase")].map(f => {
    const claves = (f.dataset.claves || "").split("|");
    f.innerHTML = f.textContent.trim().split(/\s+/).map(w => `<span class="pal${claves.includes(w) ? " clave" : ""}">${esc(w)}</span>`).join(" ");
    return [f, [...f.querySelectorAll(".pal")]];
  });
  const pintar = () => frases.forEach(([f, pals]) => {
    if(reducir){ pals.forEach(p => p.classList.add("on")); return; }
    const r = f.getBoundingClientRect(), vh = innerHeight;
    if(!r.height) return;
    const prog = Math.min(1, Math.max(0, (vh * .9 - r.top) / (vh * .5)));
    const n = Math.round(prog * pals.length);
    pals.forEach((p,i) => p.classList.toggle("on", i < n));
  });
  addEventListener("scroll", pintar, {passive:true}); addEventListener("resize", pintar); addEventListener("hashchange", () => setTimeout(pintar, 80)); pintar();

  /* Carrusel de servicios */
  const CARRUSEL = SERV_CATS;
  const car = document.getElementById("carrusel");
  if(car){
    car.innerHTML = CARRUSEL.map((c,i) => `<a class="car-card" href="#servicios?cat=${c.cat}" style="transition-delay:${i*.08}s">
      ${c.vid ? `<video muted loop playsinline preload="none" poster="img/video/${c.vid}-cel.jpg" data-src="img/video/${c.vid}-cel.mp4"></video><span class="car-video">Video</span>` : `<img src="${c.img}" alt="" loading="lazy" width="900" height="1125">`}
      <span class="car-num">0${i+1}</span>
      <div class="car-txt"><h3>${esc(c.t)}${flecha}</h3><p>${esc(c.d)}</p></div></a>`).join("")
      + `<a class="car-card final" href="#servicios" style="transition-delay:${CARRUSEL.length*.08}s"><b>Ver todos los servicios y paquetes</b><span>${flecha}</span></a>`;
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
    {nombre:"Esta Perrón", logo:"img/clientes/estaperron.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/"},
    {nombre:"Hilo Norte", logo:"img/clientes/hilonorte.webp", url:"https://mexviraoficial-cmd.github.io/Hilo-Norte/"}
  ];
  document.querySelectorAll(".cinta-txt .cinta-pista[data-items]").forEach(p => { const h = p.dataset.items.split("|").map(t => `<span>${esc(t)}${estrella}</span>`).join(""); p.innerHTML = h + h + h + h; });
  const ci = document.getElementById("cintaImg");
  if(ci){ const h = GALERIA.map(g => `<div class="c-tile"><img src="${esc(g.f)}" alt="${esc(g.t)}" loading="lazy" width="${g.w}" height="${g.h}"><span>${esc(g.t)}</span></div>`).join(""); ci.innerHTML = h + h.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"'); }
  document.querySelectorAll(".cinta-logos-pista").forEach(cl => {
    const reales = CLIENTES.map(c => `<a class="c-logo" href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(c.nombre)}"><img src="${esc(c.logo)}" alt="${esc(c.nombre)}" loading="lazy"></a>`);
    const vacios = Array.from({length: Math.max(0, 5 - CLIENTES.length)}, () => `<div class="c-logo vacio">${marc("[PENDIENTE: logo de cliente]")}</div>`);
    const h = [...reales, ...vacios].join("");
    cl.innerHTML = h + h + h;
  });
  document.querySelectorAll(".cinta-pista").forEach(p => p.style.setProperty("--t", (p.dataset.vel || 40) + "s"));

  /* Videos de fondo y de tarjetas: solo se reproducen cuando se ven y su pestaña está abierta */
  const activa = v => { const t = v.closest("section.tab"); return t && t.classList.contains("activa"); };
  const vids = new Set();
  let ov = null;
  if(!reducir && !ahorro && "IntersectionObserver" in window){
    ov = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if(e.isIntersecting && activa(v)){
        if(!v.src) v.src = (cel && v.dataset.srcCel) || v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    }), {threshold:.2});
    addEventListener("hashchange", () => setTimeout(() => vids.forEach(v => { if(!v.isConnected){ ov.unobserve(v); vids.delete(v); return; } if(!activa(v)) v.pause(); else { ov.unobserve(v); ov.observe(v); } }), 60));
  }
  window.mxVideos = raices => raices.forEach(r => r.querySelectorAll("video[data-src]").forEach(v => { if(ov && !vids.has(v)){ vids.add(v); ov.observe(v); } }));
  window.mxVideos([document]);
})();


