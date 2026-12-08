// Lee un plató sin pintarlo: qué marcas tiene, qué piezas usa, cuáles tienen nombre (id) y texto, si es interior y qué
// piezas pide que no existen. Corre en node desde una carpeta «escena» que tenga motor/ (el motor carga sin navegador).
//   node canal/perillas/leer.mjs <escena> platos/<nombre>.js   → JSON por la salida
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [escena, rel] = process.argv.slice(2);
const salida = (o) => { process.stdout.write(JSON.stringify(o)); };
try {
  const motor = await import(pathToFileURL(path.resolve(escena, 'motor/src/motor.js')).href);
  const antes = new Set(Object.keys(motor.KIT));
  const mod = await import(pathToFileURL(path.resolve(escena, rel)).href);
  const d = mod.default;
  if (!d || typeof d !== 'object') throw new Error('el plató no exporta un objeto por defecto');
  const propias = Object.keys(motor.KIT).filter((k) => !antes.has(k));
  const piezas = [];
  const faltan = new Set();
  const cuenta = {};
  for (const e of d.piezas || []) {
    if (!Array.isArray(e)) continue;
    const [n, o = {}] = e;
    const nombre = typeof n === 'string' ? n : '(función)';
    let clave = o && o.id;
    if (!clave) { const nn = typeof n === 'string' ? n : 'f'; cuenta[nn] = (cuenta[nn] || 0) + 1; clave = `${nn}@${cuenta[nn]}`; }
    if (typeof n === 'string' && !motor.KIT[n]) faltan.add(n);
    piezas.push({ n: nombre, k: clave, texto: typeof o.texto === 'string' ? o.texto : null, color: typeof o.color === 'string' ? o.color : null });
  }
  const marcas = {};
  for (const [k, v] of Object.entries(d.marcas || {})) if (Array.isArray(v)) marcas[k] = v.map((x) => Math.round(x * 100) / 100);
  const luz = typeof d.luz === 'string' ? d.luz : (d.luz && d.luz.base) || 'dia';
  salida({ ok: faltan.size === 0, faltan: [...faltan], marcas, piezas, propias, luz, sala: !!d.sala,
    salaColores: d.sala ? ['pared', 'suelo', 'techo', 'zocalo'].filter((k) => d.sala[k] !== undefined) : [],
    fondos: (d.fondos || []).map((f) => (typeof f === 'string' ? f : f.tipo)), multitudes: Object.keys(d.multitudes || {}),
    montar: typeof d.montar === 'function' });
} catch (e) {
  salida({ ok: false, error: String(e && e.message || e).slice(0, 300) });
}
