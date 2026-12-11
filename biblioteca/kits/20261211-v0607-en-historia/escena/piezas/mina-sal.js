// mina_estalactitas y mina_cristales — formaciones de sal rosada: colgando del techo y brotando del suelo.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const ROSAS = ['#f0a58a', '#e88f6a', '#f6c0a4', '#d9795a', '#f2b27a'];

registrar('mina_estalactitas', { mundo: 'comun', desc: 'Estalactitas de sal que cuelgan de y = `techo`, repartidas en `zona` [x0,z0,x1,z1].', op: { n: 14, techo: 3.8, zona: [-3.6, -3.4, 3.6, 2], semilla: 1 } }, (o) => {
  const p = new Pieza('mina_estalactitas', { tinta: 'edificio' });
  const r = util.azar(o.semilla);
  for (let i = 0; i < o.n; i++) {
    const x = r.entre(o.zona[0], o.zona[2]), z = r.entre(o.zona[1], o.zona[3]), h = r.entre(0.35, 1.0), rad = r.entre(0.07, 0.17);
    p.cilindro({ radio: rad, radio2: 0.012, alto: h, lados: 6, en: [x, o.techo - h, z], color: ROSAS[i % ROSAS.length], plana: true, tinta: false });
  }
  return p.fin();
});

registrar('mina_cristales', { mundo: 'comun', desc: 'Racimo de cristales de sal rosa-naranja que brotan del suelo (hasta ~0,9 m); brillan un poco.', op: { n: 7, alto: 0.8, semilla: 1 } }, (o) => {
  const p = new Pieza('mina_cristales');
  const r = util.azar(o.semilla);
  p.esfera({ radio: o.alto * 0.45, lados: 7, plana: true, en: [0, 0.05, 0], escala: [1.2, 0.45, 0.9], color: '#c9805a' });
  for (let i = 0; i < o.n; i++) {
    const a = r() * 6.28, d = r.entre(0, o.alto * 0.4), h = o.alto * r.entre(0.45, 1.0), rad = r.entre(0.05, 0.1);
    p.cilindro({ radio: rad, radio2: 0.012, alto: h, lados: 5, en: [Math.cos(a) * d, 0.04, Math.sin(a) * d * 0.7], gira: [r.entre(-18, 18), r() * 360, r.entre(-18, 18)], color: ROSAS[i % ROSAS.length], emite: i % 3 === 0 ? '#ff9a6a' : undefined, fuerza: 0.5, plana: true });
  }
  return p.fin();
});
