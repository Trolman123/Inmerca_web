const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { dirname, resolve } = require('node:path');
const { runInNewContext } = require('node:vm');

const read = file => readFileSync(resolve(__dirname, '..', file), 'utf8');
const page = 'index.html';
const translations = runInNewContext(read('js/translations.js') + '\nTRANSLATIONS');

const html = read(page);

test(page + ' — enlaces internos, archivos y fuentes', () => {
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'ID duplicado');
  for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (ref.startsWith('#')) {
      assert.ok(ids.includes(ref.slice(1)), ref);
      continue;
    }
    if (/^[a-z]+:/i.test(ref)) continue;
    const file = decodeURIComponent(ref.split('?')[0]);
    assert.ok(existsSync(resolve(__dirname, '..', file)), ref);
    if (!file.endsWith('.css')) continue;
    for (const [, asset] of read(file).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
      const path = resolve(__dirname, '..', dirname(file), decodeURIComponent(asset));
      assert.ok(existsSync(path), asset);
    }
  }
});

test(page + ' — traducciones y opciones en ambos idiomas', () => {
  for (const lang of ['en', 'es']) {
    const dict = translations[lang];
    for (const [, type, key] of html.matchAll(/data-i18n(-[a-z]+)?="([^"]+)"/g)) {
      assert.ok(dict[key], lang + ' ' + key);
      if (!type) assert.doesNotMatch(dict[key], /<\/?[a-z]/i, key);
    }
    for (const [, key, body] of html.matchAll(/<select[^>]+data-i18n-options="([^"]+)"[^>]*>(.*?)<\/select>/gs)) {
      const labels = Array.from(body.matchAll(/<option>(.*?)<\/option>/g), m => m[1]);
      assert.equal(dict[key].length, labels.length, key);
      if (lang === 'en') assert.deepEqual([...dict[key]], labels);
    }
  }
});

test('El catálogo mantiene las mismas claves en inglés y español', () => {
  assert.deepEqual(Object.keys(translations.es).sort(), Object.keys(translations.en).sort());
});

test('Un solo menú, portada y listado de contenido para todos los anchos', () => {
  assert.equal(html.match(/<nav\b/g).length, 1);
  assert.equal(html.match(/<h1\b/g).length, 1);
  assert.equal(html.match(/<section\b/g).length, 10);
  for (const id of ['inicio', 'nosotros', 'servicios', 'flota', 'operaciones', 'galeria', 'contacto']) {
    assert.ok(html.includes('id="' + id + '"'), id);
  }
  for (let i = 1; i <= 11; i++) {
    assert.equal(html.split('data-i18n="svc' + i + '.title"').length, 2, 'Servicio ' + i);
  }
  for (let i = 1; i <= 5; i++) {
    assert.equal(html.split('data-i18n="metodo.s' + i + '.t"').length, 2, 'Fase ' + i);
  }
});

test('Las dos hojas de estilo tienen condiciones complementarias', () => {
  assert.match(html, /href="css\/style\.css" media="not all and \(max-width: 720px\)"/);
  assert.match(html, /href="css\/mobile\.css" media="\(max-width: 720px\)"/);
});

test('Vercel conserva los enlaces antiguos sin detección por dispositivo', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.doesNotMatch(JSON.stringify(config), /user-agent/i);
  for (const url of ['/mobile', '/mobile.html']) {
    assert.ok(config.redirects.some(rule => rule.source === url && rule.destination === '/'));
  }
});
