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
