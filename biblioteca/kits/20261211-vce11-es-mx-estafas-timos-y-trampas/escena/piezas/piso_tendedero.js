// Cuerda tendida de pared a pared con facturas falsas colgadas de pinzas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_tendedero', {
  mundo: 'comun',
  desc: 'Cuerda tendida a lo largo de X (`largo` 6,4 m, a la altura del origen, con un poco de panza) de la que cuelgan hojas con pinzas de colores y un sello rojo. Las hojas miran a +Z.',
  op: { largo: 6.4, n: 9, caida: 0.14, semilla: 1 },
}, (o) => {
  const p = new Pieza('piso_tendedero');
  let s = o.semilla * 3571 + 11;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const L = o.largo;
  const yCuerda = (x) => -o.caida * (1 - Math.pow((2 * x) / L, 2));
  const pts = []; for (let i = 0; i <= 12; i++) { const x = -L / 2 + (L * i) / 12; pts.push([x, yCuerda(x), 0]); }
  p.tubo({ puntos: pts, radio: 0.008, color: '#2a2630', lados: 5, curva: true });
  const pinzas = ['#e5575a', '#f2c230', '#3d7fd9', '#39d353'];
  for (let i = 0; i < o.n; i++) {
    const x = -L / 2 + 0.5 + ((L - 1.0) * (i + (r() - 0.5) * 0.3)) / (o.n - 1);
    const y = yCuerda(x), h = 0.28 + r() * 0.08, w = 0.21 + r() * 0.04, tilt = (r() - 0.5) * 10;
    const g = p.parte('h' + i, { en: [x, y, 0.0], gira: [0, 0, tilt] });
    g.caja({ tam: [w, h, 0.008], en: [0, -h, 0.0], color: r() < 0.3 ? '#fff0c2' : '#ffffff' });
    g.caja({ tam: [w * 0.6, 0.012, 0.01], en: [0, -h * 0.35, 0.006], color: '#6b7390', funde: true, tinta: false });
    g.caja({ tam: [w * 0.5, 0.012, 0.01], en: [0, -h * 0.5, 0.006], color: '#6b7390', funde: true, tinta: false });
    g.cilindro({ radio: 0.022, alto: 0.006, lados: 10, en: [w * 0.22, -h * 0.82, 0.006], gira: [90, 0, 0], color: '#d62f2f', tinta: false });
    g.caja({ tam: [0.03, 0.07, 0.03], en: [-w * 0.3, -0.045, 0.0], color: pinzas[i % 4] });
    g.caja({ tam: [0.03, 0.07, 0.03], en: [w * 0.3, -0.045, 0.0], color: pinzas[(i + 2) % 4] });
  }
  return p.fin();
});
