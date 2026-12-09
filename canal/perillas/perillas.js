// Las perillas de un plató (motor con perillas, 8-dic-2026). El plató de la biblioteca NO se reescribe: se carga tal cual y
// aquí solo se giran sus perillas. Va en la escena como ./perillas.js; cada plató del video es:
//   import base from './base/<id>.js';  import { perillas } from '../perillas.js';
//   export default perillas(base, { luz: 'noche', carteles: { ventanilla: 'BANK' }, pared: '#3f51b8', quitar: [...], extras: [...] });
// Perillas:
//   luz       preajuste (dia, amanecer, atardecer, noche, interior_calido, interior_frio): cambia la base y respeta los retoques
//   sol       { az, el }: de dónde viene la luz principal (az 0 = de frente, 90 = derecha, 180 = contraluz)
//   grado     { exposicion, saturacion, contraste, vineta, resplandor }: el tono de la imagen (misma escena, otro ánimo)
//   niebla    { color, cerca, lejos } · ambiente { cielo, suelo }: el aire y el color de las sombras
//   piso      textura del suelo en exteriores (adoquin, tablones, baldosa, hormigon, hierba, tierra, marmol) o '#color':
//             el empedrado de 1890 no es el hormigon de hoy (en interiores se usa `suelo`)
//   fondo     { bruma, luces, encendidas, color }: el horizonte (ventanas encendidas = ciudad moderna de noche)
//   gente     0 a 2: multiplica las multitudes del plató (0 lo deja vacío, 1 igual, 2 lleno)
//   carteles  { <id o nombre@n>: 'TEXTO' }: el texto de las piezas que lo llevan (cartel, ventanilla, pantalla…)
//   colores   { <id o nombre@n>: '#rrggbb' }: el color de una pieza
//   pared, suelo, techo, zocalo   '#rrggbb' (solo interiores): el color de la sala, sin perder su textura
//   nubes     cuántas nubes (0 = ninguna)
//   quitar    [<id o nombre@n>]: piezas fuera
//   extras    [{ pieza, en: <marca o [x,y,z]>, gira, escala, color, texto, id }]: piezas del kit añadidas
// Las texturas del motor (§14 de API.md): una que no exista tumbaría el plató, así que se ignora.
const PISOS = ['sillares', 'ladrillo', 'tablones', 'madera', 'tejas', 'paja', 'enlucido', 'hierba', 'tierra',
  'adoquin', 'baldosa', 'chapa', 'hormigon', 'papel', 'marmol', 'agua', 'roca', 'tela', 'alfombra'];
const DIA = ['dia', 'amanecer', 'atardecer', 'noche', 'interior_calido', 'interior_frio'];

function clave(e, i, cuenta) {
  const [n, o = {}] = e;
  if (o && o.id) return o.id;
  const nombre = typeof n === 'string' ? n : 'f';
  cuenta[nombre] = (cuenta[nombre] || 0) + 1;
  return `${nombre}@${cuenta[nombre]}`;
}

function recolor(v, color) {
  if (v === undefined || v === null || v === false) return v;
  if (typeof v === 'string') return v.startsWith('#') ? color : { textura: { tipo: v, color } };
  if (typeof v === 'object') return { ...v, color };
  return v;
}

export function perillas(base, p = {}) {
  const d = { ...base };
  if (p.luz && DIA.includes(p.luz)) {
    d.luz = base.luz && typeof base.luz === 'object' ? { ...base.luz, base: p.luz } : p.luz;
    if (base.luz && typeof base.luz === 'object' && base.luz.base && base.luz.base !== p.luz) {
      // los retoques de sol de un interior no valen para la noche de un exterior (y al revés): se quedan solo los de color
      const { sol, ...resto } = d.luz; d.luz = { ...resto, base: p.luz };
    }
  }
  if (p.sol || p.grado || p.niebla || p.ambiente) {
    const l = (d.luz && typeof d.luz === 'object') ? { ...d.luz } : { base: (typeof d.luz === 'string' ? d.luz : 'dia') };
    for (const k of ['sol', 'grado', 'niebla', 'ambiente']) {
      if (p[k] && typeof p[k] === 'object') l[k] = { ...(l[k] || {}), ...p[k] };
    }
    d.luz = l;
  }
  if (p.nubes !== undefined) d.cielo = { ...(base.cielo || {}), nubes: Math.max(0, Math.min(20, +p.nubes || 0)) };
  if (p.piso && !base.sala && (PISOS.includes(String(p.piso)) || String(p.piso).startsWith('#'))) {
    const t = String(p.piso);
    d.suelo = t.startsWith('#') ? t
      : (base.suelo && typeof base.suelo === 'object'
        ? { ...base.suelo, textura: { ...((base.suelo.textura && typeof base.suelo.textura === 'object') ? base.suelo.textura : {}), tipo: t } }
        : { textura: { tipo: t } });
  }
  if (p.fondo && typeof p.fondo === 'object' && Array.isArray(base.fondos)) {
    d.fondos = base.fondos.map((f) => {
      const y = { ...f };
      for (const k of ['bruma', 'luces', 'encendidas', 'color', 'color2']) if (p.fondo[k] !== undefined) y[k] = p.fondo[k];
      return y;
    });
  }
  if (p.gente !== undefined && base.multitudes && typeof base.multitudes === 'object') {
    const g = Math.max(0, Math.min(2, +p.gente || 0));
    const m = {};
    if (g > 0) {
      for (const [k, v] of Object.entries(base.multitudes)) {
        if (!v || typeof v !== 'object') { m[k] = v; continue; }
        const y = { ...v };
        for (const campo of ['n', 'filas', 'columnas']) {
          if (typeof y[campo] === 'number') y[campo] = Math.max(1, Math.round(y[campo] * g));
        }
        m[k] = y;
      }
    }
    d.multitudes = m;
  }
  if (base.sala && typeof base.sala === 'object') {
    const s = { ...base.sala };
    for (const k of ['pared', 'suelo', 'techo', 'zocalo']) if (p[k]) s[k] = recolor(s[k] ?? p[k], p[k]);
    d.sala = s;
  }
  const quitar = new Set(p.quitar || []);
  const cuenta = {};
  const piezas = [];
  (base.piezas || []).forEach((e, i) => {
    if (!Array.isArray(e)) { piezas.push(e); return; }
    const k = clave(e, i, cuenta);
    if (quitar.has(k)) return;
    const o = { ...(e[1] || {}) };
    if (p.carteles && typeof p.carteles[k] === 'string') o.texto = p.carteles[k];
    if (p.colores && typeof p.colores[k] === 'string') o.color = p.colores[k];
    piezas.push([e[0], o, ...e.slice(2)]);
  });
  const marcas = base.marcas || {};
  for (const x of p.extras || []) {
    if (!x || !x.pieza) continue;
    const en = typeof x.en === 'string' ? (marcas[x.en] || [0, 0, 0]) : (Array.isArray(x.en) ? x.en : [0, 0, 0]);
    const o = { en: [en[0] + ((x.mueve || [])[0] || 0), en[1] + ((x.mueve || [])[1] || 0), en[2] + ((x.mueve || [])[2] || 0)] };
    for (const k of ['gira', 'escala', 'color', 'texto', 'id']) if (x[k] !== undefined) o[k] = x[k];
    piezas.push([x.pieza, o]);
  }
  d.piezas = piezas;
  return d;
}
// Las perillas de un plató (motor con perillas, 8-dic-2026). El plató de la biblioteca NO se reescribe: se carga tal cual y
// aquí solo se giran sus perillas. Va en la escena como ./perillas.js; cada plató del video es:
//   import base from './base/<id>.js';  import { perillas } from '../perillas.js';
//   export default perillas(base, { luz: 'noche', carteles: { ventanilla: 'BANK' }, pared: '#3f51b8', quitar: [...], extras: [...] });
// Perillas:
//   luz       preajuste (dia, amanecer, atardecer, noche, interior_calido, interior_frio): cambia la base y respeta los retoques
//   carteles  { <id o nombre@n>: 'TEXTO' }: el texto de las piezas que lo llevan (cartel, ventanilla, pantalla…)
//   colores   { <id o nombre@n>: '#rrggbb' }: el color de una pieza
//   pared, suelo, techo, zocalo   '#rrggbb' (solo interiores): el color de la sala, sin perder su textura
//   nubes     cuántas nubes (0 = ninguna)
//   quitar    [<id o nombre@n>]: piezas fuera
//   extras    [{ pieza, en: <marca o [x,y,z]>, gira, escala, color, texto, id }]: piezas del kit añadidas
const DIA = ['dia', 'amanecer', 'atardecer', 'noche', 'interior_calido', 'interior_frio'];

function clave(e, i, cuenta) {
  const [n, o = {}] = e;
  if (o && o.id) return o.id;
  const nombre = typeof n === 'string' ? n : 'f';
  cuenta[nombre] = (cuenta[nombre] || 0) + 1;
  return `${nombre}@${cuenta[nombre]}`;
}

function recolor(v, color) {
  if (v === undefined || v === null || v === false) return v;
  if (typeof v === 'string') return v.startsWith('#') ? color : { textura: { tipo: v, color } };
  if (typeof v === 'object') return { ...v, color };
  return v;
}

export function perillas(base, p = {}) {
  const d = { ...base };
  if (p.luz && DIA.includes(p.luz)) {
    d.luz = base.luz && typeof base.luz === 'object' ? { ...base.luz, base: p.luz } : p.luz;
    if (base.luz && typeof base.luz === 'object' && base.luz.base && base.luz.base !== p.luz) {
      // los retoques de sol de un interior no valen para la noche de un exterior (y al revés): se quedan solo los de color
      const { sol, ...resto } = d.luz; d.luz = { ...resto, base: p.luz };
    }
  }
  if (p.nubes !== undefined) d.cielo = { ...(base.cielo || {}), nubes: Math.max(0, Math.min(20, +p.nubes || 0)) };
  if (base.sala && typeof base.sala === 'object') {
    const s = { ...base.sala };
    for (const k of ['pared', 'suelo', 'techo', 'zocalo']) if (p[k]) s[k] = recolor(s[k] ?? p[k], p[k]);
    d.sala = s;
  }
  const quitar = new Set(p.quitar || []);
  const cuenta = {};
  const piezas = [];
  (base.piezas || []).forEach((e, i) => {
    if (!Array.isArray(e)) { piezas.push(e); return; }
    const k = clave(e, i, cuenta);
    if (quitar.has(k)) return;
    const o = { ...(e[1] || {}) };
    if (p.carteles && typeof p.carteles[k] === 'string') o.texto = p.carteles[k];
    if (p.colores && typeof p.colores[k] === 'string') o.color = p.colores[k];
    piezas.push([e[0], o, ...e.slice(2)]);
  });
  const marcas = base.marcas || {};
  for (const x of p.extras || []) {
    if (!x || !x.pieza) continue;
    const en = typeof x.en === 'string' ? (marcas[x.en] || [0, 0, 0]) : (Array.isArray(x.en) ? x.en : [0, 0, 0]);
    const o = { en: [en[0] + ((x.mueve || [])[0] || 0), en[1] + ((x.mueve || [])[1] || 0), en[2] + ((x.mueve || [])[2] || 0)] };
    for (const k of ['gira', 'escala', 'color', 'texto', 'id']) if (x[k] !== undefined) o[k] = x[k];
    piezas.push([x.pieza, o]);
  }
  d.piezas = piezas;
  return d;
}
