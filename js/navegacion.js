/* MEXVIRA · Ruta del pie, enlaces internos y menús desplegables */
/* Ruta en el pie de página */
function pintarMigas(id, titulo){
  const m = document.getElementById("migas"); if(!m) return;
  const partes = ['<a href="#inicio">Inicio</a>'];
  if(id === "servicios" && filtroCat){ partes.push('<a href="#servicios">Servicios</a>', `<span>${esc(titulo)}</span>`); }
  else if(id === "portafolio" && titulo !== TITULOS.portafolio){ partes.push('<a href="#portafolio">Ejemplos</a>', `<span>${esc(titulo)}</span>`); }
  else if(id !== "inicio") partes.push(`<span>${esc(titulo || "")}</span>`);
  m.innerHTML = partes.join('<span class="sep" aria-hidden="true">»</span>');
}
/* Enlaces que llevan a una sección de la página */
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-ir]:not(.aviso-flota)"); if(!a) return;
  const destino = document.getElementById(a.dataset.ir); if(!destino) return;
  e.preventDefault();
  const tab = destino.closest("section.tab");
  const ir = () => destino.scrollIntoView({behavior: reducir ? "auto" : "smooth", block:"start"});
  if(tab && !tab.classList.contains("activa")){ location.hash = "#" + tab.id; setTimeout(ir, 150); } else ir();
});

/* Menús desplegables de Servicios y Ejemplos */
function menuDesplegable(link, mega){
  if(!link || !mega) return;
  let t;
  const abrir = () => { clearTimeout(t); if(!matchMedia("(min-width:1000px)").matches) return; document.querySelectorAll(".mega.abierto").forEach(x => { if(x !== mega) x.dispatchEvent(new Event("cerrar")); }); mega.style.top = (top_.getBoundingClientRect().bottom + 6) + "px"; mega.classList.add("abierto"); link.setAttribute("aria-expanded","true"); };
  const cerrar = (ya) => { clearTimeout(t); const f = () => { mega.classList.remove("abierto"); link.setAttribute("aria-expanded","false"); }; ya ? f() : (t = setTimeout(f, 180)); };
  [link, mega].forEach(el => { el.addEventListener("mouseenter", abrir); el.addEventListener("mouseleave", () => cerrar()); });
  mega.addEventListener("cerrar", () => cerrar(true));
  link.addEventListener("focus", abrir);
  mega.addEventListener("focusout", e => { if(!mega.contains(e.relatedTarget) && e.relatedTarget !== link) cerrar(true); });
  link.addEventListener("blur", e => { if(!mega.contains(e.relatedTarget)) cerrar(); });
  mega.addEventListener("click", e => { if(e.target.closest("a")) cerrar(true); });
  link.addEventListener("click", () => cerrar(true));
  addEventListener("keydown", e => { if(e.key === "Escape" && mega.classList.contains("abierto")){ cerrar(true); link.focus(); } });
  addEventListener("scroll", () => { if(mega.classList.contains("abierto")) mega.style.top = (top_.getBoundingClientRect().bottom + 6) + "px"; }, {passive:true});
}
$("#megaLista").innerHTML = SERV_CATS.map(c => `<a href="#servicios?cat=${c.cat}">${insignia(INS_CAT[c.cat]).replace("<span","<i").replace(/<\/span>$/,"</i>")}<span><b>${esc(c.t)}</b><small>${esc(c.d)}</small></span></a>`).join("");
$("#megaEjLista").innerHTML = EJEMPLOS.map(e => `<a href="#portafolio?ej=${e.id}">${insEj(e).replace("<span","<i").replace(/<\/span>$/,"</i>")}<span><b>${esc(e.titulo)}</b><small>${esc(e.giro)}</small></span></a>`).join("");
menuDesplegable($("#linkServ"), $("#mega"));
menuDesplegable($("#linkEj"), $("#megaEj"));

