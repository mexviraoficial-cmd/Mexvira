/* MEXVIRA · Página de cada servicio */
/* Página de cada servicio */
const flechaD = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icoCat = c => (CATEGORIAS.find(x => x.id === c) || {}).icono || "i-capas";
const cardServ = (c,i) => `<a class="car-card" href="#servicios?cat=${c.cat}">
  ${c.vid ? `<video muted loop playsinline preload="none" poster="img/video/${c.vid}-cel.jpg" data-src="img/video/${c.vid}-cel.mp4"></video><span class="car-video">Video</span>` : `<img src="${c.img}" alt="" loading="lazy" width="900" height="1125">`}
  <span class="car-num">0${i+1}</span>
  <div class="car-txt"><h3>${esc(c.t)}${flechaD}</h3><p>${esc(c.d)}</p></div></a>`;
$("#servGrid").innerHTML = SERV_CATS.map(cardServ).join("") + `<a class="car-card final" href="#servPaquetes" data-ir="servPaquetes"><b>Arma tu cotización con todos los paquetes</b><span>${flechaD}</span></a>`;
if(window.mxVideos) window.mxVideos([$("#servGrid")]);
function trabajoHTML(w){
  return `<article class="sd-trabajo anim"><a class="sd-t-img" href="${esc(w.url)}" target="_blank" rel="noopener"><img src="${esc(w.foto)}" alt="Página de ${esc(w.marca)}" loading="lazy" width="960" height="600"></a>
    <div class="sd-t-txt">${w.logo ? `<img class="sd-t-logo" src="${esc(w.logo)}" alt="${esc(w.marca)}" loading="lazy">` : ""}<span class="etq">Trabajo real</span><h3>${esc(w.marca)}</h3><p class="sd-t-giro">${esc(w.giro)}</p><p>${esc(w.que)}</p>
    <a class="btn" href="${esc(w.url)}" target="_blank" rel="noopener">Ver el trabajo ${flechaD}</a></div></article>`;
}
function pintarDetalle(cat){
  const gen = $("#servGeneral"), det = $("#servDetalle"), otros = $("#servOtros");
  const info = SERV_CATS.find(c => c.cat === cat);
  if(!info){ gen.hidden = false; det.hidden = true; otros.hidden = true; det.innerHTML = ""; $("#paqTit").innerHTML = 'Arma tu <em class="s">cotización</em>.'; return null; }
  const lista = SERVICIOS.filter(x => x.cat === cat);
  const trabajos = TRABAJOS.filter(w => w.cats.includes(cat));
  const media = info.vid ? `<video muted loop playsinline preload="none" poster="img/video/${info.vid}-cel.jpg" data-src="img/video/${info.vid}-cel.mp4"></video>` : `<img src="${info.img}" alt="" width="900" height="1125">`;
  det.innerHTML = `
  <div class="sd-hero">
    <div class="bm-fondo" aria-hidden="true"><video muted loop playsinline preload="none" poster="img/video/${info.fondo}.jpg" data-src="img/video/${info.fondo}.mp4" data-src-cel="img/video/${info.fondo}-cel.mp4"></video></div>
    <div class="wrap sd-grid">
      <div class="sd-txt">
        <nav class="migas-sd anim" aria-label="Ruta"><a href="#servicios">Servicios</a><span aria-hidden="true">›</span><span>${esc(info.t)}</span></nav>
        <span class="pill anim"><i></i>${lista.length} ${lista.length === 1 ? "servicio" : "servicios"} en esta categoría</span>
        <h1 class="anim">${esc(info.t)}</h1>
        <p class="anim">${esc(info.d)}</p>
        <div class="botones anim"><a class="btn btn-grande" data-wa data-msg="Hola MEXVIRA, me interesa ${esc(info.t.toLowerCase())} para mi negocio." href="#">${ico("i-wa")}Cotizar por WhatsApp</a><a class="btn btn-fantasma" href="#servPaquetes" data-ir="servPaquetes">Ver paquetes</a></div>
      </div>
      <div class="sd-media anim">${media}<span class="sd-chip">${insignia(INS_CAT[cat])}${esc(info.t)}</span></div>
    </div>
  </div>
  <div class="seccion">
    <div class="wrap">
      <div class="encabezado anim"><span class="eyebrow">Qué hacemos</span><h2>Lo que incluye <em class="s">${esc(info.t.toLowerCase())}</em>.</h2><p>Estos son los servicios de esta categoría. Puedes pedir uno o combinarlos.</p></div>
      <div class="sd-items">${lista.map((x,i) => `<article class="sd-item anim"><span class="sd-n">0${i+1}</span><h3>${esc(x.nombre)}</h3><p>${esc(x.desc)}</p><ul>${x.incluye.map(k => `<li>${esc(k)}</li>`).join("")}</ul></article>`).join("")}</div>
    </div>
  </div>
  <div class="banda-cinta sd-trabajos">
    <div class="wrap">
      <div class="cinta-cab"><span class="eyebrow">Trabajos con empresas</span><h2>${trabajos.length ? `Lo que ya hicimos en <em class="s">${esc(info.t.toLowerCase())}</em>.` : `Aquí van nuestros trabajos de <em class="s">${esc(info.t.toLowerCase())}</em>.`}</h2></div>
      ${trabajos.map(trabajoHTML).join("")}
      ${trabajos.length ? "" : `<div class="sd-pend anim">${[1,2].map(() => `<div class="sd-pend-card">${marc("[PENDIENTE: trabajo de " + info.t.toLowerCase() + " con una empresa: logo, imagen y qué se hizo]")}</div>`).join("")}</div>`}
    </div>
  </div>`;
  otros.innerHTML = `<div class="banda-cinta sd-otros"><div class="wrap cinta-cab"><span class="eyebrow">Otros servicios</span><h2>También te puede <em class="s">interesar</em>.</h2></div>
    <div class="carrusel ver sd-carr">${SERV_CATS.filter(c => c.cat !== cat).map(c => cardServ(c, SERV_CATS.indexOf(c))).join("")}</div></div>`;
  $("#paqTit").innerHTML = `Paquetes de <em class="s">${esc(info.t.toLowerCase())}</em>.`;
  gen.hidden = true; det.hidden = false; otros.hidden = false;
  enlazarWa(det); enlazarWa(otros);
  if(window.mxVideos) window.mxVideos([det, otros]);
  return info;
}
