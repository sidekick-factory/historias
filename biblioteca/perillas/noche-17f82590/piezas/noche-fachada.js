// Pieza del plató «noche»: fachada trasera de un estudio de TV (ladrillo), con portón de carga, puerta de servicio con rótulo
// «ON AIR», tres ventanas altas encendidas y tuberías. Origen: centro de la base, cara delantera en z = 0, mira a +Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('noche_fachada', {
  mundo: 'comun',
  desc: 'Fachada de ladrillo de un estudio de TV de noche (16 × 6,2 m): portón de carga, puerta con ON AIR, ventanas encendidas, tuberías.',
  op: { ancho: 16, alto: 6.2, color: '#b04a3a', luz: true },
}, (o) => {
  const p = new Pieza('fachada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, H, 0.6], en: [0, 0, -0.6], textura: tex.ladrillo({ color: o.color }) });
  p.caja({ tam: [W + 0.3, 0.3, 0.8], en: [0, H, -0.7], color: '#4a4f66' });                       // cornisa
  p.caja({ tam: [W, 0.35, 0.1], en: [0, 0, 0.0], color: '#3a3f55' });                             // zócalo
  // portón de carga enrollable (izquierda)
  const px = -4.4;
  p.caja({ tam: [3.9, 3.3, 0.12], en: [px, 0.0, 0.0], color: '#2b2f40' });
  p.caja({ tam: [3.5, 3.0, 0.08], en: [px, 0.0, 0.1], color: '#8d9ab3' });
  for (let k = 0; k < 11; k++) p.caja({ tam: [3.5, 0.045, 0.1], en: [px, 0.2 + k * 0.27, 0.12], color: '#55607a', tinta: false });
  p.caja({ tam: [0.5, 0.12, 0.1], en: [px, 0.15, 0.16], color: '#ffd23f' });
  // rampa de carga
  p.caja({ tam: [4.6, 0.18, 1.0], en: [px, 0, 0.5], color: '#6a7088' });
  // puerta de servicio (derecha del portón) con ON AIR
  const dx = 0.4;
  p.caja({ tam: [1.4, 2.5, 0.1], en: [dx, 0, 0.0], color: '#25283a' });
  p.caja({ tam: [1.2, 2.3, 0.1], en: [dx, 0, 0.06], color: '#2e8f76' });
  p.caja({ tam: [0.14, 0.14, 0.12], centro: true, en: [dx + 0.45, 1.05, 0.14], color: '#f6c32c' });
  p.caja({ tam: [0.35, 0.5, 0.04], centro: true, en: [dx, 1.5, 0.13], emite: '#bfe9ff', fuerza: 0.9, tinta: false });   // ventanuco
  p.cartel({ texto: 'ON AIR', tam: [1.5, 0.5], en: [dx, 2.95, 0.12], fondo: '#d62020', colorTexto: '#fff3f0', borde: '#ffcf2e' });
  p.caja({ tam: [1.62, 0.6, 0.06], centro: true, en: [dx, 2.95, 0.07], color: '#1b1d28' });
  // lámpara sobre la puerta
  p.caja({ tam: [0.42, 0.12, 0.3], en: [dx + 1.35, 2.8, 0.1], color: '#2b2f40' });
  p.caja({ tam: [0.34, 0.06, 0.24], en: [dx + 1.35, 2.74, 0.14], emite: '#ffe2a0', fuerza: 3.4, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [dx + 1.35, 2.3, 1.2], color: '#ffd9a0', fuerza: 2.1, alcance: 9 });
  // ventanas altas encendidas
  for (const x of [-5.8, -2.0, 3.6, 6.2]) {
    p.caja({ tam: [1.6, 1.15, 0.12], en: [x, 3.9, 0.0], color: '#dcd6c4' });
    p.caja({ tam: [1.4, 0.95, 0.06], en: [x, 4.0, 0.1], emite: x < 0 ? '#ffd27a' : '#9fd8ff', fuerza: 1.5, tinta: false, sombra: false });
    p.caja({ tam: [0.05, 0.95, 0.07], en: [x, 4.0, 0.14], color: '#dcd6c4', tinta: false });
    p.caja({ tam: [1.4, 0.05, 0.07], en: [x, 4.45, 0.14], color: '#dcd6c4', tinta: false });
  }
  // tuberías verticales y conducto
  for (const x of [-7.4, 7.3]) p.cilindro({ radio: 0.09, alto: H - 0.2, en: [x, 0, 0.14], lados: 8, color: '#8d96ab' });
  p.cilindro({ radio: 0.13, alto: W - 0.6, en: [0, 5.35, 0.2], gira: [0, 0, 90], lados: 8, color: '#9aa3b8', centro: false });
  // letrero del estudio
  p.cartel({ texto: 'STUDIO B', tam: [2.4, 0.55], en: [5.0, 2.6, 0.1], fondo: '#1c2a6d', colorTexto: '#ffd23f' });
  p.cartel({ texto: 'DELIVERIES', tam: [1.9, 0.38], en: [px, 3.55, 0.1], fondo: '#f2c230', colorTexto: '#1b1d28' });
  return p.fin();
});
export default 'noche_fachada';
