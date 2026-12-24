# Músicas, videos y fotos por edición: plan de trabajo

> **Para quien lo ejecute:** usar superpowers:executing-plans, tarea por tarea.

**Objetivo:** que cada edición muestre músicas, videos y fotos de sus comparsas, con autor y fuente.

**Arquitectura:** `medios.js` guarda una lista plana de ítems y dos funciones para consultarla. `index.html` la dibuja debajo de temáticas y premios. `herramientas/enlaces.js` controla los enlaces a mano.

**Tecnología:** HTML, CSS y JavaScript sin dependencias ni compilación; pruebas con `node --test`.

**Diseño:** `docs/superpowers/specs/2026-12-24-musicas-videos-fotos-design.md`

## Condiciones generales

- `index.html` se abre directo como archivo. `node --test` funciona sin conexión.
- No se descargan audios ni videos. Solo se copian fotos con licencia libre, de 1600 px de ancho como máximo.
- Hasta un video y dos músicas por comparsa y edición; los repetidos van como enlaces alternativos.
- `autor: null` se muestra como “Autor sin identificar”.

## Casos a cuidar

1. Comillas o `<` en un título de terceros: se muestran como texto.
2. Edición sin ningún medio o suspendida (2021): sin sección vacía ni errores.
3. Título muy largo en un celular: no ensancha la página.
4. Copia autorizada: se reproduce en la página y conserva el enlace a la fuente.
5. Enlace que no responde por un límite del sitio: el control dice “sin comprobar”, no “caído”.

## Tarea 1: datos

**Archivos:** crear `medios.js`, `medios/fotos/*.jpg`, `tests/medios.test.js`; modificar `datos.js` y `tests/datos.test.js`.

**Produce:** `MEDIOS = {items, de(y), faltan(e)}`. `de(y)` devuelve los ítems del año; `faltan(e)` devuelve las claves de comparsa sin música ni video, y `[]` si la edición está suspendida o es barrial.

- [x] Escribir las pruebas: edición disputada y comparsa que desfiló; enlaces `https` sin repetir en la edición; topes por comparsa; copias existentes con `licencia` o `permiso`; ningún archivo suelto en `medios/`; fotos con `autor` y `alt`; `faltan` en 1992, 1979 y 2021.
- [x] Correrlas y verlas fallar porque no existe `medios.js`.
- [x] Reunir los ítems, asignarlos por año y comparsa y revisar a mano los dudosos.
- [x] Completar el tema de O’Bahía 1990 en `datos.js`, con fuente `ob90`, y `'1990O'` en `CORREGIDOS`.
- [x] Correr `node --test`: todo pasa.

## Tarea 2: sección en la web

**Archivos:** modificar `index.html`; probar en `tests/medios.test.js`.

**Usa:** `MEDIOS.de(y)` y `MEDIOS.faltan(e)`.

- [x] Prueba: `index.html` carga `medios.js` antes del código y no contiene `<iframe`.
- [x] Dibujar “Para escuchar y ver” entre los premios y las notas, y la fila “Músicas y videos” en los pendientes.
- [x] Revisar en el navegador los cinco casos a cuidar, en 375 px y en escritorio.

## Tarea 3: control de enlaces y README

**Archivos:** crear `herramientas/enlaces.js`; modificar `README.md` y `tests/medios.test.js`.

**Produce:** `clasificar(estado)`: 200 a 399 es `ok`; 401, 404 y 410 es `caido`; el resto, incluido `0` por falta de respuesta, es `sin comprobar`.

- [x] Prueba de `clasificar` con 200, 404, 429, 503 y 0.
- [x] Implementar: cuatro pedidos a la vez, 10 segundos de máximo; YouTube se consulta por `oembed`, porque un video borrado igual responde 200.
- [x] Correr el control y corregir los caídos.
- [x] Documentar en el README cómo cargar un ítem y una copia autorizada, y cómo correr el control.
