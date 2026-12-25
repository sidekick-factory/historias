// Piezas del muelle: cobertizo de aduanas de ladrillo con su letrero de bienvenida.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('muelle_cobertizo', {
  mundo: 'comun',
  desc: 'Cobertizo de ladrillo de un muelle de 1900 (19 × 9 m, 6 m de alto, tejado oscuro, chimenea, portón doble y ventanas) con un letrero de bienvenida sobre el portón. La fachada mira a +Z; centro de la base en el origen.',
  op: { ancho: 19, fondo: 9, alto: 5.6, texto: 'BIENVENIDOS A AMÉRICA', ladrillo: '#b9553a' },
}, (o) => {
  const p = new Pieza('muelle_cobertizo', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto;
  const lad = tex.ladrillo({ color: o.ladrillo, metros: 1.8 });
  p.caja({ tam: [W, H, 0.5], en: [0, 0, D / 2 - 0.25], textura: lad });
  p.caja({ tam: [W, H, 0.5], en: [0, 0, -D / 2 + 0.25], textura: lad });
  for (const s of [-1, 1]) p.caja({ tam: [0.5, H, D - 1], en: [s * (W / 2 - 0.25), 0, 0], textura: lad });
  p.tejado({ tam: [D + 1.2, 2.2, W + 1.2], en: [0, H, 0], gira: [0, 90, 0], color: '#44495e' });
  p.caja({ tam: [W + 0.5, 0.25, 0.5], en: [0, H - 0.25, D / 2 + 0.1], color: '#d9cdb0' });  // cornisa
  // portón doble
  p.caja({ tam: [4.2, 4.0, 0.14], en: [0, 0, D / 2 + 0.07], color: '#4e3320' });
  p.caja({ tam: [0.1, 4.0, 0.18], en: [0, 0, D / 2 + 0.08], color: '#1d1410', tinta: false });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.12, 3.7, 0.2], centro: true, en: [s * 1.0, 2.0, D / 2 + 0.1], gira: [0, 0, s * 25], color: '#2a1c12', tinta: false });
    p.caja({ tam: [0.12, 3.7, 0.2], centro: true, en: [s * 1.0, 2.0, D / 2 + 0.1], gira: [0, 0, -s * 25], color: '#2a1c12', tinta: false });
  }
  p.caja({ tam: [4.9, 0.4, 0.3], en: [0, 4.0, D / 2 + 0.1], color: '#d9cdb0' });
  // ventanas
  for (const x of [-7, -4, 4, 7]) {
    p.caja({ tam: [1.3, 1.8, 0.1], en: [x, 1.6, D / 2 + 0.05], color: '#f2ead4' });
    p.caja({ tam: [1.0, 1.5, 0.12], en: [x, 1.75, D / 2 + 0.06], color: '#2b4a78', tinta: false });
    p.caja({ tam: [0.06, 1.5, 0.14], en: [x, 1.75, D / 2 + 0.07], color: '#f2ead4', tinta: false });
  }
  for (const s of [-1, 1]) for (const z of [-2.5, 0.5, 2.8]) {
    p.caja({ tam: [0.1, 1.8, 1.3], en: [s * (W / 2 + 0.05), 1.6, z], color: '#f2ead4' });
    p.caja({ tam: [0.12, 1.5, 1.0], en: [s * (W / 2 + 0.06), 1.75, z], color: '#2b4a78', tinta: false });
  }
  // letrero
  p.cartel({ texto: o.texto, tam: [10.5, 1.15], fondo: '#1f3a6e', colorTexto: '#f6e8c0', borde: '#f2c230', en: [0, H - 0.95, D / 2 + 0.3] });
  for (const x of [-4.6, 4.6]) p.caja({ tam: [0.14, 0.5, 0.2], en: [x, H - 1.5, D / 2 + 0.2], color: '#2a1c12', tinta: false });
  // chimeneas
  for (const x of [-5, 5.5]) {
    p.caja({ tam: [1.1, 2.6, 1.1], en: [x, H + 0.7, -1.2], textura: lad });
    p.caja({ tam: [1.3, 0.2, 1.3], en: [x, H + 3.3, -1.2], color: '#3a2a22' });
  }
  return p.fin();
});
