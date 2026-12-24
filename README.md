# Carnaval de Gualeguaychú

Archivo de temáticas, ganadoras, reinas y premios por rubro, de 1978 a 2026.

**Ver la web:** https://martjanz.github.io/guale-carnaval/

- `index.html`: la web, sin dependencias ni compilación. Se abre directo en el navegador.
- `datos.js`: todos los datos, con las fuentes y notas de cada edición. Para corregir o completar algo, se edita acá.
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
