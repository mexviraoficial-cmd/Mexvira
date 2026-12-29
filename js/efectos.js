/* MEXVIRA · Videos de la portada, avisos flotantes y botón de WhatsApp */
/* Videos de fondo de la portada: se turnan con un fundido suave */
(() => {
  const caja = document.querySelector(".video-fondo"), b = document.getElementById("videoControl");
  if(!caja || !b) return;
  /* En celular y en la versión quieta se queda la foto */
  if(esCel || quieto()){ b.hidden = true; return; }
  const lista = ["equipo","merida","duenas","tienda"].map(n => VIDEOS[n][0]);
  let [actual, siguiente] = caja.querySelectorAll("video");
  let i = 0, pausado = false, enVista = true, cambiando = false;
  const inicio = document.getElementById("inicio");
  const puede = () => !quieto() && !pausado && enVista && !document.hidden && inicio.classList.contains("activa");
  const cargar = (v, k) => { v.preload = "auto"; v.src = lista[k % lista.length]; v.load(); };
  const revisar = () => { if(puede()) actual.play().catch(() => {}); else actual.pause(); };
  actual.classList.remove("activo");
  actual.addEventListener("canplaythrough", () => { actual.classList.add("activo"); revisar(); if(lista.length > 1) setTimeout(() => cargar(siguiente, 1), 2500); }, {once:true});
  /* Se descarga cuando la página ya cargó y solo si se está viendo Inicio */
  const empezar = () => { if(!actual.src && document.readyState === "complete" && inicio.classList.contains("activa")) cargar(actual, 0); };
  empezar(); addEventListener("load", empezar); addEventListener("hashchange", () => setTimeout(empezar, 600));
  /* Cambia solo si el siguiente ya cargó; si no, repite el actual */
  const alTerminar = v => () => {
    if(v !== actual || cambiando) return;
    if(lista.length < 2 || siguiente.readyState < 4){ v.currentTime = 0; revisar(); return; }
    cambiando = true; i++;
    const viejo = actual; actual = siguiente; siguiente = viejo;
    actual.classList.add("activo"); revisar(); viejo.classList.remove("activo");
    setTimeout(() => { cargar(viejo, i + 1); cambiando = false; }, 800);
  };
  [actual, siguiente].forEach(v => v.addEventListener("ended", alTerminar(v)));
  b.onclick = () => {
    pausado = !pausado; revisar();
    b.textContent = pausado ? "Reproducir video" : "Pausar video";
    b.setAttribute("aria-pressed", String(pausado));
  };
  if("IntersectionObserver" in window) new IntersectionObserver(es => { enVista = es[0].isIntersecting; revisar(); }, {threshold:.1}).observe(caja);
  document.addEventListener("visibilitychange", revisar);
  addEventListener("hashchange", () => setTimeout(revisar, 50));
})();
/* Avisos flotantes: llevan a su sección */
(() => {
  const mov = !quieto();
  document.querySelectorAll(".aviso-flota[data-ir]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    const destino = document.getElementById(a.dataset.ir);
    if(!destino) return;
    const ir = () => destino.scrollIntoView({behavior: mov ? "smooth" : "auto", block: "start"});
    const tab = destino.closest("section.tab");
    if(tab && !tab.classList.contains("activa")){ location.hash = "#" + tab.id; setTimeout(ir, 150); } else ir();
  }));
})();
/* Botón flotante de WhatsApp: en Inicio espera a que pase la portada, que ya tiene su propio botón */
(() => {
  const flota = document.querySelector(".wa-flota"), inicio = document.getElementById("inicio"), botones = document.querySelector("#inicio .hero .botones");
  if(!flota || !inicio || !botones) return;
  let tapa = true;
  const revisar = () => flota.classList.toggle("espera", inicio.classList.contains("activa") && tapa);
  if("IntersectionObserver" in window) new IntersectionObserver(es => { tapa = es[0].isIntersecting || es[0].boundingClientRect.top > 0; revisar(); }, {rootMargin:"-68px 0px 0px 0px"}).observe(botones);
  new MutationObserver(revisar).observe(inicio, {attributes:true, attributeFilter:["class"]});
  revisar();
})();
