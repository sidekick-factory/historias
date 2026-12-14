// campamento_cerro — el cerro lejano nevado (Dorchester Heights, visto desde el campamento de Cambridge, 1775-76).
// Dos cumbres blancas (como las colinas reales de Dorchester) sobre una falda azulada, con un cinturón de pinos oscuros
// al pie para que destaque contra el bosque del horizonte: se lee a 70 m como «la loma de enfrente».
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('campamento_cerro', { mundo: 'naturaleza', desc: 'Cerro nevado de fondo de dos cumbres (radio 20 · alto 11): falda azulada, cimas blancas, pinos oscuros al pie y rocas. Apoyado en y = 0.', op: { radio: 20, alto: 11, nieve: '#ffffff', ladera: '#c9d8fb', pinos: true, semilla: 3 } }, (o) => {
  const p = new Pieza('campamento_cerro', { tinta: 'edificio' });
  const r = azar(o.semilla + 2), R = o.radio, H = o.alto;
  // falda
  p.esfera({ radio: R, media: true, escala: [1, H * 0.62 / R, 0.8], en: [0, -0.05, 0], lados: 22, color: o.ladera, sombra: false });
  // dos cumbres: la izquierda más alta y la derecha más baja y redonda
  p.esfera({ radio: R * 0.62, media: true, escala: [1, H * 0.98 / (R * 0.62), 0.74], en: [-R * 0.26, -0.05, 0.1], lados: 20, color: o.nieve, sombra: false, funde: true });
  p.esfera({ radio: R * 0.5, media: true, escala: [1, H * 0.74 / (R * 0.5), 0.7], en: [R * 0.46, -0.05, 0.3], lados: 18, color: o.nieve, sombra: false, funde: true });
  // cinturón de pinos oscuros al pie de la falda
  if (o.pinos) for (let i = 0; i < 12; i++) {
    const x = -R * 0.9 + i * (R * 1.8 / 11) + r.entre(-0.8, 0.8), d = Math.abs(x) / R;
    p.pon(hacer('campamento_pino', { alto: r.entre(5.5, 8), color: '#1f6b5c', semilla: i + 1 }), { en: [x, 0, R * 0.8 * Math.sqrt(Math.max(0, 1 - d * d)) + r.entre(1.2, 3.2)] });
  }
  for (let i = 0; i < 3; i++) p.pon(hacer('roca', { tam: r.entre(1.0, 1.7), color: '#9aa6cf', semilla: i + 2 }), { en: [r.entre(-R * 0.5, R * 0.6), H * 0.42, R * 0.25] });
  return p.fin();
});
