# Mapa de fotografías — ENDLESS FALL × GLUX

Esta versión ya tiene **65 espacios de fotografía identificados**. La carpeta `assets/catalog-images/` está organizada por colección y por tipo de contenido para que las imágenes que lleguen después no se mezclen.

## Cómo se van a clasificar las imágenes del PDF

Cuando llegue el PDF de tu compañera, primero se revisarán los títulos y separadores de cada sección. Cada bloque de páginas se asignará a una de estas carpetas. No se asignará una imagen solo por estar cerca de otra: se usará el título de la sección, el nombre del artículo y el orden visible. Cuando algo no quede claro, se dejará marcado para confirmar antes de reemplazarlo.

| Sección del PDF | Carpeta | Ubicación dentro de la página |
|---|---|---|
| Stickers de Hello Kitty | `hello-kitty/stickers/` | Álbum Hello Kitty, tarjetas hk01–hk12 |
| Premios de Hello Kitty | `hello-kitty/rewards/` | Premios → Premios de temporada, tarjetas premio-01–03 |
| Productos de Hello Kitty | `hello-kitty/products/` | Productos → Club Fruti Fruti × Hello Kitty |
| Stickers GLUX normales | `glux/stickers/` | Álbum GLUX, tarjetas tf01–tf15 y gp01–gp20 |
| Premios normales GLUX | `glux/rewards/` | Premios normales, tarjetas r1–r8 |
| Productos normales GLUX | `glux/products/` | Productos renovados, tarjetas producto-01–04 |

## Nombres de archivo y correspondencias

### Hello Kitty — stickers

| Archivo | Sticker del álbum |
|---|---|
| `hk01.png` | Hello Kitty · Traje clásico |
| `hk02.png` | Pochacco |
| `hk03.png` | Pompompurin |
| `hk04.png` | Keroppi |
| `hk05.png` | Cinnamoroll · Clásico |
| `hk06.png` | Cinnamoroll · Estrellita |
| `hk07.png` | My Melody |
| `hk08.png` | Pompompurin · Bubble tea |
| `hk09.png` | Kuromi · Corazón de tela |
| `hk10.png` | Kuromi · Cuerpo completo |
| `hk11.png` | Hello Kitty · Pijama rosada |
| `hk12.png` | Hello Kitty · Rana |

### Hello Kitty — premios de temporada

- `premio-01.png`: Termo coleccionable.
- `premio-02.png`: Peluche coleccionable.
- `premio-03.png`: Kit de accesorios.

### Hello Kitty — productos de temporada

- `producto-01.png`: Termo de colección.
- `producto-02.png`: Peluche coleccionable.
- `producto-03.png`: Taza de colección.

Los tres productos se muestran en dos vistas del catálogo, por lo que se reutiliza el mismo archivo en ambas.

### Colecciones GLUX normales

- Stickers Tattoo Flash: `tf01.png` a `tf15.png`.
- Stickers Glux Pop: `gp01.png` a `gp20.png`.
- Premios normales: `premio-01.png` a `premio-08.png` (corresponden a r1–r8).
- Productos normales: `producto-01.png` a `producto-04.png`, siguiendo el orden actual del catálogo.

## Cómo activar las fotografías

1. Extraer cada imagen del PDF y guardarla en la carpeta indicada con el nombre del mapa.
2. Mantener la extensión `.png` o actualizar la ruta si se usa `.jpg` o `.webp`.
3. Abrir `assets/catalog-images/photo-map.js`.
4. Buscar el ID correspondiente y cambiar `active: false` por `active: true`.
5. Guardar y probar el catálogo. La página carga la foto en el espacio correspondiente; las demás imágenes y secciones no cambian.

El archivo `MAPA-DE-FOTOGRAFIAS.csv` contiene el inventario completo de los 65 espacios. `assets/catalog-images/photo-map.json` es una copia legible del mapa.

## Reglas para mantener ordenado el proyecto

- No renombrar IDs existentes (`hk01`, `tf01`, `gp01`, `r1`, etc.).
- No guardar premios en la carpeta de stickers ni productos en la carpeta de premios.
- No reemplazar el video de colaboración ni las ilustraciones actuales por accidente.
- Si el PDF trae más imágenes que espacios, agregarlas al mapa con un ID nuevo y enlazarlas a su sección antes de publicarlas.
- Si una imagen no se identifica claramente, mantenerla pendiente; no colocarla por suposición.

## Nuevos espacios añadidos en v0.5.3

### Chicles de la colaboración Hello Kitty
Van en la parte superior de **Productos de temporada**, antes de termos, peluches y tazas.

| Archivo | Ubicación |
|---|---|
| `chicle-01.png` | Presentación de chicles Hello Kitty 01 |
| `chicle-02.png` | Presentación de chicles Hello Kitty 02 |
| `chicle-03.png` | Presentación de chicles Hello Kitty 03 |

Carpeta: `assets/catalog-images/hello-kitty/gum-products/`

### Chicles GLUX normales con código QR
Van en **Productos renovados GLUX**, en el bloque reservado antes de la cuadrícula de productos actuales.

| Archivo | Ubicación |
|---|---|
| `qr-01.png` | Chicle GLUX normal con QR 01 |
| `qr-02.png` | Chicle GLUX normal con QR 02 |

Carpeta: `assets/catalog-images/glux/qr-gums/`

Para activar una imagen cuando se reciba, colocar el PNG en su carpeta y cambiar `active:false` a `active:true` en `assets/catalog-images/photo-map.js`. Las tarjetas de termos, peluches y tazas siguen debajo del bloque nuevo de chicles.
