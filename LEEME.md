# MEXVIRA · página web

Página de la agencia: https://mexviraoficial-cmd.github.io/Mexvira/

## Cómo está organizada

```
index.html        Estructura de la página: textos fijos de cada pestaña
css/              Estilos (colores, tamaños, acomodo)
js/               Código y datos
img/              Imágenes, logos y videos
css/fuentes/      Letras del sitio (se declaran en css/fuentes.css)
paginas/          Copia de Navaja y Toalla, porque su repositorio aún no está publicado
favicon.ico       Ícono de la pestaña del navegador
```

### Lo que más vas a editar: `js/datos.js`

Ahí están los datos del negocio, separados del resto del código:

- `NEGOCIO`: número de WhatsApp (52 + 10 dígitos, sin espacios) y ciudad.
- `SERVICIOS` y `SERV_CATS`: servicios, paquetes y precios (`precio: null` muestra "Cotizar").
- `EJEMPLOS`: ejemplos de páginas, con su página de detalle.
- `TRABAJOS`: trabajos reales con empresas que aparecen en cada servicio.
- `RESENAS`, `ENLACE_RESENAS`, `MARCAS`: reseñas y logos de clientes.
- `VIDEOS`: videos de fondo del sitio, con un nombre corto cada uno. `VIDEOS_EJ`: los de cada ejemplo.
- `VALORES`: los valores de la sección Nosotros.

### `css/`

| Archivo | Qué controla |
|---|---|
| `base.css` | Colores, tipografías, botones, encabezado y barra del celular |
| `inicio.css` | Portada y bloques de la página de inicio |
| `secciones.css` | Servicios, Nosotros, preguntas, contacto, cotización y pie |
| `diseno.css` | Cuadrícula, espacios, avisos flotantes y detalles de diseño |
| `inicio-dinamico.css` | Bandas con video, carrusel, mosaico y cintas |
| `plataformas.css` | Plataformas con fondo que cambia |
| `nosotros.css` | Sección Nosotros |
| `menu.css` | Menús desplegables de Servicios y Ejemplos |
| `servicios.css` | Lista de servicios y página de cada servicio |
| `ejemplos.css` | Lista de ejemplos y página de cada ejemplo |
| `pie.css` | Pie de página |
| `iconos.css` | Íconos de color de cada servicio y categoría |
| `alineacion.css` | Alineación de textos, tarjetas y botones |
| `temas-ejemplos.css` | Colores y estilo de la sección al abrir cada ejemplo (los colores están en `js/datos.js`, `piel`) |
| `fluidez.css` | Animaciones ligeras: letras, videos y adornos |
| `mejoras.css` | Ajustes de portada, servicios en celular, paquetes y Nosotros |

Los colores principales están al inicio de `base.css` (`--g900`, `--lime`, etc.).

### `js/`

| Archivo | Qué hace |
|---|---|
| `datos.js` | Datos del negocio (ver arriba) |
| `base.js` | Funciones de apoyo, fotos y enlaces de WhatsApp |
| `secciones.js` | Servicios, ejemplos, filtros, cotización y animaciones |
| `inicio.js` | Bandas con video, carrusel, mosaico y cintas del inicio |
| `plataformas.js` | Plataformas interactivas |
| `servicio.js` | Página de cada servicio |
| `ejemplos.js` | Página de cada ejemplo |
| `navegacion.js` | Ruta del pie, enlaces internos y menús desplegables |
| `nosotros.js` | Contadores y línea de tiempo de Nosotros |
| `pestanas.js` | Cambio de pestaña según la dirección (`#servicios`, `#portafolio`...) |
| `efectos.js` | Videos de la portada, avisos flotantes y botón de WhatsApp |

**Importante:** en `index.html` los archivos se cargan en un orden fijo. No lo cambies: cada archivo usa cosas de los anteriores.

## Ver cambios

Al subir un cambio a la rama `main`, GitHub Pages actualiza la página en unos minutos.
Para probarla en tu computadora, abre la carpeta con un servidor local (por ejemplo `python3 -m http.server`) y entra a `http://localhost:8000`.

## Al publicar un cambio
En `index.html`, todos los archivos llevan `?v=20261229c`. Si cambias algo de `css/` o `js/`, cambia ese número en todos (buscar y reemplazar) para que los visitantes no vean la versión vieja.

## Rendimiento (Android de gama media con datos móviles)
- Movimiento: solo `transform` y `opacity`, de 200 a 600 ms, y máximo 3 cosas a la vez. Lo controla `js/movimiento.js`.
- En celular no hay videos: se ve la foto fija.
- Fotos: cada una tiene su versión `-chico.webp`. Al agregar una nueva, crea también la chica (600 px de ancho; 420 px en las capturas de celular).
