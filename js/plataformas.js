/* MEXVIRA · Plataformas interactivas */
/* Plataformas interactivas */
(function(){
  const caja = document.getElementById("plataformas"); if(!caja) return;
  const lista = caja.querySelector(".pl-tabs"), ind = lista.querySelector(".pl-ind"), panel = document.getElementById("plPanel");
  PLATAFORMAS.forEach((p,i) => lista.insertAdjacentHTML("beforeend",
    `<button class="pl-tab" role="tab" type="button" id="pl-${p.id}" aria-controls="plPanel" aria-selected="false" tabindex="-1" data-i="${i}"><span class="pl-ico">${ico(p.ico)}</span>${esc(p.nombre)}<span class="pl-barra"><i></i></span></button>`));
  const tabs = [...lista.querySelectorAll(".pl-tab")];
  const fondos = caja.querySelector(".pl-fondos");
  fondos.innerHTML = PLATAFORMAS.map(() => `<img alt="">`).join("");
  const imgsF = [...fondos.children];
  let actual = -1, timer = null, auto = !reducir && !esCel, visible = false, pausa = false;
  const T = 6000;
  function mover(){
    const b = tabs[actual]; if(!b || !lista.offsetWidth) return;
    ind.style.width = b.offsetWidth + "px"; ind.style.height = b.offsetHeight + "px";
    ind.style.translate = `${b.offsetLeft}px ${b.offsetTop}px`;
  }
  function trabajosHTML(p){
    return p.trabajos.map(t => `<a class="pl-trabajo" href="${esc(t.url||"#")}" ${t.url ? 'target="_blank" rel="noopener"' : ""}><img src="${esc(t.foto)}" alt="${esc(t.marca)}" width="96" height="72" loading="lazy"><span><small>${esc(t.tipo)}</small><b>${esc(t.marca)}</b><p>${esc(t.desc)}</p></span></a>`).join("");
  }
  /* El fondo de cada plataforma se descarga cuando se elige */
  const ponerFondo = i => { const im = imgsF[i], f = PLATAFORMAS[i].fondo; if(im.getAttribute("src")) return; im.onerror = () => im.style.display = "none"; im.src = esCel ? f.replace("w=1280","w=640") : f; };
  function elegir(i, foco){
    if(i === actual) return;
    actual = i; const p = PLATAFORMAS[i];
    if(visible) ponerFondo(i);
    imgsF.forEach((im,j) => im.classList.toggle("on", j === i));
    tabs.forEach((b,j) => { const on = j === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", "pl-" + p.id);
    panel.innerHTML = `<div class="pl-info pl-entra"><span class="pl-chip">${ico(p.ico)}${esc(p.nombre)}</span><h3>${esc(p.titulo)}</h3><p>${esc(p.desc)}</p><ul>${p.hace.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="pl-botones"><a class="btn btn-verde" data-wa data-msg="${esc(p.msg)}" href="#">${ico("i-wa")}Lo quiero</a><a class="btn btn-borde" href="#servicios?cat=${p.cat}">Ver servicios</a></div></div>
      <div class="pl-lado pl-entra"><div class="pl-demo"><img ${tam(p.foto, 900, 600, "(max-width:899px) 86vw, 620px")} alt="" width="900" height="1125"><span class="pl-etq">${ico(p.ico)}${esc(p.nombre)}</span></div>
      ${p.trabajos.length ? `<div class="pl-trabajos"><h4>Trabajos en ${esc(p.nombre)}</h4>${trabajosHTML(p)}</div>` : ""}</div>`;
    enlazarWa(panel);
    mover();
    if(foco) tabs[i].focus({preventScroll:true});
    if(lista.scrollWidth > lista.clientWidth){ const b = tabs[i]; lista.scrollTo({left: b.offsetLeft - (lista.clientWidth - b.offsetWidth)/2, behavior: reducir ? "auto" : "smooth"}); }
    programar();
  }
  function programar(){
    clearTimeout(timer);
    caja.classList.toggle("pl-auto", auto);
    if(!auto || !visible || pausa || quieto()) return;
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
  if("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if(visible) ponerFondo(actual); programar(); }, {threshold:.2}).observe(caja);
  addEventListener("resize", () => { ind.style.transition = "none"; mover(); void ind.offsetWidth; ind.style.transition = ""; });
  addEventListener("hashchange", () => setTimeout(mover, 60));
  if(document.fonts) document.fonts.ready.then(mover);
  ind.style.transition = "none"; elegir(0); void ind.offsetWidth; ind.style.transition = "";
})();

