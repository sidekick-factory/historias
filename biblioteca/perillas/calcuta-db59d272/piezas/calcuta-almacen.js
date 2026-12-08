// calcuta_almacen: almacén colonial de la Compañía (fachada encalada con arcada, persianas verdes y tejado de cuatro aguas).
// La fachada mira a +Z. Un piso de arcos abajo y otro de ventanas arriba.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('calcuta_almacen', { mundo: 'comun', desc: 'Almacén colonial de dos pisos con arcada, persianas y balcón (fachada a +Z). 9 m de ancho por defecto.', op: { ancho: 9, fondo: 5, alto: 3.4, color: '#f2dca0', persianas: '#2f8f5a', tejado: '#b5473a', luces: false } }, (o) => {
  const p = new Pieza('calcuta_almacen', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, h = o.alto, yeso = tex.enlucido({ color: o.color, semilla: 4 });
  const n = Math.max(2, Math.round(W / 2.4)), av = W / n;
  // planta baja: muro con arcos (se ve el interior oscuro)
  const huecos = []; for (let i = 0; i < n; i++) huecos.push({ x: -W / 2 + av * (i + 0.5), y: 0, ancho: av * 0.62, alto: h * 0.78, arco: true });
  p.muro({ tam: [W, h, 0.5], en: [0, 0, D / 2], huecos, textura: yeso });
  p.caja({ tam: [W, h, D - 0.5], en: [0, 0, -0.25], color: '#2a2230' });
  p.caja({ tam: [W - 0.4, h - 0.15, 0.1], en: [0, 0, D / 2 - 0.4], color: '#241a2a', tinta: false });
  // piso alto
  p.caja({ tam: [W, h * 0.95, D], en: [0, h, 0], textura: yeso });
  p.caja({ tam: [W + 0.3, 0.16, D + 0.3], en: [0, h - 0.06, 0], color: tono(o.color, 0.82) });       // cornisa entre pisos
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + av * (i + 0.5), y = h + 0.55, z = D / 2 + 0.02;
    p.caja({ tam: [0.9, 1.5, 0.08], en: [cx, y - 0.1, z], color: o.luces ? '#ffd98a' : '#2c3a5a', ...(o.luces ? { emite: '#ffc45e', fuerza: 1.3 } : {}) });
    for (const s of [-1, 1]) p.caja({ tam: [0.42, 1.5, 0.07], en: [cx + s * 0.6, y - 0.1, z + 0.03], color: o.persianas });
    p.caja({ tam: [1.9, 0.12, 0.5], en: [cx, y - 0.2, z + 0.2], color: '#6e4a2c' });                 // balconcillo
    p.caja({ tam: [1.9, 0.4, 0.05], en: [cx, y - 0.08, z + 0.44], color: '#6e4a2c', tinta: false });
  }
  // tejado de cuatro aguas (dos prismas cruzados) con alero
  p.tejado({ tam: [W + 0.9, 1.5, D + 0.9], en: [0, h * 1.95, 0], gira: [0, 90, 0], textura: tex.tejas({ color: o.tejado }) });
  p.caja({ tam: [W + 0.9, 0.12, D + 0.9], en: [0, h * 1.95 - 0.04, 0], color: tono(o.tejado, 0.7), funde: true });
  return p.fin();
});
