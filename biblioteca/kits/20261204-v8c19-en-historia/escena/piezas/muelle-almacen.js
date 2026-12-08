// Almacén de ladrillo del puerto: portón doble, ventanas, trampilla del altillo con pescante.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;
const G = 180 / Math.PI;

registrar('muelle_almacen', {
  mundo: 'comun',
  desc: 'Almacén portuario de ladrillo con tejado de pizarra (`ancho` 11 × `fondo` 7 × `alto` 5,2 m). Fachada a +Z, portón al centro, pescante sobre la trampilla del altillo, rótulo.',
  op: { ancho: 11, fondo: 7, alto: 5.2, color: '#b8573f', tejado: '#475a78', texto: 'ALMACEN', madera: '#5a3d26', semilla: 1 },
}, (o) => {
  const p = new Pieza('muelle_almacen', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, hr = D * 0.42;
  const ladr = tex.ladrillo({ color: o.color, semilla: o.semilla });
  p.caja({ tam: [W, H, D], textura: ladr });
  // hastial
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [0, hr]], fondo: W, en: [0, H, 0], gira: 90, textura: ladr, funde: true });
  // tejado de pizarra con alero
  const alero = 0.5, fi = Math.atan2(hr, D / 2), media = (D / 2 + alero) / 2, L = (D / 2 + alero) / Math.cos(fi);
  const cub = tex.tejas({ color: o.tejado });
  for (const s of [1, -1]) p.caja({ tam: [W + alero * 2, 0.16, L + 0.12], centro: true, en: [0, H + hr - media * Math.tan(fi) + 0.1, s * media], gira: [fi * G, s > 0 ? 0 : 180, 0], textura: cub });
  p.cilindro({ radio: 0.13, alto: W + alero * 2 + 0.06, centro: true, en: [0, H + hr + 0.14, 0], gira: [0, 0, 90], lados: 8, color: tono(o.tejado, 0.75) });
  // portón doble con aspa
  const z = D / 2 + 0.04;
  const pw = 3.2, ph = 3.4;
  p.caja({ tam: [pw + 0.4, 0.3, 0.12], en: [0, ph, z], color: tono(o.color, 1.3) });
  for (const s of [-1, 1]) {
    p.caja({ tam: [pw / 2 - 0.04, ph, 0.1], en: [s * (pw / 4 + 0.02), 0, z + 0.02], textura: tex.tablones({ color: o.madera, tablas: 4, metros: 1 }) });
    p.caja({ tam: [pw / 2 - 0.2, 0.14, 0.06], centro: true, en: [s * (pw / 4 + 0.02), ph / 2, z + 0.1], gira: [0, 0, s * 52], color: tono(o.madera, 0.7) });
  }
  p.caja({ tam: [pw + 0.6, 0.12, 0.7], en: [0, 0, z + 0.3], color: '#8a8a96' });
  // ventanas bajas a los lados y del altillo
  const vent = (cx, cy, a, h) => {
    p.caja({ tam: [a + 0.24, h + 0.24, 0.08], en: [cx, cy - 0.12, z], color: '#efe6d2' });
    p.caja({ tam: [a, h, 0.1], en: [cx, cy, z + 0.01], color: '#2d4670' });
    p.caja({ tam: [0.06, h, 0.12], en: [cx, cy, z + 0.02], color: '#efe6d2' });
    p.caja({ tam: [a, 0.06, 0.12], en: [cx, cy + h / 2, z + 0.02], color: '#efe6d2' });
  };
  for (const x of [-4.1, -2.9, 2.9, 4.1].map((v) => v * (W / 11))) vent(x, 1.2, 0.8, 1.3);
  for (const x of [-4.1, -2.9, 2.9, 4.1].map((v) => v * (W / 11))) vent(x, 3.1, 0.8, 1.1);
  // trampilla del altillo + pescante
  p.caja({ tam: [1.1, 1.5, 0.1], en: [0, ph + 0.5, z + 0.01], textura: tex.tablones({ color: o.madera, tablas: 3, metros: 1 }) });
  p.caja({ tam: [0.14, 0.14, 1.5], en: [0, H - 0.5, D / 2 + 0.6], color: '#4a3220' });
  p.caja({ tam: [0.1, 0.1, 0.9], centro: true, en: [0, H - 0.8, D / 2 + 0.2], gira: [-45, 0, 0], color: '#4a3220' });
  p.tubo({ puntos: [[0, H - 0.5, D / 2 + 1.25], [0, H - 1.6, D / 2 + 1.25], [0, H - 2.1, D / 2 + 1.25]], radio: 0.025, color: '#c9a469' });
  p.caja({ tam: [0.2, 0.1, 0.1], en: [0, H - 2.25, D / 2 + 1.2], color: '#2f3442' });
  // rótulo
  p.cartel({ texto: o.texto, tam: [3.6, 0.7], en: [0, 3.9, z + 0.02], fondo: '#efe6d2', colorTexto: '#7a2f20', borde: '#4a3220' });
  // chimenea
  p.caja({ tam: [0.7, 1.6, 0.7], en: [W * 0.32, H + hr * 0.35, -D * 0.1], textura: ladr });
  return p.fin();
});
