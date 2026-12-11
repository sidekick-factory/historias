// Dos postes de latón con cuerda de terciopelo entre ellos. Centrada en x=0, a lo largo de X, mira a +Z.
//   partes: soga (la cuerda con sus ganchos; pivota en el poste izquierdo: rotation.z > 0 levanta el extremo derecho).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('club_cuerda', {
  mundo: 'actual',
  desc: 'Cuerda de terciopelo entre dos postes (largo 1,3 m, alto 0,95). partes: soga (pivota en el poste izquierdo; rotation.z positiva la sube por la derecha).',
  op: { largo: 1.3, alto: 0.95, color: '#d4123a', latón: '#e3b33d', sin_soga: false },
}, (o) => {
  const p = new Pieza('club_cuerda');
  const L = o.largo, A = o.alto, lat = o['latón'];
  for (const s of [-1, 1]) {
    const x = s * L / 2;
    p.cilindro({ radio: 0.17, radio2: 0.14, alto: 0.045, en: [x, 0, 0], lados: 16, color: '#8a6a22' });
    p.cilindro({ radio: 0.03, alto: A - 0.07, en: [x, 0.04, 0], lados: 10, color: lat });
    p.cilindro({ radio: 0.05, alto: 0.05, en: [x, 0.3, 0], lados: 10, color: lat, funde: true });
    p.esfera({ radio: 0.07, en: [x, A, 0], lados: 12, color: lat });
  }
  if (!o.sin_soga) {
    const y0 = A - 0.12, ax = -L / 2;
    const soga = p.parte('soga', { en: [ax, y0, 0] });
    const pts = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([t * L, -Math.sin(t * Math.PI) * 0.2, 0]); }
    soga.tubo({ puntos: pts, radio: 0.036, lados: 8, color: o.color });
    soga.esfera({ radio: 0.05, en: [0.0, 0, 0], lados: 8, color: lat });
    soga.esfera({ radio: 0.05, en: [L, 0, 0], lados: 8, color: lat });
  }
  return p.fin();
});
