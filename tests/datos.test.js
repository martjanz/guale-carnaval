// Compara datos.js con las tablas originales guardadas en tests/fuentes. Correr: node --test
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const D = require('../datos.js');
const leer = f => fs.readFileSync(path.join(__dirname, 'fuentes', f), 'utf8').trim().split('\n');
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const clave = s => ({MARIMARI: 'M', PAPELITOS: 'P', KAMARR: 'K', OBAHIA: 'O', ARAYEVI: 'A'})[norm(s)];
const ed = y => D.ediciones.find(e => e.y === +y);
const activas = D.ediciones.filter(e => !e.suspendida);

// Diferencias a propósito con el blog: erratas corregidas o título tomado de otra fuente.
const CORREGIDOS = {
  '1981K': 'erratas', '1982M': 'Victoria Regia', '1987M': 'ópera', '1988M': 'veneciana', '1990O': 'el blog no lo tiene; sale de un video', '1992K': 'Nippur', '1995A': 'palabra repetida',
  '1997P': 'título según Máxima y Wikipedia', '1999O': 'hechicera', '2002K': 'plenilunio', '2003M': 'Bio II según página de ganadoras',
  '2004A': 'dioses', '2008O': 'abreviado', '2009M': 'grafía de Infoeme', '2010A': 'completo según Wikipedia', '2014O': 'homo ludens',
  '2016O': 'picó', '2018A': 'singular según Análisis', '2019A': 'Bestias, no Egos'};

test('las ganadoras coinciden con Wikipedia', () => {
  const filas = leer('wikipedia-ganadoras.txt').map(l => l.split(' | '));
  assert.equal(filas.length, activas.length);
  for (const [y, c] of filas) assert.equal(ed(y).g, clave(c), y);
});
test('las reinas coinciden con Wikipedia', () => {
  for (const [y, c, n] of leer('wikipedia-reinas.txt').map(l => l.split(' | '))) {
    if (+y < 1978) continue;
    const r = ed(y).reina;
    assert.equal(norm(D.comparsas[r[0]]?.n || r[0]), norm(c), y);
    assert.equal(norm(r[1]), norm(n.replace(' |', '')), y);
  }
});
test('participaciones y títulos coinciden con Wikipedia', () => {
  for (const l of leer('wikipedia-participaciones.txt')) {
    const [c, , anios, t, tit] = l.split('|').map(s => s.trim()), k = clave(c), lista = s => s.match(/\d{4}/g).map(Number);
    const mias = activas.filter(e => k in e.temas).map(e => e.y), ganadas = activas.filter(e => e.g === k).map(e => e.y);
    assert.deepEqual(mias, lista(anios), c); // se compara la lista: el total que escribe Wikipedia no siempre coincide con ella
    assert.deepEqual(ganadas, lista(tit), c); assert.equal(ganadas.length, +t);
  }
});
test('los títulos se cuentan en total y desde 1980; solo cambia Papelitos', () => {
  const t = Object.fromEntries(Object.keys(D.comparsas).map(k => [k, Object.values(D.titulos(k))]));
  assert.deepEqual(t, {M: [22, 22], P: [14, 12], K: [3, 3], O: [4, 4], A: [5, 5]});
  for (const y of [1978, 1979]) assert.ok(ed(y).notas.some(n => n.startsWith('Título discutido')), y);
});
test('los temas de 1981 a 2020 coinciden con el blog', () => {
  const alias = [['MARIMARI', 'M'], ['PAPELITOS', 'P'], ['KAMARR', 'K'], ['OBAHIA', 'O'], ['ARAYEVI', 'A']];
  let n = 0;
  for (const l of leer('blog-temas.txt')) {
    const y = l.slice(0, 4); if (y === '2021') continue;
    const s = norm(l.slice(5)), [suf, k] = alias.find(a => s.endsWith(a[0])), tema = s.slice(0, -suf.length);
    assert.ok(k in ed(y).temas, l); n++;
    if (CORREGIDOS[y + k]) continue;
    assert.equal(ed(y).temas[k] === null ? 'FALTA' : norm(ed(y).temas[k]), tema, l);
  }
  assert.equal(n, D.ediciones.filter(e => e.y > 1980 && e.y < 2021).reduce((a, e) => a + Object.keys(e.temas).length, 0));
});
test('estructura: años corridos, fuentes válidas y usadas', () => {
  D.ediciones.forEach((e, i) => { assert.equal(e.y, 1978 + i); assert.ok(e.f.length); });
  const usadas = new Set(D.ediciones.flatMap(e => e.f));
  for (const f of usadas) assert.match(D.fuentes[f]?.[1] || '', /^https:\/\//, f);
  for (const f in D.fuentes) assert.ok(usadas.has(f), 'sin usar: ' + f);
});
test('la ganadora tiene el mayor puntaje; premios y puntajes son de comparsas que desfilaron', () => {
  for (const e of activas) {
    assert.ok(e.g in e.temas, e.y);
    if (e.pts) for (const k in e.pts) { assert.ok(k in e.temas); assert.ok(k === e.g || e.pts[k] < e.pts[e.g], `${e.y} ${k}`); }
    for (const p of e.premios || []) for (const [k] of p.g) assert.ok(k in e.temas, `${e.y} ${p.r}`);
  }
});
test('puntajes y rubros coinciden con los extractos de prensa', () => {
  for (const l of leer('prensa.txt')) {
    const [y, r, vals, f, cita] = l.split(' | '), e = ed(y), esperado = Object.fromEntries(vals.split(' ').map(v => [v.split('=')[0], +v.split('=')[1]]));
    const nums = cita.replace(/(\d), ?(\d)/g, '$1.$2').match(/\d+(\.\d+)?/g).map(Number);
    for (const v of Object.values(esperado)) assert.ok(nums.includes(v), `${v} no está en la cita: ${l}`);
    const mio = r === 'pts' ? e.pts : Object.fromEntries(e.premios.find(p => p.r === r).g.map(g => [g[0], g[2]]));
    assert.deepEqual({...mio}, esperado, l); assert.ok(e.f.includes(f), l);
  }
});
test('cada dirección es de una comparsa que desfiló; lo no leído figura entre las fuentes', () => {
  for (const e of D.ediciones) {
    for (const k in e.dir) assert.ok(k in e.temas, `${e.y} ${k}`);
    for (const f of e.sinLeer || []) assert.ok(e.f.includes(f), e.y);
  }
});
test('los pendientes aparecen cuando falta el dato y se van al cargarlo', () => {
  const e = {temas: {M: 'x', O: null}, dir: {M: 'y'}, premios: [{r: 'Música', g: [['M']]}]};
  assert.deepEqual(D.pendientes(e), {temas: ['O'], dir: ['O'], pts: ['M', 'O'], rubros: ['Batucada', 'Pasista', 'Portabanderas', 'Traje de fantasía']});
  Object.assign(e, {temas: {M: 'x', O: 'z'}, dir: {M: 'y', O: 'w'}, pts: {M: 2, O: 1}, premios: D.rubrosBase.map(r => ({r, g: [['M']]}))});
  assert.deepEqual(D.pendientes(e), {temas: [], dir: [], pts: [], rubros: []});
  assert.deepEqual(D.pendientes(ed(2021)), {temas: [], dir: [], pts: [], rubros: []});
  assert.deepEqual(D.pendientes(ed(1979)).rubros, []);
});
test('cada comparsa usa sus colores y los textos se leen (contraste 4,5 o más)', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const vars = b => Object.fromEntries([...b.matchAll(/--(\w+):(#\w+)/g)].map(m => [m[1], m[2]]));
  const raiz = vars(html.match(/:root\{([^}]*)\}/)[1]);
  const rgb = h => (h.length === 4 ? [...h.slice(1)].map(x => x + x) : h.slice(1).match(/../g)).map(x => parseInt(x, 16));
  const luz = h => rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const nombre = h => {
    const [r, g, b] = rgb(h), max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (max < 30) return 'negro'; if (min > 240) return 'blanco';
    const d = max - min, t = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
    return t < 15 || t > 345 ? 'rojo' : t < 60 ? 'dorado' : t > 185 && t < 210 ? 'celeste' : t > 210 && t < 240 ? 'azul' : 'otro';
  };
  const esperado = {M: ['rojo', 'negro'], A: ['dorado', 'negro'], O: ['azul', 'blanco'], P: ['celeste', 'blanco'], K: ['negro', 'azul']};
  assert.deepEqual(Object.keys(esperado).sort(), Object.keys(D.comparsas).sort());
  for (const k in esperado) {
    const v = vars(html.match(new RegExp(`\\[data-c=${k}\\]\\{([^}]*)\\}`))[1]);
    assert.deepEqual([nombre(v.f), nombre(v.s)], esperado[k], k);
    for (const [a, b] of [[v.c, raiz.bg], [v.c, raiz.alt], [v.t, v.f]]) assert.ok(contraste(a, b) >= 4.5, `${k}: ${a} sobre ${b} da ${contraste(a, b).toFixed(2)}`);
  }
});
test('el ícono existe y lleva los colores de las cinco comparsas', () => {
  const raiz = path.join(__dirname, '..'), html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  const iconos = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)].map(m => m[1]);
  assert.equal(iconos.length, 2);
  for (const i of iconos) assert.ok(fs.existsSync(path.join(raiz, i)), i);
  const svg = fs.readFileSync(path.join(raiz, 'favicon.svg'), 'utf8');
  for (const k in D.comparsas) for (const c of html.match(new RegExp(`\\[data-c=${k}\\]\\{[^}]*--f:(#\\w+);--s:(#\\w+)`)).slice(1)) assert.ok(svg.includes(`"${c}"`), `${k}: ${c}`);
});
