/* MEXVIRA · Cambio de pestaña según la dirección (#servicios, #portafolio...) */
/* Pestañas por hash (#servicios?cat=redes, #portafolio?ej=la-panga) */
const TABS = ["inicio","servicios","portafolio","nosotros","como-trabajamos","contacto"];
const TITULOS = {inicio:"", servicios:"Servicios", portafolio:"Ejemplos de páginas", nosotros:"Nosotros", "como-trabajamos":"Cómo trabajamos", contacto:"Contacto"};
const tituloBase = document.title;
function mostrar(){
  const [h, qs] = location.hash.slice(1).split("?");
  const id = TABS.includes(h) ? h : "inicio";
  document.querySelectorAll("section.tab").forEach(s => s.classList.toggle("activa", s.id === id));
  document.querySelectorAll("nav.menu a, nav.tabs a").forEach(a => a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  let titulo = TITULOS[id];
  if(id === "servicios"){
    const cat = qs !== undefined ? new URLSearchParams(qs).get("cat") : "";
    filtroCat = CATEGORIAS.some(c => c.id === cat) ? cat : "";
    mostrados = POR_PAGINA; pintarServicios();
    const info = pintarDetalle(filtroCat);
    if(info) titulo = info.t;
  }
  if(id === "portafolio"){
    const ej = pintarEjemplo(qs !== undefined ? new URLSearchParams(qs).get("ej") : "");
    if(ej) titulo = ej.titulo;
  }
  document.title = titulo ? titulo + " | MEXVIRA" : tituloBase;
  pintarMigas(id, titulo);
  const sec = document.getElementById(id);
  delete document.documentElement.dataset.tab;
  /* Reinicia las animaciones de entrada cada vez que se abre la pestaña */
  sec.querySelectorAll(".anim.visto").forEach(el => { el.classList.remove("visto", "mueve"); });
  void sec.offsetHeight;
  fotos(sec); animar(sec); moverIndicador();
  if(panel.classList.contains("abierto")) cerrarPanel();
  window.scrollTo(0,0); revisarTop();
}
addEventListener("hashchange", mostrar);
enlazarWa();
pintarCot();
mostrar();
