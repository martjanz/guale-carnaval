// Reglas de medios.js: qué puede enlazarse y qué puede copiarse. Correr: node --test
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), D = require('../datos.js'), M = require('../medios.js');
const ed = y => D.ediciones.find(e => e.y === y), que = m => `${m.y} ${m.c} ${m.t}`;

test('cada ítem es de una edición disputada y de una comparsa que desfiló', () => {
  assert.ok(M.items.length);
  for (const m of M.items) {
    assert.ok(ed(m.y) && !ed(m.y).suspendida, que(m));
    assert.ok(m.c === null || m.c in ed(m.y).temas, que(m));
    assert.ok(['musica', 'video', 'foto', 'letra'].includes(m.tipo) && m.t, que(m));
    assert.ok('autor' in m, que(m));
  }
});
test('todo ítem tiene enlaces https, sin repetir en la misma edición', () => {
  for (const e of D.ediciones) {
    const urls = M.de(e.y).flatMap(m => m.enlaces.map(x => x[1]));
    assert.equal(new Set(urls).size, urls.length, e.y);
  }
  for (const m of M.items) {
    assert.ok(m.enlaces.length, que(m));
    for (const [f, u] of m.enlaces) { assert.ok(f, que(m)); assert.match(u, /^https:\/\/\S+$/, que(m)); }
  }
});
test('hasta un video y dos músicas por comparsa y edición', () => {
  const n = {};
  for (const m of M.items) if (m.c) { const k = `${m.y} ${m.c} ${m.tipo}`; n[k] = (n[k] || 0) + 1; }
  for (const k in n) assert.ok(n[k] <= (k.endsWith('musica') ? 2 : k.endsWith('video') ? 1 : 9), k);
});
test('solo se copia lo que tiene licencia o permiso, y no hay archivos sueltos', () => {
  const copias = M.items.filter(m => m.copia);
  for (const m of copias) {
    assert.ok(fs.existsSync(path.join(raiz, m.copia)), m.copia);
    assert.ok(m.licencia?.length === 2 || m.permiso, 'sin licencia ni permiso: ' + m.copia);
  }
  const hay = fs.readdirSync(path.join(raiz, 'medios'), {recursive: true, withFileTypes: true})
    .filter(f => f.isFile() && !f.name.startsWith('.')).map(f => path.relative(raiz, path.join(f.parentPath, f.name)).split(path.sep).join('/'));
  assert.deepEqual(hay.sort(), copias.map(m => m.copia).sort());
});
test('cada foto está copiada y tiene autor, texto alternativo y medidas', () => {
  for (const m of M.items.filter(m => m.tipo === 'foto')) { assert.ok(m.copia && m.autor && m.alt, que(m)); assert.ok(m.w <= 1600 && m.h, que(m)); }
});
test('faltan: comparsas sin música ni video, salvo años suspendidos o de corsos barriales', () => {
  assert.deepEqual(M.faltan(ed(1992)), []);
  assert.deepEqual(M.faltan(ed(1984)), ['P', 'O', 'A']);
  assert.deepEqual(M.faltan(ed(1979)), []);
  assert.deepEqual(M.faltan(ed(2021)), []);
});
test('la web carga los medios antes de dibujar y no incrusta reproductores ajenos', () => {
  const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  assert.ok(html.indexOf('src="medios.js"') > html.indexOf('src="datos.js"'));
  assert.ok(html.indexOf('src="medios.js"') < html.indexOf('MEDIOS.de('));
  assert.ok(!html.includes('<iframe'));
});
test('el control de enlaces no da por caído lo que no pudo comprobar', () => {
  const {clasificar} = require('../herramientas/enlaces.js');
  assert.deepEqual([200, 301, 401, 404, 410, 403, 429, 503, 0].map(clasificar),
    ['ok', 'ok', 'caido', 'caido', 'caido', 'sin comprobar', 'sin comprobar', 'sin comprobar', 'sin comprobar']);
});
