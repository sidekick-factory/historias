// Orilla de arena de la que arranca el espigón (lado de tierra, +Z) y rocas sueltas del borde.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

// `en` = el borde de la arena sobre el agua; la arena se extiende hacia +Z (`fondo` m); corona a y = 0,45.
registrar('espigon_orilla', { mundo: 'medieval', desc: 'Orilla de arena de 0,45 m sobre el agua: losa de `ancho` × `fondo` m hacia +Z, con el borde mordido por piedras y dunas pequeñas.', op: { ancho: 90, fondo: 16, color: '#ecc880', semilla: 4 } }, (o) => {
  const p = new Pieza('espigon_orilla', { tinta: 'edificio' });
  const r = azar(o.semilla);
  p.caja({ tam: [o.ancho, 1.0, o.fondo], en: [0, -0.55, o.fondo / 2], textura: tex.tierra({ color: o.color, metros: 3 }) });
  // borde irregular: lomos de arena y piedras lavadas por el mar
  for (let x = -o.ancho / 2 + 1; x < o.ancho / 2; x += 1.5) {
    const k = r.entre(0.6, 1.3);
    p.esfera({ radio: 0.8 * k, lados: 7, plana: true, en: [x + r.entre(-0.3, 0.3), 0.05, r.entre(-0.3, 0.7)], escala: [1.5, 0.55, 1], gira: [0, r() * 90, 0], color: tono(r() < 0.55 ? '#b9b2a4' : '#dcbc82', r.entre(0.9, 1.1)) });
  }
  // dunas bajas más atrás
  for (let i = 0; i < 6; i++) {
    const x = -o.ancho / 2 + 6 + i * (o.ancho - 12) / 5 + r.entre(-3, 3);
    p.esfera({ radio: r.entre(2.2, 3.4), lados: 10, en: [x, 0.35, o.fondo * r.entre(0.55, 0.9)], escala: [1.6, 0.22, 1], color: tono(o.color, r.entre(0.92, 1.05)), tinta: false });
  }
  return p.fin();
});
