import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('reja_hierro', { mundo: 'comun', desc: 'Reja de hierro con barrotes verticales (ancho x alto), espalda en z = 0.', op: { ancho: 2, alto: 2.4, color: '#2f3b3a' } }, (o) => {
  const p = new Pieza('reja_hierro');
  p.caja({ tam: [o.ancho, 0.12, 0.12], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [o.ancho, 0.12, 0.12], en: [0, o.alto - 0.12, 0], color: o.color });
  p.caja({ tam: [o.ancho, 0.1, 0.1], en: [0, o.alto / 2, 0], color: o.color });
  const n = Math.round(o.ancho / 0.2);
  for (let i = 0; i <= n; i++) p.caja({ tam: [0.06, o.alto, 0.06], en: [-o.ancho / 2 + (i * o.ancho) / n, 0, 0.02], color: o.color });
  return p.fin();
});

registrar('rata', { mundo: 'comun', desc: 'Rata dibujada de 0,35 m que corre a lo largo de X (hocico a +X) y vuelve.', op: { recorrido: 3, vel: 1.2, color: '#8a7a6a' } }, (o) => {
  const p = new Pieza('rata');
  const r = p.parte('rata', { en: [0, 0, 0] });
  r.esfera({ radio: 0.11, achata: 0.7, en: [0, 0.1, 0], color: o.color });
  r.esfera({ radio: 0.06, en: [0.14, 0.09, 0], color: o.color });
  r.cilindro({ radio: 0.03, radio2: 0, alto: 0.08, gira: [0, 0, -90], en: [0.2, 0.09, 0], color: '#f0a0a0' });
  r.esfera({ radio: 0.03, en: [0.14, 0.17, 0.04], color: '#f0a0a0' });
  r.tubo({ puntos: [[-0.1, 0.08, 0], [-0.25, 0.05, 0.03], [-0.38, 0.1, 0]], radio: 0.01, color: '#e8a0a0' });
  p.anima((t, g) => {
    const a = g.userData.partes.rata;
    const ph = (t * o.vel) % (o.recorrido * 2);
    const ida = ph < o.recorrido;
    a.position.x = ida ? ph : o.recorrido * 2 - ph;
    a.rotation.y = ida ? 0 : Math.PI;
    a.position.y = Math.abs(Math.sin(t * 18)) * 0.03;
  });
  return p.fin();
});
