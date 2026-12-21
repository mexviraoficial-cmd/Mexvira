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
if(NEGOCIO.whatsapp){ $("#telTexto").textContent = "+" + NEGOCIO.whatsapp; $("#pieTel").textContent = "+" + NEGOCIO.whatsapp; }
$("#pieServ").innerHTML = SERV_CATS.map(c => `<li><a href="#servicios?cat=${c.cat}">${esc(c.t)}</a></li>`).join("");

$("#anio").textContent = new Date().getFullYear();

