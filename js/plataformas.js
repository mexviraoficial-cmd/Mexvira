/* MEXVIRA · Plataformas interactivas */
/* Plataformas interactivas */
(function(){
  const caja = document.getElementById("plataformas"); if(!caja) return;
  const lista = caja.querySelector(".pl-tabs"), ind = lista.querySelector(".pl-ind"), panel = document.getElementById("plPanel");
  const corazon = '<svg class="m-cor" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.5 1.1 5.1 3 1.6-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>';
  const DEMOS = {
    fb:'<div class="m-fb"><div class="m-cab"><i></i><s></s></div><div class="m-img"></div><div class="m-reac"><i></i><i></i><s></s></div></div>',
    ig:'<div class="m-ig"><div class="m-hist"><i></i><i></i><i></i><i></i></div><div class="m-grid">' + "<span></span>".repeat(9) + '</div></div>',
    tt:'<div class="m-tel m-tt"><div class="m-pant">' + corazon.repeat(3) + '<div class="m-lado"><i></i><i></i><i></i></div><div class="m-txt"><s></s><s></s></div></div></div>',
    go:'<div class="m-go"><div class="m-mapa"><i class="m-pin"></i></div><div class="m-dat"><s></s><div class="m-est"><i></i><i></i><i></i><i></i><i></i></div><div class="m-bts"><b></b><b></b></div></div></div>',
    wa:'<div class="m-wa"><div class="m-b">Hola, ¿qué tienen disponible?</div><div class="m-b yo">Aquí está nuestro catálogo</div><div class="m-b">Quiero hacer un pedido</div><div class="m-b yo">¡Listo! Te lo preparamos</div></div>'
  };
  PLATAFORMAS.forEach((p,i) => lista.insertAdjacentHTML("beforeend",
    `<button class="pl-tab" role="tab" type="button" id="pl-${p.id}" aria-controls="plPanel" aria-selected="false" tabindex="-1" data-i="${i}"><span class="pl-ico">${ico(p.ico)}</span>${esc(p.nombre)}<span class="pl-barra"><i></i></span></button>`));
  const tabs = [...lista.querySelectorAll(".pl-tab")];
  const fondos = caja.querySelector(".pl-fondos");
  fondos.innerHTML = PLATAFORMAS.map(p => `<img src="${p.fondo}" alt="" loading="lazy">`).join("");
  const imgsF = [...fondos.children];
  let actual = -1, timer = null, auto = !reducir, visible = false, pausa = false;
  const T = 6000;
  function mover(){
    const b = tabs[actual]; if(!b || !lista.offsetWidth) return;
    ind.style.width = b.offsetWidth + "px"; ind.style.height = b.offsetHeight + "px";
    ind.style.translate = `${b.offsetLeft}px ${b.offsetTop}px`;
  }
  function trabajosHTML(p){
    if(!p.trabajos.length) return `<div class="pl-vacio"><p>${marc("[PENDIENTE: trabajos en " + p.nombre + " con marcas o creadores]")}</p><p>Pídenos ejemplos por WhatsApp y te los enseñamos.</p></div>`;
    return p.trabajos.map(t => `<a class="pl-trabajo" href="${esc(t.url||"#")}" ${t.url ? 'target="_blank" rel="noopener"' : ""}><img src="${esc(t.foto)}" alt="${esc(t.marca)}" width="96" height="72" loading="lazy"><span><small>${esc(t.tipo)}</small><b>${esc(t.marca)}</b><p>${esc(t.desc)}</p></span></a>`).join("");
  }
  function elegir(i, foco){
    if(i === actual) return;
    actual = i; const p = PLATAFORMAS[i];
    imgsF.forEach((im,j) => im.classList.toggle("on", j === i));
    tabs.forEach((b,j) => { const on = j === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "pl-" + p.id);
    panel.innerHTML = `<div class="pl-info pl-entra"><span class="pl-chip">${ico(p.ico)}${esc(p.nombre)}</span><h3>${esc(p.titulo)}</h3><p>${esc(p.desc)}</p><ul>${p.hace.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="pl-botones"><a class="btn btn-verde" data-wa data-msg="${esc(p.msg)}" href="#">${ico("i-wa")}Lo quiero</a><a class="btn btn-borde" href="#servicios?cat=${p.cat}">Ver servicios</a></div></div>
      <div class="pl-lado pl-entra"><div class="pl-demo"><img src="${p.foto}" alt="" width="900" height="1125"><span class="pl-etq">${ico(p.ico)}${esc(p.nombre)}</span></div>
      <div class="pl-trabajos"><h4>Trabajos en ${esc(p.nombre)}</h4>${trabajosHTML(p)}</div></div>`;
    enlazarWa(panel);
    mover();
    if(foco) tabs[i].focus({preventScroll:true});
    if(lista.scrollWidth > lista.clientWidth){ const b = tabs[i]; lista.scrollTo({left: b.offsetLeft - (lista.clientWidth - b.offsetWidth)/2, behavior: reducir ? "auto" : "smooth"}); }
    programar();
  }
  function programar(){
    clearTimeout(timer);
    caja.classList.toggle("pl-auto", auto);
    if(!auto || !visible || pausa) return;
    timer = setTimeout(() => elegir((actual + 1) % tabs.length), T);
  }
  function detener(){ auto = false; clearTimeout(timer); caja.classList.remove("pl-auto"); }
  lista.style.setProperty("--pl-t", T + "ms");
  tabs.forEach((b,i) => b.addEventListener("click", () => { detener(); elegir(i, true); }));
  lista.addEventListener("keydown", e => {
    const k = {ArrowRight:1, ArrowLeft:-1}[e.key]; if(!k) return;
    e.preventDefault(); detener(); elegir((actual + k + tabs.length) % tabs.length, true);
  });
  const pausar = v => { pausa = v; caja.classList.toggle("pl-pausa", v); if(v) clearTimeout(timer); else programar(); };
  caja.addEventListener("pointerenter", e => { if(e.pointerType === "mouse") pausar(true); });
  caja.addEventListener("pointerleave", e => { if(e.pointerType === "mouse") pausar(false); });
  panel.addEventListener("pointerdown", detener);
  if("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; programar(); }, {threshold:.35}).observe(caja);
  addEventListener("resize", () => { ind.style.transition = "none"; mover(); void ind.offsetWidth; ind.style.transition = ""; });
  addEventListener("hashchange", () => setTimeout(mover, 60));
  if(document.fonts) document.fonts.ready.then(mover);
  ind.style.transition = "none"; elegir(0); void ind.offsetWidth; ind.style.transition = "";
})();

