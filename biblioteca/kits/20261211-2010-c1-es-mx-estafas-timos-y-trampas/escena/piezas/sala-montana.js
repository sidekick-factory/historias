// Montaña de dinero (fajos, lingotes y monedas del kit) de ~2 m con la cima plana: se puede poner a dos personajes de pie.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';

registrar('sala_montana', {
  mundo: 'dinero',
  desc: 'Montaña de fajos, lingotes y monedas (radio 1,5 m en la base, 1,9 m de alto, cima plana de 0,85 m de radio en y = `alto`: ahí se plantan los personajes). Base en y = 0; el centro de la cima es la marca.',
  op: { alto: 1.9, radio: 1.5, cima: 0.85, semilla: 1 },
}, (o) => {
  const p = new Pieza('sala_montana');
  const r = util.azar(o.semilla);
  const H = o.alto, R = o.radio, C = o.cima;
  const rad = (y) => R - (R - C) * (y / H);
  // el núcleo (se ve por las rendijas) y la cima plana, de oro
  p.cilindro({ radio: R - 0.1, radio2: C - 0.05, alto: H - 0.05, lados: 14, color: '#9a6d14' });
  p.cilindro({ radio: C, alto: 0.05, en: [0, H - 0.05, 0], lados: 20, color: '#f2c230', emite: '#f2c230', fuerza: 0.25 });
  // anillos de dinero que cubren la ladera
  const tipos = ['fajos', 'lingotes', 'fajos', 'monedas', 'lingotes', 'fajos'];
  const alturas = [0.05, 0.42, 0.78, 1.12, 1.45, 1.72];
  alturas.forEach((y, k) => {
    const rr = rad(y) + 0.02, n = Math.round((2 * Math.PI * rr) / 0.5);
    for (let i = 0; i < n; i++) {
      const a = ((i + (k % 2) * 0.5 + r.entre(-0.12, 0.12)) / n) * 360, ar = (a * Math.PI) / 180;
      const t = tipos[(i + k) % tipos.length];
      const tilt = 22 + r.entre(-6, 6);
      let g;
      if (t === 'fajos') g = hacer('fajos', { n: 6, tam: 0.5, semilla: i + k * 7, color: (i + k) % 4 === 0 ? '#7fd36a' : '#63c254' });
      else if (t === 'lingotes') g = hacer('lingotes', { n: 6, tam: 0.5 });
      else g = hacer('monedas', { n: 36, tipo: 'monton', radio: 0.075, semilla: i + k });
      p.pon(g, { en: [Math.sin(ar) * rr, y, Math.cos(ar) * rr], gira: [tilt, a + r.entre(-10, 10), 0], escala: 1 });
    }
  });
  // la cima: pilas de monedas y lingotes en el borde (el centro queda libre para los pies)
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + 0.4, d = C - 0.17;
    const g = i % 3 === 0 ? hacer('lingotes', { n: 3, tam: 0.3 }) : hacer('monedas', { n: 14, tipo: 'pilas', radio: 0.06, semilla: i + 3 });
    p.pon(g, { en: [Math.sin(a) * d, H, Math.cos(a) * d], gira: r() * 360 });
  }
  // lo que se ha desbordado al pie
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.283 + 0.9, d = R + 0.3 + r() * 0.2;
    const g = i % 2 ? hacer('fajos', { n: 8, tam: 0.42, semilla: i }) : hacer('monedas', { n: 24, tipo: 'monton', radio: 0.07, semilla: i + 5 });
    p.pon(g, { en: [Math.sin(a) * d, 0, Math.cos(a) * d * 0.9], gira: r() * 360 });
  }
  return p.fin();
});
