/* MEXVIRA · Servicios, ejemplos, galería, filtros, cotización, formulario y animaciones */
/* Servicios */
const unidadTxt = (s, n) => s.unidad === "mes" ? (n === 1 ? "mes" : "meses") : (n === 1 ? s.unidad : s.unidad.replace("ó","o") + (/[aeiou]$/.test(s.unidad) ? "s" : "es"));
function precioHTML(s, op){
  if(op.precio == null) return 'Cotizar <small>precio a tu medida</small>';
  return '<small class="aprox">aprox.</small> ' + pesos(op.precio) + (s.unidad === "mes" ? " <small>/ mes</small>" : " <small>/ " + esc(s.unidad) + "</small>") + (op.d ? `<span class="op-d">${esc(op.d)}</span>` : "");
}
function tarjetaServicio(s){
  const cat = CATEGORIAS.find(c => c.id === s.cat);
  const el = document.createElement("article");
  el.className = "tarjeta servicio anim";
  el.innerHTML = `
    <div class="s-img"><img src="img/marketing/${IMG_CAT[s.cat]}.webp" alt="" loading="lazy" width="900" height="900"></div>
    <div class="cab">${insignia(INS_SERV[s.id])}<span class="cat-tag">${esc(cat.nombre)}</span></div>
    <h3>${esc(s.nombre)}</h3>
    <p>${esc(s.desc)}</p>
    <ul>${s.incluye.map(x => "<li>" + ico("i-check") + esc(x) + "</li>").join("")}</ul>
    <div class="precio" aria-live="polite">${precioHTML(s, s.opciones[0])}</div>
    <div class="controles">
      <div><label for="op-${s.id}">Paquete</label>
        <select id="op-${s.id}">${s.opciones.map((o,i) => `<option value="${i}">${esc(o.n)}</option>`).join("")}</select></div>
      <div><label for="cant-${s.id}">${s.unidad === "mes" ? "Meses" : "Cantidad"}</label>
        <div class="cantidad"><button type="button" aria-label="Menos">−</button><input id="cant-${s.id}" type="number" min="1" max="99" value="1" inputmode="numeric"><button type="button" aria-label="Más">+</button></div></div>
      <button class="btn btn-verde" type="button">Agregar a cotización</button>
    </div>`;
  const sel = el.querySelector("select"), inp = el.querySelector("input"), [menos, mas] = el.querySelectorAll(".cantidad button");
  sel.onchange = () => el.querySelector(".precio").innerHTML = precioHTML(s, s.opciones[sel.value]);
  menos.onclick = () => inp.value = Math.max(1, (+inp.value||1) - 1);
  mas.onclick = () => inp.value = Math.min(99, (+inp.value||1) + 1);
  el.querySelector(".btn").onclick = () => agregar(s.id, +sel.value, Math.max(1, Math.min(99, parseInt(inp.value)||1)));
  return el;
}

/* Ejemplos de páginas */
function maqueta(e){
  const t = e.tema;
  let cuerpo = "";
  if(e.tipo === "catalogo") cuerpo = '<div class="d-grid">' + ["$249","$189","$320","$155"].map(p => "<div>" + p + "</div>").join("") + "</div>";
  else if(e.tipo === "menu") cuerpo = '<div class="d-lista">' + [["Desayunos","$85"],["Comida corrida","$110"],["Especialidad","$145"],["Bebidas","$35"]].map(x => "<div>" + x[0] + "<span>" + x[1] + "</span></div>").join("") + "</div>";
  else if(e.tipo === "citas") cuerpo = '<div class="d-citas">' + ["Lun","Mar","Mié","Jue","Vie","9:00","10:30","12:00","16:00","17:30"].map((x,i) => '<span class="' + (i===7?"on":"") + '">' + x + "</span>").join("") + "</div>";
  else if(e.tipo === "promo") cuerpo = '<div class="d-promo">Oferta de lanzamiento<b>-20%</b>Termina en 03 : 12 : 45</div>';
  else cuerpo = '<div class="d-galeria"><i></i><i></i><i></i><i></i><i></i></div>';
  return `<div class="demo" aria-hidden="true" style="--a:${t.a};--b:${t.b};--c:${t.c}"><div class="demo-win">
    <div class="demo-barra"><i></i><i></i><i></i><span>${esc(e.dominio)}</span></div>
    <div class="demo-pag">
      <div class="d-nav"><b>Tu marca</b><s></s><s></s><s></s></div>
      <div class="d-hero"><div><strong>${esc(e.titular)}</strong><em></em><em class="c"></em><u>${e.tipo==="citas"?"Agendar":"Pedir por WhatsApp"}</u></div><div class="d-img"></div></div>
      ${cuerpo}<span class="d-wa"></span>
    </div></div></div>`;
}
const tarjetaEjemplo = e => e.real ? `<article class="tarjeta ejemplo real anim">
  <a class="demo demo-real" href="${esc(e.url)}" target="_blank" rel="noopener" aria-label="Ver la página de ${esc(e.titulo)}"><div class="demo-win">
    <div class="demo-barra"><i></i><i></i><i></i><span>${esc(e.dominio)}</span></div>
    <img src="${esc(e.foto)}" alt="Portada de la página de ${esc(e.titulo)}" width="960" height="600" loading="lazy"></div></a>
  <div class="cuerpo"><span class="etq etq-real">${esc(e.etq)}</span>
    <h3><a href="#portafolio?ej=${e.id}">${esc(e.titulo)}</a></h3><span class="para">Para: ${esc(e.giro)}</span><p>${esc(e.desc)}</p>
    <div class="botones"><a class="btn btn-verde btn-chico" href="${esc(e.url)}" target="_blank" rel="noopener">Ver la página ${ico("i-diag")}</a>
    <a class="btn btn-borde btn-chico" data-wa data-msg="${esc("Hola MEXVIRA, me gustó la página de " + e.titulo + ". Quiero una así para mi negocio.")}" href="#">${ico("i-wa")}Quiero una así</a></div></div></article>` :
`<article class="tarjeta ejemplo anim">${maqueta(e)}
  <div class="cuerpo"><span class="etq">Diseño de muestra</span>
    <h3><a href="#portafolio?ej=${e.id}">${esc(e.titulo)}</a></h3><span class="para">Para: ${esc(e.giro)}</span><p>${esc(e.desc)}</p>
    <div class="botones"><a class="btn btn-verde btn-chico" data-wa data-msg="${esc("Hola MEXVIRA, me interesa una página web tipo " + e.titulo.toLowerCase() + " para mi negocio.")}" href="#">${ico("i-wa")}Quiero una así</a>
    <a class="btn btn-borde btn-chico" href="#portafolio?ej=${e.id}">Ver a detalle</a></div></div></article>`;
$("#ejemplosInicio").innerHTML = EJEMPLOS.slice(0,3).map(tarjetaEjemplo).join("");

/* Pasos, valores, portafolio y reseñas */
const pasosHTML = PASOS.map((p,i) => `<div class="paso anim"><div class="n">0${i+1}</div><h3>${esc(p[0])}</h3><p>${p[1]}</p></div>`).join("");
$("#pasos").innerHTML = pasosHTML; $("#pasosInicio").innerHTML = pasosHTML;
$("#valores").innerHTML = VALORES.map(v => `<li class="anim"><h3>${esc(v[0])}</h3><p>${esc(v[1])}</p></li>`).join("");
$("#resenas").innerHTML = RESENAS.length ? RESENAS.map(r => `
  <figure class="tarjeta resena anim" style="margin:0">
    <div class="estrellas" aria-label="${r.estrellas} de 5 estrellas">${"★".repeat(r.estrellas)}</div>
    <blockquote style="margin-top:12px">${esc(r.texto)}</blockquote>
    <figcaption class="quien"><span class="inicial" aria-hidden="true">${esc(r.nombre.charAt(0))}</span><strong>${esc(r.nombre)}</strong></figcaption>
  </figure>`).join("") :
  `<div class="vacio-card anim" style="grid-column:1/-1"><h3>¿Ya trabajaste con nosotros?</h3><p>Tu opinión ayuda a otros negocios a conocernos.</p>
   ${ENLACE_RESENAS ? `<a class="btn btn-verde btn-chico" href="${esc(ENLACE_RESENAS)}" target="_blank" rel="noopener">${ico("i-google")}Déjanos tu reseña</a>` : ""}</div>`;
if(RESENAS.length) $("#bloqueResenas").hidden = false;
if(MARCAS.length){ $("#bloqueMarcas").hidden = false; $("#marcas").innerHTML = MARCAS.map(m => `<div class="marca"><img data-foto="${esc(m.f)}" alt="${esc(m.nombre)}"></div>`).join(""); }

/* Galería con visor */
$("#galeria").innerHTML = GALERIA.map((g,i) => `<button class="g-item anim" type="button" data-i="${i}" aria-label="Ver ${esc(g.t)} en grande"><img src="${esc(g.f)}" alt="${esc(g.t)}" width="${g.w}" height="${g.h}" loading="lazy"><span>${esc(g.t)}</span></button>`).join("");
const visor = $("#visor");
$("#galeria").onclick = e => { const b = e.target.closest(".g-item"); if(!b) return; const g = GALERIA[+b.dataset.i];
  $("#visorImg").src = g.f; $("#visorImg").alt = g.t; $("#visorTxt").textContent = g.t;
  if(visor.showModal) visor.showModal(); else window.open(g.f, "_blank"); };
$("#cerrarVisor").onclick = () => visor.close();
visor.addEventListener("click", e => { if(e.target === visor) visor.close(); });

/* Filtros, búsqueda, orden y "Ver más" */
const POR_PAGINA = 12;
let filtroCat = "", mostrados = POR_PAGINA;
$("#filtros").innerHTML = [{id:"",nombre:"Todos"}, ...CATEGORIAS].map(c =>
  `<button class="filtro" type="button" data-cat="${c.id}" aria-pressed="false">${c.id ? insignia(INS_CAT[c.id]) : ""}${esc(c.nombre)}</button>`).join("");
$("#filtros").onclick = e => { const b = e.target.closest(".filtro"); if(!b) return; filtroCat = b.dataset.cat; mostrados = POR_PAGINA; pintarServicios(); };
$("#buscar").oninput = () => { mostrados = POR_PAGINA; pintarServicios(); };
$("#orden").onchange = pintarServicios;
$("#verMas").onclick = () => { mostrados += POR_PAGINA; pintarServicios(); };
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const minPrecio = s => { const p = s.opciones.map(o => o.precio).filter(x => x != null); return p.length ? Math.min(...p) : null; };
/* "Desde $..." en los textos: toma el precio más bajo de ese servicio en datos.js */
document.querySelectorAll("[data-precio-desde]").forEach(el => {
  const s = SERVICIOS.find(x => x.id === el.dataset.precioDesde), p = s && minPrecio(s);
  if(p != null) el.textContent = pesos(p);
});
function pintarServicios(){
  document.querySelectorAll(".filtro").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === filtroCat));
  const t = norm($("#buscar").value.trim());
  let lista = SERVICIOS.filter(s => (!filtroCat || s.cat === filtroCat) &&
    (!t || norm(s.nombre + " " + s.desc + " " + s.incluye.join(" ") + " " + s.opciones.map(o=>o.n).join(" ")).includes(t)));
  const o = $("#orden").value;
  if(o) lista = [...lista].sort((a,b) => {
    const pa = minPrecio(a), pb = minPrecio(b);
    if(pa == null && pb == null) return 0; if(pa == null) return 1; if(pb == null) return -1;
    return o === "asc" ? pa - pb : pb - pa;
  });
  const cont = $("#listaServicios"); cont.innerHTML = "";
  if(!lista.length) cont.innerHTML = '<p class="vacio">No encontramos ese servicio. Escríbenos y lo platicamos.</p>';
  lista.slice(0, mostrados).forEach(s => cont.appendChild(tarjetaServicio(s)));
  $("#verMas").hidden = lista.length <= mostrados;
  animar(cont);
}

/* Cotización (se guarda en el navegador) */
const CLAVE = "mexvira-cotizacion";
let cot = [];
try { cot = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch(e) { cot = []; }
cot = cot.filter(i => SERVICIOS.some(s => s.id === i.id && s.opciones[i.op]));
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(cot)); } catch(e){} pintarCot(); };
function agregar(id, op, cant){
  const ya = cot.find(i => i.id === id && i.op === op);
  if(ya) ya.cant = Math.min(99, ya.cant + cant); else cot.push({id, op, cant});
  guardar(); avisar("Agregado a tu cotización");
}
function pintarCot(){
  const c = $("#cuenta"); c.textContent = cot.length; c.hidden = !cot.length;
  const lista = $("#listaCot");
  if(!cot.length) lista.innerHTML = '<p class="vacio">Tu cotización está vacía.<br><a href="#servicios" data-cerrar style="color:var(--g700);font-weight:600;text-decoration:underline">Ver servicios</a></p>';
  else lista.innerHTML = cot.map((i,k) => {
    const s = SERVICIOS.find(x => x.id === i.id), o = s.opciones[i.op];
    return `<div class="item"><div><h3>${esc(s.nombre)}</h3><small>${esc(o.n)} · ${i.cant} ${esc(unidadTxt(s, i.cant))}</small></div>
      <div style="text-align:right"><strong>${o.precio == null ? "Cotizar" : pesos(o.precio * i.cant)}</strong><br><button class="quitar" data-k="${k}">Quitar</button></div></div>`;
  }).join("");
  let total = 0, pend = 0;
  cot.forEach(i => { const o = SERVICIOS.find(x => x.id === i.id).opciones[i.op]; if(o.precio == null) pend++; else total += o.precio * i.cant; });
  $("#total").textContent = pend && !total ? "Por cotizar" : pesos(total);
  $("#notaTotal").textContent = (pend ? "Algunos servicios se cotizan según tu negocio. " : "") + "Precios aproximados en pesos, antes de IVA. Te confirmamos el precio exacto por WhatsApp.";
  $("#enviarCot").disabled = !cot.length; $("#vaciarCot").hidden = !cot.length;
}
$("#listaCot").onclick = e => {
  if(e.target.matches(".quitar")){ cot.splice(+e.target.dataset.k, 1); guardar(); }
  if(e.target.matches("[data-cerrar]")) cerrarPanel();
};
$("#vaciarCot").onclick = () => { cot = []; guardar(); };
$("#enviarCot").onclick = () => {
  if(!cot.length) return;
  const nombre = $("#cNombre").value.trim(), negocio = $("#cNegocio").value.trim();
  let total = 0, pend = false;
  const lineas = cot.map(i => {
    const s = SERVICIOS.find(x => x.id === i.id), o = s.opciones[i.op];
    if(o.precio == null) pend = true; else total += o.precio * i.cant;
    return `- ${s.nombre} (${o.n}) x ${i.cant} ${unidadTxt(s, i.cant)}: ${o.precio == null ? "por cotizar" : pesos(o.precio * i.cant)}`;
  });
  const partes = ["Hola MEXVIRA, quiero cotizar estos servicios:", "", ...lineas, "",
    total ? "Total aproximado (antes de IVA): " + pesos(total) + (pend ? " + servicios por cotizar" : "") : "Total: por cotizar"];
  if(nombre) partes.push("Nombre: " + nombre);
  if(negocio) partes.push("Negocio: " + negocio);
  abrirWa(partes.join("\n"));
};
const velo = $("#velo"), panel = $("#panel");
let ultimoFoco = null;
function abrirPanel(){ ultimoFoco = document.activeElement; panel.classList.add("abierto"); velo.classList.add("abierto"); panel.setAttribute("aria-hidden","false"); setTimeout(() => $("#cerrarPanel").focus(), 50); }
function cerrarPanel(){ panel.classList.remove("abierto"); velo.classList.remove("abierto"); panel.setAttribute("aria-hidden","true"); if(ultimoFoco) ultimoFoco.focus(); }
$("#abrirCotizacion").onclick = abrirPanel; $("#cerrarPanel").onclick = cerrarPanel; velo.onclick = cerrarPanel;
document.addEventListener("keydown", e => { if(e.key === "Escape" && panel.classList.contains("abierto")) cerrarPanel(); });

let tAviso;
function avisar(t){ if(panel.classList.contains("abierto")) return; const a = $("#aviso"); a.textContent = t; a.classList.add("ver"); clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("ver"), 2200); }

/* Formulario de contacto -> WhatsApp */
$("#formulario").onsubmit = e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const reglas = [["#fNombre","#eNombre","Escribe tu nombre"],["#fNegocio","#eNegocio","Cuéntanos de tu negocio"],["#fMensaje","#eMensaje","Escribe un mensaje"]];
  let ok = true, primero = null;
  reglas.forEach(([c,er,t]) => { const mal = v(c).length < 2; $(er).textContent = mal ? t : ""; $(c).setAttribute("aria-invalid", mal); if(mal){ ok = false; primero = primero || $(c); } });
  if(!ok){ primero.focus(); return; }
  abrirWa(`Hola MEXVIRA, soy ${v("#fNombre")}.\nNegocio: ${v("#fNegocio")}\nMe interesa: ${$("#fInteres").value}\n\n${v("#fMensaje")}`);
};

/* Luz que sigue al cursor en el bento */
document.querySelectorAll(".celda").forEach(c => c.addEventListener("pointermove", e => {
  const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
}));

/* Encabezado: se vuelve sólido al bajar */
const top_ = $("#top");
const revisarTop = () => top_.classList.toggle("solido", scrollY > 24);
addEventListener("scroll", revisarTop, {passive:true});

/* Animaciones de entrada (una sola vez, hacia arriba) */
const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = "IntersectionObserver" in window ? new IntersectionObserver(ents => {
  let k = 0;
  ents.forEach(en => { if(en.isIntersecting){ const el = en.target; el.style.transitionDelay = Math.min(k++ * 110, 440) + "ms"; el.classList.add("visto"); io.unobserve(el); } });
}, {threshold:.12, rootMargin:"0px 0px -40px 0px"}) : null;
function animar(raiz){
  raiz.querySelectorAll(".anim:not(.visto)").forEach(el => { if(reducir || !io) el.classList.add("visto"); else io.observe(el); });
}

/* Recuadro verde que se desliza a la pestaña activa */
function moverIndicador(){
  document.querySelectorAll("nav.menu, nav.tabs").forEach(nav => {
    const ind = nav.querySelector(".indicador"), a = nav.querySelector('a[aria-current="page"]');
    if(!ind || !a || !nav.offsetWidth) return;
    if(!ind.dataset.listo){ ind.style.transition = "none"; }
    ind.style.width = a.offsetWidth + "px"; ind.style.height = a.offsetHeight + "px";
    ind.style.translate = `${a.offsetLeft}px ${a.offsetTop}px`;
    if(!ind.dataset.listo){ void ind.offsetWidth; ind.style.transition = ""; ind.dataset.listo = "1"; }
  });
}
addEventListener("resize", () => { document.querySelectorAll(".indicador").forEach(i => delete i.dataset.listo); moverIndicador(); });
if(document.fonts) document.fonts.ready.then(moverIndicador);

