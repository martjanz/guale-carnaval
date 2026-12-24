# Músicas, videos y fotos por edición

Estado: aprobado el 24 de diciembre de 2026 y construido.

## Para qué

Darle contexto a cada edición: además de temas, puntajes y premios, poder escuchar y ver cómo fue. Y no depender del todo de sitios que se pueden caer.

## Decidido con Martín

- Enlazar músicas y videos; copiar al repositorio solo las fotos con licencia libre.
- Dejar lugar para copias propias de músicas, videos e imágenes, que se suman cuando su autor lo autoriza.
- Los sitios de origen (el blog El Carnaval se vive así, el canal de Facundo Gebhardt) no son dueños del material: recopilaron obras de terceros. Autor y fuente se muestran por separado.

## Fuera de alcance

- Transcribir letras. Si aparece una letra publicada por sus autores, se enlaza.
- Descargar videos o audios de YouTube o iVoox.
- Pedir los permisos. Es un paso aparte, que esta estructura deja preparado.

## Sería un fracaso si

- Se publica material ajeno sin permiso.
- Se muestra como música de una edición la de otra. Caso conocido: el resumen de campeonas usa otras canciones en 1983 y 1984.
- La web se vuelve lenta o deja de abrirse directo desde el archivo.

## Enfoques considerados

1. **Enlaces y copias autorizadas (elegido).** Hay contenido desde el primer día y cada copia se suma sin rediseñar. A cambio, hasta tener permisos, músicas y videos siguen dependiendo de otros sitios.
2. **Primero permisos.** Lo más sólido, pero la web no cambia hasta que respondan.
3. **Solo enlaces.** Lo más rápido; no resuelve la dependencia.

## Lo que se ve

En la edición elegida, debajo de temáticas y premios y antes de las notas:

```
Para escuchar y ver

[foto]  Carroza, 2010
        Foto: Belgrano, dominio público

● Kamarr
  ▶ Video   Nippur de Lagash            26:06
            Autor sin identificar · Fuente: Comparsa Kamarr, YouTube
● Papelitos
  ♪ Música  Quijotada
            Nueva Lógika · Fuente: Facundo Gebhardt, YouTube
● Marí Marí
  Pendiente
```

- Las comparsas van en el mismo orden que en la lista de temáticas.
- Cada enlace abre el sitio original en otra pestaña. No hay reproductores incrustados: pesan, rastrean al visitante y YouTube puede rechazarlos cuando la página se abre desde un archivo.
- Si el ítem tiene copia propia, se ve un reproductor de audio o video del navegador, que no carga nada hasta tocarlo. El enlace a la fuente se mantiene.
- Las fotos cargan recién al acercarse a ellas, con texto alternativo, autor, licencia y enlace al original.
- Una foto que no identifica a la comparsa se muestra como foto de la edición, sin atribuirla a ninguna.
- En “Qué falta completar” se agrega la fila “Músicas y videos”.

## Datos

Archivo nuevo `medios.js`, al lado de `datos.js`, que queda solo con resultados. Una entrada por ítem:

```js
{y: 1992, c: 'K', tipo: 'video', t: 'Nippur de Lagash', dur: '26:06',
 autor: null, enlaces: [['Comparsa Kamarr, YouTube', 'https://…']]}
```

| Campo | Contenido |
|---|---|
| `y` | Año de la edición |
| `c` | Comparsa; `null` si es de la edición en general |
| `tipo` | `musica`, `video`, `foto` o `letra` |
| `t` | Título |
| `dur` | Duración, si se conoce |
| `autor` | Banda, músico o quien filmó. `null` se muestra como “Autor sin identificar” |
| `enlaces` | Uno o más pares fuente y dirección. El primero es el principal |
| `copia` | Ruta en `medios/`. Exige `licencia` o `permiso` |
| `licencia` | Nombre y enlace, para obras libres |
| `permiso` | Quién autorizó, cuándo y para qué |
| `nota` | Aclaración visible, por ejemplo “la música no es la original” |

Quien sube un video no figura como autor salvo que sea la propia banda o lo diga la descripción.

## Carga inicial

- **Videos y músicas:** listas del canal de Gebhardt, los 53 audios de iVoox y los canales de las comparsas y bandas. Un ítem entra solo si año y comparsa están claros en el título o la descripción y la comparsa desfiló ese año. Lo dudoso queda afuera y se informa.
- **Repetidos:** hasta un video y dos músicas por comparsa y edición; los equivalentes van como enlaces alternativos. Se prefiere el canal de la banda o la comparsa.
- **Resumen de campeonas:** se enlaza en 1982, 1983 y 1984 para la comparsa ganadora, que no tenía otro material, con la nota sobre la música en 1983 y 1984.
- **Fotos:** selección de Wikimedia Commons, reducidas a 1600 px de ancho como máximo, con el cambio aclarado en el crédito. Quedan afuera los retratos de personas ajenas al desfile y las fotos sin edición clara. La foto del Corsódromo se titula 1997 pero está fechada el 15 de enero de 1998: va en 1997, como la presenta su autor, con una nota que aclara la diferencia.
- **Tema de O’Bahía 1990:** “Amazonia, Salvaje y Selvática”, con ese video como fuente. El blog lo da por faltante, así que se suma a las diferencias conocidas de la prueba.

## Control de enlaces

`node herramientas/enlaces.js` revisa todos los enlaces de `medios.js`, de a pocos a la vez y con tiempo máximo. Informa por separado los caídos y los que no pudo comprobar. Se corre a mano: no forma parte de `node --test`, que sigue funcionando sin conexión.

## Pruebas

- Cada ítem apunta a una edición disputada y a una comparsa que desfiló ese año.
- Todo ítem tiene al menos un enlace `https` y no hay direcciones repetidas en una misma edición.
- Toda copia existe, tiene licencia o permiso, y no hay archivos sueltos en `medios/`.
- Toda foto tiene autor y texto alternativo.
- Revisión en el navegador, en escritorio y celular, y abriendo `index.html` como archivo.

El README suma cómo cargar un ítem, una copia autorizada y cómo correr el control.

## Queda a criterio de quien lo construya

Detalles visuales dentro del estilo actual y organización interna del código, sin dependencias ni compilación.
