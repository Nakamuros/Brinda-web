// Carga el catálogo de Lucía (CSV + fotos ya procesadas con procesar_fotos.py) usando la API real del admin.
// Solo contra localhost. Por defecto es una simulación: lee y muestra lo que haría, sin escribir nada.
//
//   $env:ADMIN_PASSWORD = Read-Host -AsSecureString ... (la define el usuario; nunca se imprime)
//   node database/setup/tools/importar_catalogo.mjs <carpeta_datos> <carpeta_fotos> [--apply]
//
// Pasos: 1) oculta los productos de ejemplo del seed y desactiva sus categorías; 2) crea las categorías
// del CSV y deja "Combos y promociones" al final; 3) por cada fila: sube la foto, crea el producto y repone
// su stock inicial. Idempotente: si ya hay un producto con el mismo nombre, lo omite.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const API = process.env.BRINDA_API ?? 'http://localhost:8080';
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];
const SEED_SKUS = ['PIS-001', 'WHI-001', 'WHI-002', 'SNK-001', 'ICE-001'];
const SEED_CATEGORIES = ['Piscos y Whiskys', 'Hielo y Bebidas'];
const LAST_CATEGORY = 'Combos y promociones';
// Decisión del usuario (2026-12-08): los cócteles sin marca no se cargan; Lucía los crea desde el panel.
const SKIP_NAMES = ['Cóctel en lata, 2 marcas líderes (pack de 6)'];
const REASON = 'Carga inicial catálogo';

// ---------- utilidades puras (con autocomprobación) ----------
export function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field.replace(/\r$/, '')); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field.replace(/\r$/, '')); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((v) => v.trim()));
  const keys = head.map((h) => h.replace(/^﻿/, '').trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i] ?? ''])));
}
const ascii = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const cleanName = (s) => s.trim().replace(/\s+/g, ' ');
export const nameKey = (s) => ascii(cleanName(s));
// Mismo nombre de salida que procesar_fotos.py: sin extensión, sin tildes, minúsculas, guiones.
export const photoSlug = (file) =>
  ascii(file.trim().replace(/\.[a-z0-9]+$/i, '').trim()).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

assert.deepEqual(parseCsv('a,b\n"x, ""y""",2\r\n'), [{ a: 'x, "y"', b: '2' }]);
assert.equal(cleanName('  Vino Santa Julia Malbec 750 ml  (Argentina) '), 'Vino Santa Julia Malbec 750 ml (Argentina)');
assert.equal(photoSlug('Gin Gordon_s .jpg'), 'gin-gordon-s');
assert.equal(photoSlug('Vino Tinto Tabernero Borgoña tinto (Perú).webp'), 'vino-tinto-tabernero-borgona-tinto-peru');

// ---------- argumentos y salvaguardas ----------
const args = process.argv.slice(2);
const apply = args.includes('--apply');
const [dataDir, photosDir] = args.filter((a) => !a.startsWith('--'));
if (!dataDir || !photosDir) {
  console.error('Uso: node importar_catalogo.mjs <carpeta_datos> <carpeta_fotos> [--apply]');
  process.exit(2);
}
if (!LOCAL_HOSTS.includes(new URL(API).hostname)) {
  console.error(`Rechazado: la API (${new URL(API).host}) no es localhost.`);
  process.exit(2);
}
const envFile = join(dirname(fileURLToPath(import.meta.url)), '../../../backend/.env');
const dbUrl = /^DB_URL=(.*)$/m.exec(readFileSync(envFile, 'utf8'))?.[1]?.trim() ?? '';
const dbHost = /\/\/([^:/?]+)/.exec(dbUrl)?.[1];
if (!LOCAL_HOSTS.includes(dbHost)) {
  console.error('Rechazado: DB_URL de backend/.env no apunta a localhost.');
  process.exit(2);
}
const password = process.env.ADMIN_PASSWORD;
if (!password) {
  console.error('Falta $env:ADMIN_PASSWORD.');
  process.exit(2);
}

// ---------- CSV ----------
const rows = parseCsv(readFileSync(join(dataDir, 'productos_para_cargar.csv'), 'utf8'))
  .map((r) => ({
    category: cleanName(r.categoria),
    name: cleanName(r.nombre_para_catalogo),
    stock: Number(r.stock_inicial),
    price: Number(r['precio_venta_S/']),
    visible: r.visible_propuesto.trim() === 'SI',
    photo: r.archivo_foto.trim() ? photoSlug(r.archivo_foto) + '.webp' : null,
  }))
  .filter((r) => !SKIP_NAMES.some((n) => nameKey(n) === nameKey(r.name)));

const errors = [];
const seen = new Map();
for (const r of rows) {
  if (!r.category || !r.name) errors.push(`fila sin categoría o nombre: ${r.name}`);
  if (!(r.price > 0) || Math.round(r.price * 100) !== r.price * 100) errors.push(`precio inválido: ${r.name}`);
  if (!Number.isInteger(r.stock) || r.stock < 1) errors.push(`stock inválido: ${r.name}`);
  if (r.photo && !existsSync(join(photosDir, r.photo))) errors.push(`falta la foto procesada ${r.photo}`);
  if (seen.has(nameKey(r.name))) errors.push(`nombre repetido: ${r.name}`);
  if (r.photo && [...seen.values()].includes(r.photo)) errors.push(`foto repetida: ${r.photo}`);
  seen.set(nameKey(r.name), r.photo);
}
if (errors.length) {
  console.error('El CSV tiene problemas; no se carga nada:\n- ' + errors.join('\n- '));
  process.exit(1);
}

// ---------- API ----------
let cookie = '';
async function api(method, path, body) {
  const isForm = body instanceof FormData;
  const res = await fetch(API + '/api/v1' + path, {
    method,
    headers: { cookie, ...(body && !isForm ? { 'content-type': 'application/json' } : {}) },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text.slice(0, 300)}`);
  if (res.headers.get('set-cookie')) cookie = res.headers.get('set-cookie').split(';')[0];
  return text ? JSON.parse(text) : null;
}

const me = await api('POST', '/auth/login', { username: process.env.ADMIN_USER ?? 'admin', password });
if (me.mustChangePassword) {
  console.error('El admin debe cambiar la clave inicial en el panel antes de usar este script.');
  process.exit(2);
}
async function allProducts() {
  const out = [];
  for (let page = 0; ; page++) {
    const p = await api('GET', `/admin/products?visibility=ALL&size=50&page=${page}`);
    out.push(...p.content);
    if (page + 1 >= p.totalPages) return out;
  }
}
const categories = await api('GET', '/admin/categories');
const products = await allProducts();
const catByKey = new Map(categories.map((c) => [nameKey(c.name), c]));
const prodByKey = new Map(products.map((p) => [nameKey(p.name), p]));
const plan = [];
const say = (s) => { plan.push(s); console.log(s); };
const catBody = (c, patch) => ({ name: c.name, description: c.description, iconUrl: c.iconUrl,
  active: c.active, displayOrder: c.displayOrder, ...patch });

console.log(apply ? '=== EJECUTANDO (--apply) ===' : '=== SIMULACIÓN (no se escribe nada; usa --apply) ===');

// 1) Ejemplos del seed
const seedVisible = products.filter((p) => SEED_SKUS.includes(p.sku) && p.available);
say(`\n[Seed] ocultar ${seedVisible.length} producto(s): ${seedVisible.map((p) => `${p.sku} ${p.name}`).join(', ') || '—'}`);
if (apply && seedVisible.length) await api('POST', '/admin/products/visibility', { ids: seedVisible.map((p) => p.id), available: false });
for (const name of SEED_CATEGORIES) {
  const c = catByKey.get(nameKey(name));
  if (!c?.active) { say(`[Seed] categoría "${name}": ${c ? 'ya inactiva' : 'no existe'}, sin cambios`); continue; }
  say(`[Seed] desactivar categoría "${name}"`);
  if (apply) await api('PUT', `/admin/categories/${c.id}`, catBody(c, { active: false }));
}

// 2) Categorías en el orden del CSV; "Combos y promociones" al final
const csvCategories = [...new Set(rows.map((r) => r.category))];
say('');
for (const [i, name] of csvCategories.entries()) {
  const order = i + 1;
  const c = catByKey.get(nameKey(name));
  if (!c) {
    say(`[Categoría] crear "${name}" (orden ${order})`);
    if (apply) catByKey.set(nameKey(name), await api('POST', '/admin/categories', { name, description: null, iconUrl: null, active: true, displayOrder: order }));
    else catByKey.set(nameKey(name), { id: `(nueva:${name})`, name });
  } else if (c.displayOrder !== order || !c.active) {
    say(`[Categoría] "${c.name}" existe: orden ${c.displayOrder} -> ${order}${c.active ? '' : ', reactivar'}`);
    if (apply) await api('PUT', `/admin/categories/${c.id}`, catBody(c, { displayOrder: order, active: true }));
  } else say(`[Categoría] "${c.name}" existe, sin cambios`);
}
const last = catByKey.get(nameKey(LAST_CATEGORY));
const lastOrder = csvCategories.length + 1;
if (last && last.displayOrder !== lastOrder) {
  say(`[Categoría] "${last.name}": orden ${last.displayOrder} -> ${lastOrder} (al final)`);
  if (apply) await api('PUT', `/admin/categories/${last.id}`, catBody(last, { displayOrder: lastOrder }));
}

// 3) Productos
say('');
let created = 0, skipped = 0;
for (const r of rows) {
  const tag = `${r.name} | ${r.category} | S/ ${r.price.toFixed(2)} | stock ${r.stock} | ${r.visible ? 'visible' : 'OCULTO'} | ${r.photo ?? 'sin foto'}`;
  if (prodByKey.has(nameKey(r.name))) { say(`[Omitido, ya existe] ${tag}`); skipped++; continue; }
  say(`[Crear] ${tag}`);
  created++;
  if (!apply) continue;
  let imageUrl = null;
  if (r.photo) {
    const form = new FormData();
    form.append('file', new Blob([readFileSync(join(photosDir, r.photo))], { type: 'image/webp' }), r.photo);
    imageUrl = (await api('POST', '/admin/images', form)).key;
  }
  const p = await api('POST', '/admin/products', {
    categoryId: catByKey.get(nameKey(r.category)).id, sku: null, name: r.name, description: null,
    price: r.price, discountPrice: null, offerEndsAt: null, imageUrl, minStock: 0, maxStock: 0,
    available: r.visible, featured: false,
  });
  await api('POST', `/admin/inventory/products/${p.id}/restock`, { quantity: r.stock, reason: REASON });
}
const vis = rows.filter((r) => r.visible).length;
console.log(`\nResumen: ${rows.length} filas (${vis} visibles, ${rows.length - vis} ocultas) · crear ${created} · omitir ${skipped}` +
  (apply ? ' · HECHO' : ' · simulación, nada escrito'));
