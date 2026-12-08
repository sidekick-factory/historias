import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Marquesina de parada de autobús: 4 postes, tejadillo, panel trasero de cristal con cartel de horarios y un
// cabecero oscuro donde va el reloj (el reloj se pone aparte, con su id: en la marca reloj_sitio, 1 cm por delante).
// Origen: centro del suelo bajo el tejadillo; la pared trasera queda en z = -fondo/2 y la cara mira a +Z.
registrar('parada_marquesina', {
  mundo: 'actual',
  desc: 'Marquesina de bus de 3,2 × 1,2 m: postes, tejadillo, cristal trasero, cartel de horarios y cabecero para un reloj (y = 1,85–2,95, cara en z = −fondo/2 + 0,08). Mira a +Z.',
  op: { ancho: 3.2, fondo: 1.2, alto: 2.95, color: '#1fa3a8', techo: '#e8453c', cabecero: '#2c2470', luz: true },
}, (o) => {
  const p = new Pieza('parada_marquesina', { tinta: 'edificio' });
  const w = o.ancho, d = o.fondo, h = o.alto, zb = -d / 2;
  // postes
  for (const sx of [-1, 1]) for (const z of [zb + 0.05, d / 2 - 0.05]) {
    p.caja({ tam: [0.09, h, 0.09], en: [sx * (w / 2 - 0.05), 0, z], color: o.color });
  }
  // zócalo trasero y cristal
  p.caja({ tam: [w - 0.1, 0.22, 0.08], en: [0, 0, zb + 0.05], color: o.color });
  p.cristal({ tam: [w - 0.2, 1.4], en: [0, 0.95, zb + 0.06], color: '#4fc3e8', opacidad: 0.5 });
  // cabecero oscuro (aquí va el reloj) y rótulo
  p.caja({ tam: [w, 1.1, 0.1], en: [0, h - 1.1, zb + 0.04], color: o.cabecero });
  p.cartel({ texto: 'BUS', tam: [0.7, 0.34], en: [-w / 2 + 0.55, h - 0.55, zb + 0.1], fondo: '#ffd23f', colorTexto: '#2c2470', borde: '#ffd23f' });
  p.cartel({ texto: '12', tam: [0.7, 0.34], en: [w / 2 - 0.55, h - 0.55, zb + 0.1], fondo: '#ffd23f', colorTexto: '#2c2470', borde: '#ffd23f' });
  // cartel de horarios dentro, a la derecha, en el cristal
  p.cartel({ texto: 'LÍNEA 12', tam: [0.7, 0.9], en: [w / 2 - 0.55, 0.95, zb + 0.12], fondo: '#f6f3ea', colorTexto: '#c0392b', borde: '#2c2470' });
  // tejadillo con canto
  p.caja({ tam: [w + 0.4, 0.12, d + 0.5], en: [0, h, 0.05], color: o.techo });
  p.caja({ tam: [w + 0.4, 0.16, 0.06], en: [0, h - 0.04, d / 2 + 0.3], color: '#ffd23f', funde: false });
  // luz de tubo bajo el tejadillo
  p.caja({ tam: [w - 0.8, 0.05, 0.12], en: [0, h - 0.07, 0.1], color: '#fff6d8', emite: '#fff0c0', fuerza: 1.6, sombra: false });
  if (o.luz) p.luz({ en: [0, h - 0.3, 0.2], color: '#ffe6b0', fuerza: 1.1, alcance: 5 });
  return p.fin();
});
