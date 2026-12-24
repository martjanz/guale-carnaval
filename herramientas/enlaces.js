// Revisa los enlaces de medios.js. Necesita conexión. Correr: node herramientas/enlaces.js
const M = require('../medios.js');
const clasificar = s => s >= 200 && s < 400 ? 'ok' : [401, 404, 410].includes(s) ? 'caido' : 'sin comprobar';
// Un video borrado de YouTube igual responde 200: se consulta por oembed, que sí avisa.
const consulta = u => /^https:\/\/www\.youtube\.com\/watch/.test(u) ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u) : u;

async function estado(u) {
  try {
    const r = await fetch(consulta(u), {signal: AbortSignal.timeout(10000)});
    await r.body?.cancel();
    return r.status;
  } catch { return 0; }
}
async function revisar() {
  const cola = [...new Map(M.items.flatMap(m => m.enlaces.map(([, u]) => [u, `${m.y} ${m.c || 'edición'} ${m.t}`])))];
  const total = cola.length, res = {ok: [], caido: [], 'sin comprobar': []};
  await Promise.all(Array.from({length: 4}, async () => {
    for (let x; (x = cola.shift());) { const s = await estado(x[0]); res[clasificar(s)].push(`${x[1]}: ${x[0]} (${s || 'sin respuesta'})`); }
  }));
  console.log(`${total} enlaces: ${res.ok.length} funcionan, ${res.caido.length} caídos, ${res['sin comprobar'].length} sin comprobar`);
  for (const [t, k] of [['Caídos', 'caido'], ['Sin comprobar', 'sin comprobar']]) if (res[k].length) console.log(`\n${t}\n` + res[k].sort().join('\n'));
  if (res.caido.length) process.exitCode = 1;
}
if (require.main === module) revisar();
module.exports = {clasificar};
