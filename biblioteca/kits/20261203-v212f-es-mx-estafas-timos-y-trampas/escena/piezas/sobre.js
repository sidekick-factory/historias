// Sobre de email «de dibujos» (lo comparten cuarto, ciudad, filtro y salon). De pie, mira a +Z; `en` = centro de su borde de abajo.
// 0,6 × 0,4 m por defecto (escálalo). Opciones: color del papel, ribete de correo aéreo, sello (corona dorada sobre lacre).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sobre', { mundo: 'comun', desc: 'Sobre de carta (email) de 0,6 × 0,4 m, de pie mirando a +Z, con solapa, ribete y lacre con corona.',
  op: { ancho: 0.6, alto: 0.4, color: '#fbf7ec', ribete: '#e23b3b', ribete2: '#2456c8', lacre: '#c0392b', oro: '#f2c230' } }, (o) => {
  const p = new Pieza('sobre');
  const a = o.ancho, h = o.alto, g = 0.02;
  p.caja({ tam: [a, h, g], en: [0, 0, 0], color: o.color });
  // ribete de correo aéreo: franjas alternas arriba y abajo
  const n = 7, paso = a / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? o.ribete2 : o.ribete;
    p.caja({ tam: [paso * 0.8, h * 0.07, 0.004], en: [-a / 2 + paso * (i + 0.5), 0.004, g / 2 + 0.002], color: c, tinta: false, funde: true });
    p.caja({ tam: [paso * 0.8, h * 0.07, 0.004], en: [-a / 2 + paso * (i + 0.5), h - h * 0.07 - 0.004, g / 2 + 0.002], color: c, tinta: false, funde: true });
  }
  // solapa en V
  p.extrusion({ forma: [[-a / 2, h], [a / 2, h], [0, h * 0.42]], fondo: 0.006, en: [0, 0, g / 2 + 0.004], color: '#efe6cf' });
  // lacre con corona
  p.cilindro({ radio: h * 0.13, alto: 0.012, gira: [90, 0, 0], centro: true, en: [0, h * 0.44, g / 2 + 0.014], color: o.lacre, lados: 16 });
  p.extrusion({ forma: [[-0.04, -0.02], [0.04, -0.02], [0.05, 0.03], [0.025, 0.005], [0, 0.04], [-0.025, 0.005], [-0.05, 0.03]], fondo: 0.006,
    en: [0, h * 0.44, g / 2 + 0.022], escala: h / 0.4, color: o.oro, emite: o.oro, fuerza: 0.6, tinta: false });
  return p.fin();
});
