// taller_pajas — pajas, briznas de heno y ramitas que asoman por la cara delantera de un marco-heno a medio rellenar,
// y unos puñados de heno apretados entre los travesaños. Se pone en el mismo sitio y con la misma escala que el marco.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('taller_pajas', { mundo: 'comun', desc: 'Pajas, ramitas y puñados de heno que sobresalen de la cara delantera de un marco-heno (3 × 2,2 × 1 m). `alto`: hasta dónde llega el relleno.', op: { ancho: 3, alto: 1.2, fondo: 1, semilla: 1 } }, (o) => {
  const p = new Pieza('taller_pajas');
  const r = azar(o.semilla + 17), W = o.ancho, D = o.fondo, HENO = '#f0cb55', RAMA = '#8b6034';
  // puñados de heno apretados entre los travesaños
  for (let i = 0; i < 12; i++) p.esfera({ radio: r.entre(0.14, 0.2), achata: 0.7, en: [-W / 2 + 0.3 + i * ((W - 0.6) / 11) + r.entre(-0.05, 0.05), r.entre(0.18, o.alto), D / 2 - 0.12 + r.entre(0, 0.08)], lados: 7, color: tono(HENO, r.entre(0.88, 1.1)), tinta: false });
  // pajas que asoman hacia delante y arriba
  for (let i = 0; i < 90; i++) {
    const x = r.entre(-W / 2 + 0.2, W / 2 - 0.2), y = r.entre(0.12, o.alto + 0.1), L = r.entre(0.22, 0.5);
    p.cilindro({ radio: 0.011, radio2: 0.004, alto: L, lados: 4, centro: true, en: [x, y, D / 2 + r.entre(-0.02, 0.1)], gira: [r.entre(25, 75), 0, r.entre(-60, 60)], color: tono(HENO, r.entre(0.85, 1.12)), tinta: false });
  }
  // ramitas con su horquilla
  for (let i = 0; i < 12; i++) {
    const x = r.entre(-W / 2 + 0.3, W / 2 - 0.3), y = r.entre(0.2, o.alto), L = r.entre(0.4, 0.7), a = r.entre(-50, 50), b = r.entre(20, 55);
    p.cilindro({ radio: 0.022, radio2: 0.008, alto: L, lados: 5, centro: true, en: [x, y, D / 2 + 0.06], gira: [b, 0, a], color: tono(RAMA, r.entre(0.85, 1.2)) });
    p.cilindro({ radio: 0.012, radio2: 0.005, alto: L * 0.4, lados: 4, centro: true, en: [x + Math.sin(-a * 0.0175) * L * 0.4, y + L * 0.3, D / 2 + 0.06 + L * 0.25], gira: [b + 30, 0, a + 40], color: tono(RAMA, 1.1), tinta: false });
  }
  return p.fin();
});
