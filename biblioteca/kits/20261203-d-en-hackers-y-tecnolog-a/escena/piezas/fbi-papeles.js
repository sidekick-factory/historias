// Plató fbi · papeles de mesa: pila de hojas, carpetas de cartulina con sello «TOP SECRET», taza y cenicero opcionales.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fbi_papeles', {
  mundo: 'comun',
  desc: 'Plató fbi: papeles para poner SOBRE una mesa (y = tablero): pila de hojas, `carpetas` de cartulina (la de arriba con sello), `taza` y `cenicero` opcionales. ~0,6 × 0,4 m.',
  op: { hojas: 6, carpetas: 2, carpeta: '#e8cf7a', sello: 'TOP SECRET', taza: true, cenicero: false, colorTaza: '#f6f3ea', semilla: 1 },
}, (o) => {
  const p = new Pieza('fbi_papeles');
  const r = util.azar(o.semilla);
  let y = 0;
  for (let i = 0; i < o.hojas; i++) {
    p.caja({ tam: [0.24, 0.008, 0.31], en: [-0.12 + r.entre(-0.015, 0.015), y, r.entre(-0.015, 0.015)], gira: r.entre(-8, 8), color: i % 3 ? '#fbf8ef' : '#eef1f8', funde: i > 0 });
    y += 0.008;
  }
  let yc = 0;
  for (let i = 0; i < o.carpetas; i++) {
    const g = r.entre(-10, 10) + 6;
    p.caja({ tam: [0.25, 0.014, 0.33], en: [0.15, yc, 0.02], gira: g, color: i % 2 ? util.tono(o.carpeta, 0.9) : o.carpeta });
    yc += 0.014;
    if (i === o.carpetas - 1 && o.sello) p.cartel({ texto: o.sello, tam: [0.17, 0.055], en: [0.15, yc + 0.002, 0.02], gira: [-90, g, 0], fondo: '#fbf7ee', colorTexto: '#d62839', borde: '#d62839' });
  }
  if (o.taza) {
    p.cilindro({ radio: 0.045, radio2: 0.05, alto: 0.11, lados: 14, en: [0.36, 0, -0.08], color: o.colorTaza });
    p.cilindro({ radio: 0.04, alto: 0.005, lados: 14, en: [0.36, 0.105, -0.08], color: '#4a2b1c', funde: true, tinta: false });
    p.tubo({ puntos: [[0.405, 0.085, -0.08], [0.44, 0.06, -0.08], [0.405, 0.03, -0.08]], radio: 0.009, color: o.colorTaza });
  }
  if (o.cenicero) {
    p.cilindro({ radio: 0.07, radio2: 0.08, alto: 0.03, lados: 16, en: [-0.32, 0, 0.1], color: '#9fb3c8' });
    p.tubo({ puntos: [[-0.33, 0.035, 0.1], [-0.25, 0.04, 0.13]], radio: 0.007, color: '#fbf7ee', tapas: true });
  }
  return p.fin();
});
