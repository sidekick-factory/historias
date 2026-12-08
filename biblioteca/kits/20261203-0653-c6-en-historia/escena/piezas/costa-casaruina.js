// Casa de entramado a medio derribar (5 × 4,4 m, fachada a +Z). La mitad izquierda (−X) sigue en pie con su tejado;
// la derecha está abierta: muros rotos, vigas colgando y tejas por el suelo. partes.tejado = la mitad de tejado que queda
// (pivote en su base; para que caiga: rotation.z / rotation.x).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

const G = 180 / Math.PI;

registrar('costa_casaruina', { mundo: 'medieval', desc: 'Casa de entramado a medio derribar: mitad en pie con tejado y mitad abierta, vigas y sillares por el suelo. partes.tejado.', op: { color: '#f2e4c6', madera: '#6e4a2c', tejado: '#bf4a38', semilla: 3 } }, (o) => {
  const p = new Pieza('costa_casaruina', { tinta: 'edificio' });
  const r = azar(o.semilla + 5);
  const W = 5, D = 4.4, H = 2.8, mad = o.madera;
  const yeso = tex.enlucido({ color: o.color });
  // suelo interior y zócalo de piedra
  p.caja({ tam: [W, 0.14, D], en: [0, 0, 0], textura: tex.tablones({ color: '#8a6a44', tablas: 6, metros: 1 }) });
  const viga = (x0, y0, x1, y1, z, g = 0.17) => p.caja({ tam: [Math.hypot(x1 - x0, y1 - y0), g, 0.08], centro: true, en: [(x0 + x1) / 2, (y0 + y1) / 2, z], gira: [0, 0, Math.atan2(y1 - y0, x1 - x0) * G], color: mad });
  // muro trasero (altura que baja hacia la derecha), con entramado
  const hb = [2.8, 2.8, 2.5, 1.5, 0.8];
  for (let i = 0; i < 5; i++) {
    const x = -W / 2 + 0.5 + i;
    p.caja({ tam: [1.0, hb[i], 0.24], en: [x, 0.1, -D / 2 + 0.12], textura: yeso });
    if (hb[i] > 1.2) { viga(x - 0.5 + 0.08, 0.2, x + 0.5 - 0.08, hb[i] - 0.1, -D / 2 + 0.26); }
    p.caja({ tam: [0.1, hb[i], 0.1], en: [x - 0.5, 0.1, -D / 2 + 0.28], color: mad });
  }
  viga(-W / 2, 1.0, 0.8, 1.0, -D / 2 + 0.27, 0.14);
  // costado izquierdo, entero (se ve de cara desde la izquierda del plano; desde la derecha, por dentro)
  p.caja({ tam: [0.24, H, D], en: [-W / 2 + 0.12, 0.1, 0], textura: yeso });
  for (const z of [-D / 2 + 0.1, 0, D / 2 - 0.1]) p.caja({ tam: [0.1, H, 0.14], en: [-W / 2 - 0.02, 0.1, z], color: mad });
  p.caja({ tam: [0.1, 0.17, D], en: [-W / 2 - 0.02, 1.4, 0], color: mad });
  p.caja({ tam: [0.1, 0.17, D], en: [-W / 2 - 0.02, H - 0.1, 0], color: mad });
  // costado derecho: solo un muñón y un poste torcido
  p.caja({ tam: [0.24, 0.7, 1.4], en: [W / 2 - 0.12, 0.1, -1.3], textura: yeso });
  p.caja({ tam: [0.14, 1.9, 0.14], en: [W / 2 - 0.1, 0.1, 0.9], gira: [8, 0, -14], color: mad });
  // fachada: puerta con su dintel y el paño de la izquierda; el resto, derribado
  p.caja({ tam: [1.4, 2.35, 0.24], en: [-W / 2 + 0.7 + 0.12, 0.1, D / 2 - 0.12], textura: yeso });
  p.caja({ tam: [0.1, 2.35, 0.1], en: [-W / 2 + 1.5, 0.1, D / 2 + 0.01], color: mad });
  p.caja({ tam: [1.0, 2.05, 0.08], en: [-0.35, 0.1, D / 2 - 0.1], textura: tex.tablones({ color: tono(mad, 1.45), tablas: 3, metros: 1 }), gira: [0, 22, 0] });  // puerta caída hacia fuera
  p.caja({ tam: [1.6, 0.9, 0.24], en: [1.55, 0.1, D / 2 - 0.12], textura: yeso });
  viga(0.8, 0.95, 2.4, 0.95, D / 2 + 0.01, 0.14);
  // dos vigas del entramado colgando en diagonal, rotas
  p.caja({ tam: [0.16, 0.16, 2.3], centro: true, en: [1.0, 1.5, -0.6], gira: [-28, 14, 8], color: mad });
  p.caja({ tam: [0.14, 0.14, 1.7], centro: true, en: [2.0, 1.0, 0.2], gira: [-48, -20, 6], color: tono(mad, 1.1) });
  // tejado: mitad izquierda como parte suelta (pivote en la base de su apoyo)
  const hr = 1.7, Dt = D + 0.2, fi = Math.atan2(hr, Dt / 2), alero = 0.45, media = (Dt / 2 + alero) / 2, L = (Dt / 2 + alero) / Math.cos(fi);
  const t = p.parte('tejado', { en: [-1.4, H, 0] });
  const cub = tex.tejas({ color: o.tejado });
  for (const s of [1, -1]) t.caja({ tam: [2.9, 0.16, L + 0.1], centro: true, en: [0, hr - media * Math.tan(fi) + 0.1, s * media], gira: [fi * G, s > 0 ? 0 : 180, 0], textura: cub });
  t.cilindro({ radio: 0.12, alto: 2.95, centro: true, en: [0, hr + 0.14, 0], gira: [0, 0, 90], lados: 8, color: tono(o.tejado, 0.78) });
  t.extrusion({ forma: [[-Dt / 2, 0], [Dt / 2, 0], [0, hr]], fondo: 0.22, en: [-1.4, 0, 0], gira: [0, 90, 0], textura: yeso });
  // cabrios rotos que asoman por el borde derecho del tejado que queda
  for (const s of [1, -1]) t.caja({ tam: [0.12, 0.14, 2.2], centro: true, en: [1.65, hr * 0.45, s * 1.0], gira: [s * -34, 0, 0], color: mad });
  // trozo de tejado caído sobre los escombros
  p.caja({ tam: [2.2, 0.14, 1.7], centro: true, en: [1.7, 0.55, 1.4], gira: [-16, 18, 9], textura: cub });
  p.caja({ tam: [1.7, 0.14, 1.3], centro: true, en: [2.7, 0.35, 0.3], gira: [12, -24, -18], textura: cub });
  // sillares y tejas por el suelo
  for (let i = 0; i < 14; i++) {
    const x = r.entre(0.4, 3.3), z = r.entre(-1.4, 2.8), k = r.entre(0.3, 0.55);
    if (r() < 0.6) p.caja({ tam: [k * 1.5, k, k * 1.1], en: [x, 0, z], gira: [r.entre(-12, 12), r() * 360, r.entre(-12, 12)], color: tono(r.elige(['#cfc7b4', '#bdb8ae', '#e2d4b4']), r.entre(0.92, 1.05)) });
    else p.caja({ tam: [0.14, 0.14, k * 4], en: [x, 0.04, z], gira: [0, r() * 180, r.entre(-10, 10)], color: tono(mad, r.entre(0.85, 1.15)) });
  }
  return p.fin();
});
