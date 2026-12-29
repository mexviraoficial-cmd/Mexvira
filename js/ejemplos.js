/* MEXVIRA · Página de cada ejemplo */
/* Página de cada ejemplo (#portafolio?ej=la-panga) */
const GLIFOS = {
  pata:'<circle cx="6" cy="11" r="1.8"/><circle cx="10" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18.5" cy="11" r="1.8"/><path d="M12.2 11.5c-2.6 0-5 3-5 5.2 0 1.6 1.2 2.3 2.500 2.300 1 0 1.600-.5 2.500-.5s1.500.5 2.500.5c1.300 0 2.500-.7 2.500-2.300 0-2.200-2.400-5.200-5-5.200z"/>',
  blusa:'<path d="M8.500 4L3.500 7l2 4 2-1v10h9V10l2 1 2-4-5-3c-.5 1.800-1.800 2.800-3.500 2.800S9 5.800 8.500 4z"/>',
  bolsa:'<path d="M5 8.500h14l1 11.500H4zM8.500 8.500V7a3.500 3.500 0 017 0v1.500"/>',
  taza:'<path d="M4.500 9h12v6a5 5 0 01-5 5h-2a5 5 0 01-5-5zM16.500 10.500h1.500a2.500 2.500 0 010 5h-1.500M8.500 3.500v2.500M12.500 3.500v2.500"/>',
  lentes:'<circle cx="6.800" cy="14" r="3.600"/><circle cx="17.200" cy="14" r="3.600"/><path d="M10.400 13.500c1-.8 2.200-.8 3.200 0M3.200 13L5 7M20.800 13L19 7"/>',
  plato:'<path d="M3.500 16.500h17M5 16.500a7 7 0 0114 0M12 9.500V7.500M6 19.500h12"/>',
  cita:'<rect x="4" y="5.500" width="16" height="14.500" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4M9 15l2.200 2.200L15.200 13"/>',
  etiqueta:'<path d="M4 4.500h7.500l8.500 8.500-7 7L4.500 11.500z"/><circle cx="8.300" cy="8.500" r="1.300"/>',
  llave:'<path d="M20 7.500a5 5 0 01-6.600 4.700L7 18.600A2.100 2.100 0 014 15.600l6.400-6.400A5 5 0 0116.500 4L14 6.500l.5 3 3 .5z"/>',
  casa:'<path d="M4 11l8-7 8 7v9h-5.500v-5.500h-5V20H4z"/>',
  brocha:'<path d="M5 4h14v6H5zM12 10v4M10 14h4v6.500h-4z"/>',
  camara:'<path d="M4 7.500h4L9.500 5h5L16 7.500h4V19H4z"/><circle cx="12" cy="13" r="3.500"/>',
  coche:'<path d="M3.500 16.500v-4l2-1 2-4.500h9l2 4.500 2 1v4zM5.500 11.500h13"/><circle cx="7.500" cy="16.500" r="1.900"/><circle cx="16.500" cy="16.500" r="1.900"/>',
  pesa:'<path d="M8.500 12h7M6.500 6.500v11M17.500 6.500v11M3.800 9v6M20.200 9v6"/>',
  pez:'<path d="M3.500 12c2.500-4 6-5.500 9-5.500 2.500 0 4.300 1.700 5.300 3.500L21 7.500v9L17.800 14c-1 1.800-2.800 3.500-5.300 3.500-3 0-6.500-1.500-9-5.500z"/><path d="M8 11.300v.1"/>',
  diente:'<path d="M12 6c-1.600-1.300-3-1.900-4.500-1.700C5.200 4.600 4 6.500 4.300 9c.3 2.200 1.300 3.300 1.700 6 .3 2.200.6 5 2 5 1.700 0 1.400-5.500 4-5.500s2.300 5.500 4 5.500c1.400 0 1.700-2.800 2-5 .4-2.700 1.400-3.800 1.700-6 .3-2.500-.9-4.400-3.200-4.700C15 4.100 13.600 4.700 12 6z"/>',
  tijeras:'<circle cx="6.500" cy="6.500" r="2.700"/><circle cx="6.500" cy="17.500" r="2.700"/><path d="M8.800 8L20 17M8.800 16L20 7"/>',
  pastel:'<path d="M4.500 20v-7.500a2 2 0 012-2h11a2 2 0 012 2V20zM3 20h18M4.500 14.500c1.300 1.500 2.500 1.500 3.750 0 1.250 1.500 2.500 1.500 3.750 0 1.250 1.500 2.500 1.500 3.750 0 1.250 1.500 2.500 1.500 3.750 0M12 10.500V7"/><circle cx="12" cy="5" r="1.400"/>',
  persona:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>'
};
/* Insignia de color de cada ejemplo: sus colores, su ícono y un mini WhatsApp si recibe pedidos o citas por ahí */
const EJ_WA = EJEMPLOS.filter(e => e.real).map(e => e.id);
function insEj(e, extra = ""){
  const [c1, c2] = e.colores || [e.tema.a, e.tema.b];
  return `<span class="ins ins-ej ${extra}" aria-hidden="true" style="--c1:${c1};--c2:${c2}">${glifo(e.icono)}${EJ_WA.includes(e.id) ? `<b class="ins-mini ins-wa">${ico("i-wa")}</b>` : ""}</span>`;
}
function glifo(n){ return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${GLIFOS[n] || GLIFOS.bolsa}</svg>`; }
function maquetaPagina(e, modo){
  const m = e.mq, t = e.tema; let c = "";
  if(e.tipo === "catalogo") c = `<div class="mq-cat">${m.items.map(x => `<div><figure>${glifo(x[0])}</figure><span>${esc(x[1])}</span><b>${x[2]}</b></div>`).join("")}</div>`;
  else if(e.tipo === "menu") c = `<div class="mq-menu">${m.items.map(x => `<div><span>${esc(x[1])}</span><b>${x[2]}</b></div>`).join("")}</div>`;
  else if(e.tipo === "citas") c = [["Lun","Mar","Mié","Jue","Vie"],["9:00","10:30","12:00","16:00","17:30"]].map((f,k) => `<div class="mq-dias">${f.map((x,i) => `<span${i === 2 ? ' class="on"' : ""}>${x}</span>`).join("")}</div>`).join("") + `<span class="mq-btn" style="margin-top:.6em">Confirmar por WhatsApp</span>`;
  else if(e.tipo === "promo") c = `<div class="mq-of">Descuento de muestra<b>-20%</b>Termina en 03 : 12 : 45</div>`;
  else c = `<div class="mq-gal">${m.items.slice(0, modo === "pc" ? 8 : 6).map(x => `<figure>${glifo(x[0])}</figure>`).join("")}</div>`;
  return `<div class="mq ${modo}" aria-hidden="true" style="--a:${t.a};--b:${t.b};--c:${t.c}"><div class="mq-in">
    <div class="mq-nav"><b>Tu marca</b>${m.nav.map(x => `<span>${esc(x)}</span>`).join("")}<i></i></div>
    <div class="mq-hero"><div><strong>${esc(e.titular)}</strong><small>${esc(m.sub)}</small><span class="mq-btn">${esc(m.cta)}</span></div><div class="mq-img">${glifo(e.icono)}</div></div>
    <div class="mq-sec"><h6>${esc(m.sec)}</h6>${c}</div></div></div>`;
}
const cardEj = (e,i) => `<a class="car-card ej" href="#portafolio?ej=${e.id}">
  ${e.real ? `<img class="ej-foto" ${tam(e.tarjeta, 640, 420, "(max-width:700px) 92vw, 310px")} alt="" loading="lazy" width="640" height="1385"><span class="car-etq">${e.etq.endsWith("de ejemplo") ? "De ejemplo" : esc(e.etq)}</span>` : maquetaPagina(e, "cel")}
  <span class="car-num">${String(i+1).padStart(2,"0")}</span>${insEj(e, "ins-car")}
  <div class="car-txt"><h3>${esc(e.titulo)}${flechaD}</h3><p>${esc(e.giro)}</p></div></a>`;
$("#ejGrid").innerHTML = EJEMPLOS.map(cardEj).join("") + `<a class="car-card final ancha" href="#servicios?cat=web"><b>¿Ya sabes cuál te gusta? Mira los paquetes</b><span>${flechaD}</span></a>`;
function pintarEjemplo(id){
  const gen = $("#ejGeneral"), det = $("#ejDetalle"), otros = $("#ejOtros");
  const e = EJEMPLOS.find(x => x.id === id);
  gen.hidden = !!e; det.hidden = otros.hidden = !e;
  const seccion = $("#portafolio");
  ["osc","medio","acento","fondo"].forEach(c => e ? seccion.style.setProperty("--piel-" + c, e.piel[c]) : seccion.style.removeProperty("--piel-" + c));
  if(e) seccion.dataset.piel = e.piel.estilo; else delete seccion.dataset.piel;
  if(!e){ det.innerHTML = otros.innerHTML = ""; return null; }
  const vid = VIDEOS_EJ[e.id] || ["img/video/laptop.mp4","img/video/laptop-cel.mp4","img/video/laptop.webp"];
  const msg = e.real ? "Hola MEXVIRA, me gustó la página de " + e.titulo + ". Quiero una así para mi negocio." : "Hola MEXVIRA, me interesa una página web tipo " + e.titulo.toLowerCase() + " para mi negocio.";
  const pc = e.real ? `<img ${tam(e.foto, 960, 600, "(max-width:700px) 92vw, 900px")} alt="Página de ${esc(e.titulo)} en computadora" width="960" height="600" loading="lazy">` : maquetaPagina(e, "pc");
  const cel = e.real ? `<img ${tam(e.cel, 640, 420, "230px")} alt="Página de ${esc(e.titulo)} en celular" width="640" height="1385" loading="lazy">` : maquetaPagina(e, "cel");
  const media = e.real ? `<img class="ej-foto" ${tam(e.cel, 640, 420, "(max-width:700px) 80vw, 380px")} alt="" width="640" height="1385">` : maquetaPagina(e, "cel");
  det.innerHTML = `
  <div class="sd-hero">
    <div class="bm-fondo" aria-hidden="true"><video muted loop playsinline preload="none" data-poster="${esc(vid[2])}" data-src="${esc(vid[0])}" data-src-cel="${esc(vid[1])}"></video></div>
    <div class="wrap sd-grid">
      <div class="sd-txt">
        <nav class="migas-sd anim" aria-label="Ruta"><a href="#portafolio">Ejemplos</a><span aria-hidden="true">›</span><span>${esc(e.titulo)}</span></nav>
        <span class="pill anim"><i></i>${esc(e.real ? e.etq : "Diseño de muestra")}</span>
        <h1 class="anim">${esc(e.titulo)}</h1>
        <p class="anim">${esc(e.desc)}</p>
        <div class="botones anim"><a class="btn btn-grande" data-wa data-msg="${esc(msg)}" href="#">${ico("i-wa")}Quiero una así</a>${e.real ? `<a class="btn btn-fantasma" href="${esc(e.url)}" target="_blank" rel="noopener">Ver la página</a>` : `<a class="btn btn-fantasma" href="#servicios?cat=web">Ver paquetes</a>`}</div>
      </div>
      <div class="sd-media anim">${media}<span class="sd-chip">${insEj(e)}${esc(e.titulo)}</span></div>
    </div>
  </div>
  <div class="seccion">
    <div class="wrap">
      <div class="encabezado anim"><span class="eyebrow">Qué incluye</span><h2>Lo que tiene <em class="s">esta página</em>.</h2><p>${e.real ? "Giro" : "Ideal para"}: ${esc(e.giro.charAt(0).toLowerCase() + e.giro.slice(1))}.</p></div>
      <div class="sd-items">${e.incluye.map((x,i) => `<article class="sd-item anim"><span class="sd-n">0${i+1}</span><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p><ul>${x[2].map(k => `<li>${esc(k)}</li>`).join("")}</ul></article>`).join("")}</div>
    </div>
  </div>
  <div class="banda-cinta sd-trabajos">
    <div class="wrap">
      <div class="cinta-cab"><span class="eyebrow">${e.real ? "Así se ve" : "Así se vería"}</span><h2>En computadora y <em class="s">en celular</em>.</h2></div>
      <div class="ej-vista anim"><div class="ej-pc"><div class="demo-barra"><i></i><i></i><i></i><span>${esc(e.dominio)}</span></div>${pc}</div><div class="ej-cel">${cel}</div></div>
      <div class="ej-pie"><p>${esc(e.nota || (e.real ? "Ya está en línea. Entra y recórrela como lo haría un cliente." : "Es un diseño de muestra. El tuyo lleva tu marca, tus fotos y tu información."))}</p>
      ${e.real ? `<a class="btn" href="${esc(e.url)}" target="_blank" rel="noopener">Ver la página ${flechaD}</a>` : `<a class="btn" data-wa data-msg="${esc(msg)}" href="#">${ico("i-wa")}Quiero una así</a>`}</div>
    </div>
  </div>`;
  otros.innerHTML = `<div class="banda-cinta sd-otros"><div class="wrap cinta-cab"><span class="eyebrow">Otros ejemplos</span><h2>También te puede <em class="s">gustar</em>.</h2></div>
    <div class="carrusel ver sd-carr">${EJEMPLOS.filter(x => x !== e).map(x => cardEj(x, EJEMPLOS.indexOf(x))).join("")}</div></div>`;
  enlazarWa(det); enlazarWa(otros);
  if(window.mxVideos) window.mxVideos([det]);
  return e;
}
