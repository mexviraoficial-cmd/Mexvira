/* MEXVIRA · Funciones de apoyo, fotos y enlaces de WhatsApp */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pesos = n => "$" + n.toLocaleString("es-MX",{maximumFractionDigits:0});
const marc = s => esc(s).replace(/\[([^\]]+)\]/g,'<span class="marcador">[$1]</span>');
const ico = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

/* Fotos: prueba .webp, luego .jpg; si no hay, muestra un recuadro con el nombre esperado */
function cargarFoto(img){
  const base = img.dataset.foto; if(!base || img.dataset.listo) return;
  img.dataset.listo = 1; img.loading = "lazy"; img.decoding = "async";
  const exts = [".webp",".jpg"]; let i = 0;
  img.onerror = () => {
    if(++i < exts.length){ img.src = base + exts[i]; return; }
    if(img.dataset.respaldo && i === exts.length){ img.src = img.dataset.respaldo; return; }
    const div = document.createElement("div");
    div.className = "sin-foto"; div.setAttribute("role","img"); div.setAttribute("aria-label", (img.alt || "Foto") + " (pendiente)");
    div.innerHTML = ico("i-foto") + "<span>" + esc(base.split("/").pop()) + ".webp</span>";
    img.replaceWith(div);
  };
  img.src = base + exts[0];
}
const fotos = (raiz=document) => raiz.querySelectorAll("img[data-foto]").forEach(cargarFoto);

/* WhatsApp */
function urlWa(msg){
  const num = NEGOCIO.whatsapp.replace(/\D/g,"");
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
}
function abrirWa(msg){
  if(!NEGOCIO.whatsapp) avisar("Falta configurar el número de WhatsApp");
  window.open(urlWa(msg), "_blank", "noopener");
}
function enlazarWa(raiz=document){
  raiz.querySelectorAll("[data-wa]").forEach(a => {
    a.href = urlWa(a.dataset.msg || "Hola MEXVIRA, quiero información para mi negocio.");
    a.target = "_blank"; a.rel = "noopener";
  });
}
/* El renglón de WhatsApp (Contacto y pie) solo se muestra cuando hay número */
if(NEGOCIO.whatsapp){ document.querySelectorAll("[data-con-wa]").forEach(el => el.hidden = false); $("#telTexto").textContent = "+" + NEGOCIO.whatsapp; $("#pieTel").textContent = "+" + NEGOCIO.whatsapp; }
$("#pieServ").innerHTML = SERV_CATS.map(c => `<li><a href="#servicios?cat=${c.cat}">${esc(c.t)}</a></li>`).join("");

$("#anio").textContent = new Date().getFullYear();


/* Insignias de color para servicios y categorías.
   Cada servicio usa [ícono principal, ícono pequeño opcional]; los estilos están en css/iconos.css */
const INS_ICO = {ig:"i-ig", fb:"i-fb", tt:"i-tt", google:"i-google", web:"i-web", grafica:"i-grafica", libro:"i-libro",
  foto:"i-foto", video:"i-video", diseno:"i-galeria", diana:"i-diana", marca:"i-pluma", wa:"i-wa"};
const INS_SERV = {"redes-gestion":["ig","fb"], "tiktok-gestion":["tt"], "web-landing":["web","wa"], "asesoria-estrategia":["grafica"],
  "asesoria-capacitacion":["libro"], "pub-meta":["fb","ig"], "contenido-foto":["foto"], "contenido-video":["video"],
  "contenido-diseno":["diseno"], "web-google":["google"], "pub-tiktok":["tt","diana"], "marca-logo":["marca"]};
const INS_CAT = {redes:["ig","fb"], tiktok:["tt"], contenido:["foto"], web:["web","wa"], publicidad:["diana"], marca:["marca"], asesoria:["libro"]};
function insignia(par, extra = ""){
  const [a, b] = par || ["marca"];
  return `<span class="ins ins-${a} ${extra}" aria-hidden="true">${ico(INS_ICO[a])}${b ? `<b class="ins-mini ins-${b}">${ico(INS_ICO[b])}</b>` : ""}</span>`;
}
