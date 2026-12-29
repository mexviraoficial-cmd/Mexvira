/* MEXVIRA · DATOS DEL NEGOCIO: WhatsApp, servicios, ejemplos, trabajos, reseñas y valores. Este es el archivo que más vas a editar. */
/* ====== CONFIGURACIÓN: cambia estos datos ====== */
const NEGOCIO = {
  whatsapp: "",            // 52 + 10 dígitos, sin espacios. Ej. "529991234567". Vacío = los botones no llegan a ti
  ciudad: "Mérida, Yucatán"
};

/* Categorías y servicios. precio: número en pesos (por unidad o por mes) o null para "Cotizar". */
const CATEGORIAS = [
  {id:"redes",  nombre:"Redes sociales", icono:"i-redes"},
  {id:"tiktok", nombre:"TikTok",         icono:"i-video"},
  {id:"contenido", nombre:"Contenido",   icono:"i-foto"},
  {id:"web",    nombre:"Páginas web",    icono:"i-web"},
  {id:"publicidad", nombre:"Publicidad", icono:"i-diana"},
  {id:"marca",  nombre:"Marca",          icono:"i-pluma"},
  {id:"asesoria", nombre:"Asesoría y capacitación", icono:"i-libro"}
];
/* Precios aproximados en pesos, antes de IVA, tomados de "Precios y paquetes MEXVIRA" (Drive, 21 dic 2026).
   precio: número = se muestra "aprox."; null = "Cotizar". d = lo que incluye esa opción. */
const SERVICIOS = [
  {id:"redes-gestion", cat:"redes", nombre:"Gestión de redes sociales", unidad:"mes",
   desc:"Planeamos, diseñamos y publicamos en tus redes, y respondemos mensajes.",
   incluye:["12 publicaciones y 8 historias al mes","Textos y respuesta a mensajes en horario hábil","Reporte mensual"],
   opciones:[{n:"1 red social",precio:3500,d:"12 publicaciones y 8 historias al mes"},{n:"2 redes sociales",precio:5500,d:"Facebook e Instagram, con las piezas adaptadas"},{n:"3 redes sociales",precio:7500,d:"Agrega TikTok con 4 videos al mes"}]},
  {id:"tiktok-gestion", cat:"tiktok", nombre:"TikTok para tu negocio", unidad:"mes",
   desc:"Ideas, guiones, grabación y edición de videos para TikTok y Reels.",
   incluye:["Videos de hasta 60 s con subtítulos","Música libre de derechos","Publicación y seguimiento"],
   opciones:[{n:"Solo edición",precio:3200,d:"8 videos al mes con tu material"},{n:"Grabación + edición",precio:6000,d:"8 videos y 1 visita de grabación de 2 h al mes"},{n:"Gestión completa",precio:9000,d:"12 videos con ideas, guiones, grabación y publicación"}]},
  {id:"web-landing", cat:"web", nombre:"Página web", unidad:"proyecto",
   desc:"Una página rápida, clara y que se ve bien en celular, con botón a WhatsApp y mapa.",
   incluye:["Diseño adaptado a celular","Botón de WhatsApp y mapa","Publicación en internet"],
   opciones:[{n:"Página de una sección",precio:5500,d:"Página de presentación con WhatsApp y mapa"},{n:"Página con varias secciones",precio:9500,d:"Hasta 5 secciones con tus textos y fotos"},{n:"Catálogo con pedidos por WhatsApp",precio:14000,d:"Hasta 100 productos, buscador y carrito"}]},
  {id:"asesoria-estrategia", cat:"asesoria", nombre:"Asesoría de marketing", unidad:"servicio",
   desc:"Revisamos tu negocio y tus redes y te damos un plan claro para atraer más clientes.",
   incluye:["Revisión de tus redes, tu página y tu perfil de Google","Recomendaciones por escrito","Plan de 90 días con metas a medir"],
   opciones:[{n:"Sesión de diagnóstico",precio:900,d:"1 h de revisión y 5 recomendaciones por escrito"},{n:"Plan de marketing",precio:3500,d:"Objetivos, público, calendario de 90 días y metas"}]},
  {id:"asesoria-capacitacion", cat:"asesoria", nombre:"Capacitación en redes sociales", unidad:"curso",
   desc:"Te enseñamos a manejar tus redes, publicar fotos y videos y actualizar tus perfiles tú mismo.",
   incluye:["4 sesiones prácticas de 1 h","Publicar, responder y editar fotos y videos en el celular","Material de apoyo"],
   opciones:[{n:"Individual",precio:3000,d:"4 sesiones de 1 h"},{n:"Para tu equipo",precio:5500,d:"4 sesiones para hasta 5 personas"}]},
  {id:"pub-meta", cat:"publicidad", nombre:"Anuncios en Facebook e Instagram", unidad:"mes",
   desc:"Campañas para llegar a clientes de tu zona y que te escriban por WhatsApp. La inversión en anuncios se paga aparte, directo a Meta.",
   incluye:["Configuración de la campaña","2 diseños de anuncio por campaña","Seguimiento y reporte"],
   opciones:[{n:"1 campaña",precio:2500,d:"Sin contar la inversión en anuncios"},{n:"2 a 3 campañas",precio:4500,d:"Sin contar la inversión en anuncios"}]},
  {id:"contenido-foto", cat:"contenido", nombre:"Sesión de fotos para negocio", unidad:"sesión",
   desc:"Fotos de tus productos, tu local y tu equipo listas para redes y web.",
   incluye:["Fotos editadas","Listas para redes y página web"],
   opciones:[{n:"Sesión de productos",precio:3000,d:"Hasta 20 fotos en fondo limpio"},{n:"Sesión de local y equipo",precio:3500,d:"2 h en tu negocio y 25 fotos editadas"}]},
  {id:"contenido-video", cat:"contenido", nombre:"Producción de video", unidad:"video",
   desc:"Videos promocionales o de producto para tus anuncios y redes.",
   incluye:["Guion","Grabación","Edición y música"],
   opciones:[{n:"Video corto vertical",precio:1200,d:"Hasta 60 s"},{n:"Video promocional",precio:5000,d:"Hasta 90 s, con música"}]},
  {id:"contenido-diseno", cat:"contenido", nombre:"Diseño gráfico", unidad:"pieza",
   desc:"Flyers, menús, lonas y publicaciones con tu imagen.",
   incluye:["Diseño a tu medida","2 rondas de cambios","Archivos listos para imprimir o publicar"],
   opciones:[{n:"Post o historia",precio:180,d:"Una pieza con 2 rondas de cambios"},{n:"Flyer o menú",precio:600,d:"Para imprimir y para redes"},{n:"Lona o espectacular",precio:900,d:"Archivo en tamaño de impresión"}]},
  {id:"web-google", cat:"web", nombre:"Perfil de Google de tu negocio", unidad:"proyecto",
   desc:"Damos de alta u optimizamos tu ficha para que te encuentren en Google Maps.",
   incluye:["Alta, verificación y categorías","Horario y fotos","Guía para pedir reseñas"],
   opciones:[{n:"Alta nueva",precio:1500,d:"Alta, verificación, categorías, horario y 10 fotos"},{n:"Optimización",precio:2000,d:"Revisión completa, fotos, descripción y guía de reseñas"}]},
  {id:"pub-tiktok", cat:"publicidad", nombre:"Anuncios en TikTok", unidad:"mes",
   desc:"Campañas con video para llegar a nuevos clientes en TikTok. La inversión en anuncios se paga aparte, directo a TikTok.",
   incluye:["Configuración de campaña","1 video de anuncio por campaña","Seguimiento"],
   opciones:[{n:"1 campaña",precio:3000,d:"Sin contar la inversión en anuncios"},{n:"2 a 3 campañas",precio:5000,d:"Sin contar la inversión en anuncios"}]},
  {id:"marca-logo", cat:"marca", nombre:"Logo e identidad", unidad:"proyecto",
   desc:"Creamos o renovamos tu logo, colores y tipografías para que tu negocio se reconozca.",
   incluye:["3 propuestas de logo y 2 rondas de cambios","Versiones a color y a una tinta","Paleta, tipografías y manual básico"],
   opciones:[{n:"Logo",precio:4500,d:"3 propuestas, 2 rondas de cambios"},{n:"Logo + identidad completa",precio:9500,d:"Logo, paleta, tipografías y manual básico"}]}
];
const PASOS = [
  ["Arma tu cotización", 'En <a href="#servicios">Servicios</a> elige lo que necesitas, el paquete y por cuánto tiempo.'],
  ["Platicamos por WhatsApp", "Nos llega tu lista. Hablamos de tu negocio, tus objetivos y tu presupuesto."],
  ["Plan, trabajo y aprendizaje", "Definimos objetivos y tiempos, preparamos el contenido y te enseñamos a manejarlo."]
];
/* Imagen de cada categoría (carpeta img/marketing/) */
const IMG_CAT = {redes:"redes", tiktok:"reels", contenido:"foto", web:"web", publicidad:"ads", marca:"diseno", asesoria:"capacitacion"};
/* Imágenes de la cinta de Proyectos en el inicio: ilustraciones de los servicios. Puedes cambiarlas por fotos reales. */
const GALERIA = [
  {f:"img/marketing/redes.webp", t:"Contenido para redes", w:900, h:900},
  {f:"img/marketing/reels.webp", t:"Reels y TikTok", w:900, h:1125},
  {f:"img/marketing/diseno.webp", t:"Diseño gráfico", w:900, h:900},
  {f:"img/marketing/foto.webp", t:"Fotografía de producto", w:900, h:1125},
  {f:"img/marketing/estrategia.webp", t:"Plan de contenido", w:900, h:900},
  {f:"img/marketing/ads.webp", t:"Publicidad en redes", w:900, h:1125},
  {f:"img/marketing/web.webp", t:"Páginas web", w:900, h:900},
  {f:"img/marketing/capacitacion.webp", t:"Capacitación", w:900, h:900},
  {f:"img/marketing/whatsapp.webp", t:"Atención por WhatsApp", w:900, h:1125}
];
/* Reseñas reales, copiadas tal cual. Ejemplo: {nombre:"Ana López", texto:"...", estrellas:5} */
const RESENAS = [];
const ENLACE_RESENAS = "";   // enlace a tus reseñas de Google o Facebook. Vacío = no se muestra
/* Logos de clientes en img/fotos/. Ejemplo: {f:"img/fotos/marca-1", nombre:"Cliente 1"} */
const MARCAS = [];
/* Ejemplos de páginas web: tarjeta, página propia y menú.
   real = ya está en línea (url, foto de computadora, cel = foto de celular). Los demás son diseños de muestra.
   tema: a = color principal, b = acento, c = fondo claro. incluye: [título, texto, [lista]] */
/* Videos de fondo del sitio: nombre -> [computadora, celular, imagen fija].
   Los que empiezan con https son de Pexels (uso comercial permitido). Para cambiar un fondo, cambia su nombre donde se usa. */
const VIDEOS = {
  "equipo":["img/video/equipo.mp4","img/video/equipo-cel.mp4","img/video/equipo.webp"],
  "laptop":["img/video/laptop.mp4","img/video/laptop-cel.mp4","img/video/laptop.webp"],
  "diseno":["img/video/diseno.mp4","img/video/diseno-cel.mp4","img/video/diseno.webp"],
  "tienda":["img/video/tienda.mp4","img/video/tienda-cel.mp4","img/video/tienda.webp"],
  "merida":["https://videos.pexels.com/video-files/11608068/11608068-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/11608068/11608068-sd_640_360_30fps.mp4","https://images.pexels.com/videos/11608068/mexico-tourism-11608068.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "merida-centro":["https://videos.pexels.com/video-files/40182602/17165262_960_540_30fps.mp4","https://videos.pexels.com/video-files/40182602/17165261_640_360_30fps.mp4","https://images.pexels.com/videos/40182602/pexels-photo-40182602.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "duenas":["https://videos.pexels.com/video-files/5103987/5103987-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/5103987/5103987-sd_640_360_30fps.mp4","https://images.pexels.com/videos/5103987/pexels-photo-5103987.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "plan":["https://videos.pexels.com/video-files/4629797/4629797-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/4629797/4629797-sd_640_360_25fps.mp4","https://images.pexels.com/videos/4629797/pexels-photo-4629797.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "mapa":["https://videos.pexels.com/video-files/10374917/10374917-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/10374917/10374917-sd_640_360_24fps.mp4","https://images.pexels.com/videos/10374917/pexels-photo-10374917.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "elegir":["https://videos.pexels.com/video-files/5700371/5700371-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/5700371/5700371-sd_640_360_24fps.mp4","https://images.pexels.com/videos/5700371/pexels-photo-5700371.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "cuaderno":["https://videos.pexels.com/video-files/7279195/7279195-sd_960_506_24fps.mp4","https://videos.pexels.com/video-files/7279195/7279195-sd_640_338_24fps.mp4","https://images.pexels.com/videos/7279195/adult-analytics-arts-and-crafts-beautiful-women-7279195.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "compra":["https://videos.pexels.com/video-files/7568745/7568745-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/7568745/7568745-sd_640_360_25fps.mp4","https://images.pexels.com/videos/7568745/pexels-photo-7568745.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "notas":["https://videos.pexels.com/video-files/4832134/4832134-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/4832134/4832134-sd_640_360_24fps.mp4","https://images.pexels.com/videos/4832134/hand-note-post-it-reminders-4832134.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "trato":["https://videos.pexels.com/video-files/6648429/6648429-sd_960_506_25fps.mp4","https://videos.pexels.com/video-files/6648429/6648429-sd_640_338_25fps.mp4","https://images.pexels.com/videos/6648429/pexels-photo-6648429.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "redes":["https://videos.pexels.com/video-files/10238038/10238038-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/10238038/10238038-sd_640_360_25fps.mp4","https://images.pexels.com/videos/10238038/pexels-photo-10238038.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "aro":["https://videos.pexels.com/video-files/7963110/7963110-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/7963110/7963110-sd_640_360_25fps.mp4","https://images.pexels.com/videos/7963110/pexels-photo-7963110.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "grabar":["https://videos.pexels.com/video-files/8275798/8275798-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/8275798/8275798-sd_640_360_30fps.mp4","https://images.pexels.com/videos/8275798/adult-architecture-art-beautiful-8275798.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "producto":["https://videos.pexels.com/video-files/9218139/9218139-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/9218139/9218139-sd_640_360_30fps.mp4","https://images.pexels.com/videos/9218139/adult-architecture-art-blogging-9218139.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "codigo":["https://videos.pexels.com/video-files/11274341/11274341-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/11274341/11274341-sd_640_360_25fps.mp4","https://images.pexels.com/videos/11274341/code-css-html-javascript-11274341.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "megafono":["https://videos.pexels.com/video-files/8847598/8847598-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/8847598/8847598-sd_640_360_25fps.mp4","https://images.pexels.com/videos/8847598/pexels-photo-8847598.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "bocetos":["https://videos.pexels.com/video-files/6248648/6248648-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/6248648/6248648-sd_640_360_25fps.mp4","https://images.pexels.com/videos/6248648/pexels-photo-6248648.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "curso":["https://videos.pexels.com/video-files/9034405/9034405-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/9034405/9034405-sd_640_360_24fps.mp4","https://images.pexels.com/videos/9034405/pexels-photo-9034405.jpeg?auto=compress&cs=tinysrgb&w=1280"],
};
/* Atributos de <video> para un nombre de la lista */
const vidAttr = (n, chico) => { const v = VIDEOS[n] || VIDEOS.equipo; return `data-poster="${chico ? v[2].replace("w=1280","w=640").replace(/(img\/video\/[\w-]+)\.webp/,"$1-cel.webp") : v[2]}" data-src="${chico ? v[1] : v[0]}" data-src-cel="${v[1]}"`; };
/* Video de fondo de cada ejemplo: [computadora, celular, imagen fija]. Todos son de Pexels (uso comercial permitido).
   Autores: Kampus Production, Ron Lach, Sururi Ballıdağ, Alena Darmel, Nadezhda Moryak, kaboompics, ver pexels.com/video/4957773 y 9945104, Anastasia Shuraeva y Jakub Zerdzicki. */
const VIDEOS_EJ = {
  "esta-perron":["img/video/ej-esta-perron.mp4","img/video/ej-esta-perron-cel.mp4","img/video/ej-esta-perron.webp"],
  "hilo-norte":["https://videos.pexels.com/video-files/8306450/8306450-sd_960_506_25fps.mp4","https://videos.pexels.com/video-files/8306450/8306450-sd_640_338_25fps.mp4","https://images.pexels.com/videos/8306450/pexels-photo-8306450.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "taller-circuito":["https://videos.pexels.com/video-files/8469674/8469674-sd_960_540_25fps.mp4","https://videos.pexels.com/video-files/8469674/8469674-sd_640_360_25fps.mp4","https://images.pexels.com/videos/8469674/breakdown-car-painting-car-repair-driver-8469674.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "bodega-45":["https://videos.pexels.com/video-files/9945104/9945104-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/9945104/9945104-sd_640_360_24fps.mp4","https://images.pexels.com/videos/9945104/pexels-photo-9945104.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "la-panga":["https://videos.pexels.com/video-files/8354423/8354423-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/8354423/8354423-sd_640_360_30fps.mp4","https://images.pexels.com/videos/8354423/4k-animal-ash-barbecue-8354423.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "navaja-y-toalla":["https://videos.pexels.com/video-files/5450147/5450147-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/5450147/5450147-sd_640_360_30fps.mp4","https://images.pexels.com/videos/5450147/pexels-photo-5450147.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "migaja":["https://videos.pexels.com/video-files/8477931/8477931-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/8477931/8477931-sd_640_360_24fps.mp4","https://images.pexels.com/videos/8477931/baker-bakery-baking-breakfast-8477931.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "patio-central":["https://videos.pexels.com/video-files/3064202/3064202-sd_960_540_24fps.mp4","https://videos.pexels.com/video-files/3064202/3064202-sd_640_360_24fps.mp4","https://images.pexels.com/videos/3064202/free-video-3064202.jpg?auto=compress&cs=tinysrgb&w=1280"],
  "dental-ceiba":["https://videos.pexels.com/video-files/7803281/7803281-sd_960_540_30fps.mp4","https://videos.pexels.com/video-files/7803281/7803281-sd_640_360_30fps.mp4","https://images.pexels.com/videos/7803281/adult-chair-clinic-dental-7803281.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "promocion":["https://videos.pexels.com/video-files/5644312/5644312-sd_960_506_25fps.mp4","https://videos.pexels.com/video-files/5644312/5644312-sd_640_338_25fps.mp4","https://images.pexels.com/videos/5644312/gift-bag-sale-5644312.jpeg?auto=compress&cs=tinysrgb&w=1280"],
  "presentacion":["https://videos.pexels.com/video-files/33891312/14383260_960_540_25fps.mp4","https://videos.pexels.com/video-files/33891312/14383259_640_360_25fps.mp4","https://images.pexels.com/videos/33891312/analog-background-camera-classic-33891312.jpeg?auto=compress&cs=tinysrgb&w=1280"],
};
/* piel = colores de la sección al abrir ese ejemplo. estilo: suave (esquinas redondas), editorial (título con serifa),
   limpio (sobrio, sin mayúsculas) o fuerte (esquinas rectas, imagen más inclinada). Ver css/temas-ejemplos.css */
const EJEMPLOS = [
  {id:"esta-perron", piel:{osc:"#3B1D0C",medio:"#8A4312",acento:"#FFB347",fondo:"#FFF7E8",estilo:"suave"}, real:true, colores:["#F28C1B","#7A3F12"], etq:"Página real", icono:"pata", titulo:"Esta Perrón", giro:"Tienda de alimento para mascotas en Mérida",
   desc:"Catálogo con más de 120 productos con precio, buscador, carrito y pedidos por WhatsApp.",
   foto:"img/ejemplos/estaperron.webp", tarjeta:"img/ejemplos/estaperron-cel.webp", cel:"img/ejemplos/estaperron-cel.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/", dominio:"estaperron",
   incluye:[["Catálogo con precios","Más de 120 productos ordenados para encontrar rápido lo que se busca.",["10 categorías","Filtros por perro, gato y peces","Los más pedidos en la portada"]],
     ["Venta por kilo o por bulto","El cliente elige la presentación y ve el precio de cada una.",["Presentaciones por producto","Cantidad ajustable","Carrito de compra"]],
     ["Pedido por WhatsApp","El pedido se arma en la página y se confirma por chat.",["Botón de WhatsApp siempre visible","Sección de cómo pedir","Datos de contacto y cómo llegar"]]]},
  {id:"hilo-norte", piel:{osc:"#4A2118",medio:"#8F3D27",acento:"#F0BBA8",fondo:"#FBF3EE",estilo:"editorial"}, real:true, colores:["#A0472E","#D9A38F"], etq:"Tienda de ejemplo", icono:"blusa", titulo:"Hilo Norte", giro:"Tienda de ropa para dama, caballero y niños",
   desc:"Catálogo de 40 productos en 10 categorías con tallas, carrito y pedidos por WhatsApp.",
   foto:"img/ejemplos/hilonorte.webp", tarjeta:"img/ejemplos/hilonorte-cel.webp", cel:"img/ejemplos/hilonorte-cel2.webp", url:"https://mexviraoficial-cmd.github.io/Hilo-Norte/", dominio:"Hilo-Norte",
   nota:"Tienda de ejemplo: los productos y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Catálogo por categoría","40 productos en 10 categorías, con foto y precio.",["Filtros por categoría","Los más pedidos en la portada","Precio anterior en ofertas"]],
     ["Tallas en cada prenda","El cliente elige su talla antes de agregar al carrito.",["Tallas por producto","Precio según la talla","Carrito de compra"]],
     ["Apartado por WhatsApp","El pedido llega por chat para apartarlo.",["Botón de WhatsApp","Sección de cómo pedir","Promociones destacadas"]]]},
  {id:"taller-circuito", piel:{osc:"#12363C",medio:"#1B5A63",acento:"#FFC43A",fondo:"#FFF9EA",estilo:"fuerte"}, real:true, colores:["#12444C","#FFC43A"], etq:"Taller de ejemplo", icono:"coche", titulo:"Taller Circuito", giro:"Taller mecánico en Mérida",
   desc:"Servicios con precio desde, guía de fallas y cotización por WhatsApp con marca, modelo y año del coche.",
   foto:"img/ejemplos/tallercircuito.webp", tarjeta:"img/ejemplos/tallercircuito-cel.webp", cel:"img/ejemplos/tallercircuito-cel.webp", url:"https://mexviraoficial-cmd.github.io/Taller/", dominio:"Taller",
   nota:"Taller de ejemplo: el negocio y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Servicios explicados","8 servicios, cada uno con su propia página.",["Precio desde","Qué se revisa","Señales de que algo falla"]],
     ["Guía para el cliente","Le ayuda a saber qué le pasa a su coche antes de escribir.",["Buscador de fallas","Mantenimiento por kilometraje","Preguntas frecuentes"]],
     ["Cotización por WhatsApp","El cliente llena sus datos y el mensaje sale listo.",["Marca, modelo y año","Horario de atención","Ubicación y cómo llegar"]]]},
  {id:"bodega-45", piel:{osc:"#141112",medio:"#A81C1C",acento:"#FF8A80",fondo:"#F6F4F1",estilo:"fuerte"}, real:true, colores:["#D8241F","#1A1213"], etq:"Gimnasio de ejemplo", icono:"pesa", titulo:"Bodega 45", giro:"Gimnasio de pesas y box en Mérida",
   desc:"Clases con horario de toda la semana, precio según los días que vienes y clase de prueba por WhatsApp.",
   foto:"img/ejemplos/bodega45.webp", tarjeta:"img/ejemplos/bodega45-cel.webp", cel:"img/ejemplos/bodega45-cel.webp", url:"https://mexviraoficial-cmd.github.io/Bodega-45/", dominio:"Bodega-45",
   nota:"Gimnasio de ejemplo: el negocio, los precios y los entrenadores son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Clases y horario","Fuerza, box, funcional y movilidad, cada una con su página.",["Horario de toda la semana","Comparación entre clases","Ayuda para elegir la tuya"]],
     ["Precios claros","El cliente ve cuánto paga según los días que entrena.",["Barra interactiva de precios","Planes por mes","Qué incluye cada plan"]],
     ["Clase de prueba por WhatsApp","El cliente elige su clase y el mensaje sale listo.",["Nombre y clase","Qué llevar el primer día","Ubicación y cómo llegar"]]]},
  {id:"la-panga", piel:{osc:"#071B33",medio:"#A92A14",acento:"#FFC93C",fondo:"#EEF8F6",estilo:"fuerte"}, real:true, colores:["#D62E1A","#071B33"], etq:"Restaurante de ejemplo", icono:"pez", titulo:"La Panga", giro:"Restaurante de mariscos en Mérida",
   desc:"Carta con precios, pescado por kilo y pedidos para llevar o mesa apartada por WhatsApp.",
   foto:"img/ejemplos/lapanga.webp", tarjeta:"img/ejemplos/lapanga-cel.webp", cel:"img/ejemplos/lapanga-cel.webp", url:"https://mexviraoficial-cmd.github.io/Restaurante/", dominio:"Restaurante",
   nota:"Restaurante de ejemplo: el negocio, los platillos y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Carta con precios","Todos los platillos ordenados y fáciles de sumar al pedido.",["Filtros por tipo de platillo","Los más pedidos en la portada","Cantidad por platillo"]],
     ["Pescado por kilo","El cliente mueve el peso y ve el precio al momento.",["Báscula interactiva","Para cuántos alcanza","Forma de preparación"]],
     ["Pedidos y mesas","Los dos llegan por WhatsApp con los datos completos.",["Pedido para llevar","Mesa con día y hora","Horario y cómo llegar"]]]},
  {id:"dental-ceiba", piel:{osc:"#1F1B4B",medio:"#4A3F9E",acento:"#F7A093",fondo:"#F4F3FB",estilo:"limpio"}, real:true, colores:["#2A2468","#EE7B6C"], etq:"Consultorio de ejemplo", icono:"diente", titulo:"Dental Ceiba", giro:"Consultorio dental en Mérida",
   desc:"Tratamientos con precio desde, guía de molestias y citas por WhatsApp con día y hora.",
   foto:"img/ejemplos/dentalceiba.webp", tarjeta:"img/ejemplos/dentalceiba-cel.webp", cel:"img/ejemplos/dentalceiba-cel.webp", url:"https://mexviraoficial-cmd.github.io/Dental/", dominio:"Dental",
   nota:"Consultorio de ejemplo: el negocio y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Tratamientos con precio","Cada tratamiento explicado con palabras claras.",["Precio desde","Qué cambia el precio","Comparación de tratamientos"]],
     ["Señala tu molestia","El paciente toca el diente que le duele y lo manda por chat.",["Mapa de dientes interactivo","Qué puede esperar y qué no","Aviso de urgencias"]],
     ["Citas por WhatsApp","La solicitud llega con los datos listos.",["Día y hora","Qué esperar en la primera visita","Ubicación y horario"]]]},
  {id:"navaja-y-toalla", piel:{osc:"#0B2A20",medio:"#9C2027",acento:"#F2A9A0",fondo:"#F1F5F2",estilo:"editorial"}, real:true, colores:["#0E3A2D","#B3262D"], etq:"Barbería de ejemplo", icono:"tijeras", titulo:"Navaja y Toalla", giro:"Barbería en el Centro de Mérida",
   desc:"Servicios con precio fijo, guía de cortes y citas por WhatsApp con el barbero que elijas.",
   foto:"img/ejemplos/navajaytoalla.webp", tarjeta:"img/ejemplos/navajaytoalla-cel.webp", cel:"img/ejemplos/navajaytoalla-cel.webp", url:"paginas/navaja-y-toalla/", dominio:"navaja-y-toalla",
   nota:"Barbería de ejemplo: el negocio, el equipo y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Servicios y precios","El cliente sabe cuánto paga antes de llegar.",["Qué incluye cada servicio","Comparación de servicios","Barba con toalla caliente"]],
     ["Guía de cortes","Le ayuda a pedir justo lo que quiere.",["Máquina interactiva","Tabla de números","Cuidados en casa"]],
     ["Citas por WhatsApp","El cliente aparta su sillón en un mensaje.",["Servicio y barbero","Día y hora","Ubicación y horario"]]]},
  {id:"migaja", piel:{osc:"#5A0C26",medio:"#A80F3C",acento:"#F9B9C6",fondo:"#FFF7EF",estilo:"suave"}, real:true, colores:["#A80F3C","#F48FA6"], etq:"Repostería de ejemplo", icono:"pastel", titulo:"Migaja", giro:"Pasteles por encargo en Mérida",
   desc:"El cliente arma su pastel, ve el precio al momento y lo encarga por WhatsApp.",
   foto:"img/ejemplos/migaja.webp", tarjeta:"img/ejemplos/migaja-cel.webp", cel:"img/ejemplos/migaja-cel.webp", url:"https://mexviraoficial-cmd.github.io/Reposteria/", dominio:"Reposteria",
   nota:"Repostería de ejemplo: el negocio, los productos y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Arma tu pastel","El dibujo y el precio cambian con cada elección.",["Tamaño, pan y relleno","Color y decoración","Mensaje en el letrero"]],
     ["Vitrina del día","Lo que se puede llevar sin encargo.",["Productos con precio","Foto de cada antojo","Pregunta qué hay hoy"]],
     ["Encargos por WhatsApp","El pedido llega con todos los detalles.",["Fecha de entrega","Pasos para apartar","Preguntas frecuentes"]]]},
  {id:"patio-central", piel:{osc:"#1D3A46",medio:"#93402A",acento:"#F0BC5A",fondo:"#F6FAFB",estilo:"editorial"}, real:true, colores:["#B4492F","#1D3A46"], etq:"Inmobiliaria de ejemplo", icono:"casa", titulo:"Patio Central", giro:"Casas en venta y renta en Mérida",
   desc:"Casas con fotos, plano y precio, calculadora de mensualidad y visitas por WhatsApp.",
   foto:"img/ejemplos/patiocentral.webp", tarjeta:"img/ejemplos/patiocentral-cel.webp", cel:"img/ejemplos/patiocentral-cel.webp", url:"https://mexviraoficial-cmd.github.io/Arquitectura/", dominio:"Arquitectura",
   nota:"Inmobiliaria de ejemplo: el negocio, las casas y los precios son ficticios, pero la página funciona y la puedes recorrer completa.",
   incluye:[["Casas con precio","Cada casa con sus medidas, su plano y su colonia.",["Venta y renta","Filtro por recámaras","Orden por precio o tamaño"]],
     ["Calculadora de crédito","Una idea de la mensualidad antes de ir al banco.",["Enganche y plazo","Tasa que se puede cambiar","Mensualidad aproximada"]],
     ["Visitas y captación","Para quien busca casa y para quien quiere vender.",["Visita por WhatsApp","Formulario para vender o rentar","Preguntas frecuentes"]]]},
  {id:"promocion", piel:{osc:"#14291F",medio:"#244B38",acento:"#C5D86D",fondo:"#F7F9E9",estilo:"fuerte"}, icono:"etiqueta", titulo:"Página de promoción", giro:"Lanzamientos, eventos, ofertas de temporada",
   desc:"Una sola página enfocada en una oferta, ideal para tus anuncios de Facebook, Instagram o TikTok.",
   tema:{a:"#14291F",b:"#8FA58B",c:"#C5D86D"}, tipo:"promo", titular:"Solo este mes", dominio:"tupromo.mx",
   mq:{sub:"Aparta tu lugar antes de que termine.", cta:"Quiero la oferta", sec:"Oferta de lanzamiento", nav:["La oferta","Qué incluye","Preguntas"]},
   incluye:[["Una sola oferta","Todo en la página lleva a la misma acción.",["Título directo","Qué incluye la oferta","Botón repetido"]],
     ["Fecha límite","La vigencia queda clara desde el principio.",["Contador","Condiciones","Lugares o piezas disponibles"]],
     ["Lista para anuncios","Pensada para quien llega desde tus redes.",["Carga rápida en celular","Contacto por WhatsApp","Formulario corto"]]]},
  {id:"presentacion", piel:{osc:"#43300F",medio:"#7E3A2C",acento:"#EBC47F",fondo:"#FAF3E9",estilo:"editorial"}, icono:"persona", titulo:"Página de presentación", giro:"Emprendedores, profesionistas, marcas personales",
   desc:"Quién eres, qué haces y cómo contactarte, con tus redes sociales y aparición en Google.",
   tema:{a:"#7E3A2C",b:"#C99A47",c:"#F5EBDE"}, tipo:"galeria", titular:"Hola, soy tu marca", dominio:"tumarca.mx",
   mq:{sub:"Conoce lo que hago y cómo te puedo ayudar.", cta:"Escríbeme", sec:"Lo que hago", nav:["Sobre mí","Proyectos","Contacto"], items:[["camara"],["brocha"],["taza"],["etiqueta"],["brocha"],["camara"],["etiqueta"],["taza"]]},
   incluye:[["Quién eres","Tu historia y lo que te hace diferente.",["Foto y presentación","Lo que haces","Tu trayectoria"]],
     ["Tus proyectos","Una muestra de tu trabajo, bien ordenada.",["Galería","Descripción de cada proyecto","Enlaces"]],
     ["Contacto y redes","Todo en un solo enlace para compartir.",["Enlaces a tus redes","Botón de WhatsApp","Preparada para Google"]]]}
];
/* Plataformas: lo que hacemos en cada una y trabajos reales.
   Para agregar un trabajo: {marca:"Nombre", tipo:"Marca" o "Creador", desc:"Qué hicimos", foto:"img/plataformas/archivo.webp", url:"enlace"} */
const PLATAFORMAS = [
  {id:"facebook", nombre:"Facebook", ico:"i-fb", cat:"redes", demo:"fb", fondo:"https://images.pexels.com/videos/5920137/pexels-photo-5920137.jpeg?auto=compress&cs=tinysrgb&w=1280", foto:"img/marketing/ads.webp",
   titulo:"Tu página de Facebook activa y respondiendo",
   desc:"Planeamos, diseñamos y publicamos en tu página, atendemos los mensajes y hacemos anuncios para clientes de tu zona.",
   hace:["Calendario de publicaciones","Diseño de posts e historias","Anuncios por zona e intereses"],
   msg:"Hola MEXVIRA, quiero ayuda con el Facebook de mi negocio.", trabajos:[]},
  {id:"instagram", nombre:"Instagram", ico:"i-ig", cat:"redes", demo:"ig", fondo:"https://images.pexels.com/videos/6953896/at-home-at-table-beverages-cosy-6953896.jpeg?auto=compress&cs=tinysrgb&w=1280", foto:"img/marketing/redes.webp",
   titulo:"Un perfil de Instagram que da ganas de seguir",
   desc:"Cuidamos que tu perfil se vea ordenado y con tu estilo: publicaciones, historias y reels pensados para tu cliente.",
   hace:["Diseño de feed e historias","Reels con tu producto","Reporte mensual"],
   msg:"Hola MEXVIRA, quiero ayuda con el Instagram de mi negocio.", trabajos:[]},
  {id:"tiktok", nombre:"TikTok", ico:"i-tt", cat:"tiktok", demo:"tt", fondo:"https://images.pexels.com/videos/7788775/pexels-photo-7788775.jpeg?auto=compress&cs=tinysrgb&w=1280", foto:"img/marketing/reels.webp",
   titulo:"Videos cortos que la gente sí ve",
   desc:"Te ayudamos con ideas, guiones, grabación y edición de videos para TikTok y Reels, con marcas y creadores.",
   hace:["Ideas y guiones","Edición con tendencias","Publicación y seguimiento"],
   msg:"Hola MEXVIRA, quiero hacer videos de TikTok para mi negocio.", trabajos:[]},
  {id:"google", nombre:"Google", ico:"i-google", cat:"web", demo:"go", fondo:"https://images.pexels.com/videos/7487633/pexels-photo-7487633.jpeg?auto=compress&cs=tinysrgb&w=1280", foto:"img/marketing/web.webp",
   titulo:"Que te encuentren cuando te buscan",
   desc:"Damos de alta u optimizamos el perfil de Google de tu negocio para que aparezcas en búsquedas y en Google Maps.",
   hace:["Alta u optimización de la ficha","Fotos y horarios","Categorías correctas"],
   msg:"Hola MEXVIRA, quiero aparecer en Google con mi negocio.", trabajos:[]},
  {id:"whatsapp", nombre:"WhatsApp Business", ico:"i-wa", cat:"web", demo:"wa", fondo:"img/fotos/fondo-portada-chico.webp", foto:"img/marketing/whatsapp.webp",
   titulo:"Pedidos que llegan directo a tu WhatsApp",
   desc:"Configuramos tu WhatsApp Business y hacemos páginas con catálogo para que tus clientes te manden su pedido listo.",
   hace:["Catálogo con pedidos por WhatsApp","Respuestas rápidas","Botón de WhatsApp en tu página"],
   msg:"Hola MEXVIRA, quiero recibir pedidos por WhatsApp.",
   trabajos:[{marca:"Esta Perrón", tipo:"Marca", desc:"Tienda de alimento para mascotas: catálogo en línea con pedidos por WhatsApp.", foto:"img/ejemplos/estaperron.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/"}]}
];
/* Servicios por categoría: tarjeta, página propia y menú */
const SERV_CATS = [
  {cat:"redes", t:"Redes sociales", d:"Planeamos, diseñamos y publicamos en Facebook e Instagram, y atendemos tus mensajes.", img:"img/marketing/redes.webp", fondo:"redes"},
  {cat:"tiktok", t:"TikTok y Reels", d:"Ideas, guiones, grabación y edición de video corto.", vid:"aro", img:"img/marketing/reels.webp", fondo:"grabar"},
  {cat:"contenido", t:"Contenido", d:"Foto, video y diseño gráfico con la imagen de tu marca.", img:"img/marketing/foto.webp", fondo:"producto"},
  {cat:"web", t:"Páginas web", d:"Rápidas, claras y listas para recibir pedidos por WhatsApp.", vid:"laptop", img:"img/marketing/web.webp", fondo:"codigo"},
  {cat:"publicidad", t:"Publicidad", d:"Anuncios en Meta y TikTok para llegar a clientes de tu zona.", img:"img/marketing/ads.webp", fondo:"megafono"},
  {cat:"marca", t:"Marca e identidad", d:"Logo, colores y tipografías para que tu negocio se reconozca a primera vista.", vid:"diseno", img:"img/marketing/diseno.webp", fondo:"bocetos"},
  {cat:"asesoria", t:"Asesoría y capacitación", d:"Un plan claro y las herramientas para que manejes tu presencia digital.", img:"img/marketing/capacitacion.webp", fondo:"curso"}
];
/* Trabajos reales con empresas. cats = servicios en los que aparece.
   Para agregar: {cats:["redes"], marca:"Nombre", giro:"Giro", que:"Qué hicimos", foto:"img/portafolio/archivo.webp", logo:"img/clientes/archivo.webp", url:"enlace"} */
const TRABAJOS = [
  {cats:["web"], marca:"Esta Perrón", giro:"Tienda de alimento para mascotas en Mérida", que:"Página web con catálogo de más de 120 productos, buscador, carrito y pedidos por WhatsApp.", foto:"img/portafolio/estaperron.webp", logo:"img/clientes/estaperron.webp", url:"https://mexviraoficial-cmd.github.io/estaperron/"}
];
const VALORES = [
  ["Compromiso","Cumplimos los acuerdos, objetivos y tiempos establecidos con cada cliente."],
  ["Honestidad y transparencia","Comunicamos con claridad nuestros servicios, alcances, limitaciones y resultados."],
  ["Profesionalismo","Trabajamos con organización, planificación, calidad y responsabilidad."],
  ["Innovación","Buscamos nuevas ideas, herramientas y métodos para aportar soluciones a los negocios."],
  ["Cercanía con el cliente","Entendemos las necesidades de cada negocio y te acompañamos de forma atenta y respetuosa."],
  ["Aprendizaje continuo","Nos formamos constantemente para mejorar nuestros conocimientos y servicios."],
  ["Autonomía del cliente","Te damos lo necesario para manejar tus redes y tu presencia digital sin depender siempre de una agencia."],
  ["Adaptabilidad","Ajustamos nuestras soluciones a las necesidades, recursos y objetivos de cada negocio."]
];
/* ====== FIN DE CONFIGURACIÓN ====== */
