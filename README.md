# Carnaval de Gualeguaychú

Archivo de temáticas, ganadoras, reinas y premios por rubro, de 1978 a 2026.

**Ver la web:** https://martjanz.github.io/guale-carnaval/

- `index.html`: la web, sin dependencias ni compilación. Se abre directo en el navegador.
- `datos.js`: todos los datos, con las fuentes y notas de cada edición. Para corregir o completar algo, se edita acá.
- `medios.js`: músicas, videos y fotos de cada edición, con autor y fuente.
- `medios/`: copias propias. Solo obras con licencia libre o permiso del autor.
- `herramientas/enlaces.js`: revisa que los enlaces de `medios.js` sigan funcionando.
- `tests/`: comparan los datos con Wikipedia, el blog y extractos de prensa. Se corren con `node --test`.

## Completar un dato pendiente

La web marca como “pendiente” lo que falta. Al cargar el dato en la edición correspondiente de `datos.js`, la marca desaparece sola.
Claves: `M` Marí Marí, `P` Papelitos, `K` Kamarr, `O` O’Bahía, `A` Ará Yeví.

1. Sumar la fuente en `fuentes`: `diario90: ['El Argentino: resultados de 1990', 'https://...'],`
2. En la línea del año, agregar `'diario90'` a `f` y lo que corresponda:
   - Tema: `temas:{..., O:'Nombre del tema'}` (reemplaza a `O:null`)
   - Dirección: `dir:{M:'...', O:'Nombre'}`
   - Puntaje final: `pts:{M:100, P:98.5}`
   - Rubro: `premios:[{r:'Batucada', g:[['M','Quién', 40]]}]`. Con empate, un elemento más en `g`. Quién y puntos son opcionales.
3. Correr `node --test`.

## Sumar una música, un video o una foto

Agregar una línea en `items`, en `medios.js`:

```js
{y: 1992, c: "K", tipo: "video", t: "Nippur de Lagash", dur: "26:06", autor: null, enlaces: [["Comparsa Kamarr, YouTube", "https://..."]]},
```

- `autor` es la banda, el músico o quien filmó. Quien lo subió va en `enlaces`, como fuente. Si no se sabe el autor, `null`.
- Hasta un video y dos músicas por comparsa y edición. La misma pieza en otro sitio va como otro par en `enlaces`.
- Si algo no es de esa edición, como una versión posterior, aclararlo en `nota`.

### Guardar una copia propia

Solo con licencia libre o permiso de quien hizo la obra; el permiso del sitio que la recopiló no alcanza. Poner el archivo en `medios/` y agregar al ítem:

- `copia: "medios/musica/archivo.mp3"`
- `licencia: ["CC BY 4.0", "https://..."]`, o bien `permiso: {de: "Nombre", fecha: "2027-01-15", para: "publicar en esta web"}`
- En las fotos, también `alt` (qué se ve), `w` y `h` (medidas en píxeles, hasta 1600 de ancho).

La web muestra el reproductor sola y conserva el enlace a la fuente.

### Revisar los enlaces

`node herramientas/enlaces.js` necesita conexión. Lista los caídos y, aparte, los que no pudo comprobar.
