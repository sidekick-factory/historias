import { Pieza, registrar } from '../motor/src/motor.js';

// Monedas que cruzan el aire en arco desde la gente hasta el cofre, en bucle (función pura del tiempo).
const ORO = '#f6c32c';
const ORIGENES = [[-0.4, -3.6], [0.4, -5.2], [1.2, -5.0], [3.4, -5.4], [4.2, -3.0], [4.8, -4.6], [5.4, -2.2], [-1.0, -2.0], [0.2, -2.8], [3.9, -1.4], [-0.1, -4.4], [4.7, -5.8]];
registrar('plaza_lluvia', { mundo: 'comun', desc: 'Lluvia de monedas en arco hacia un punto (el cofre), en bucle.', op: { destino: [2.6, 1.0, -3.4], n: 18, periodo: 1.5 } }, (o) => {
  const p = new Pieza('plaza_lluvia');
  const N = o.n, T = o.periodo, D = o.destino;
  const S = [];
  for (let i = 0; i < N; i++) {
    const g = p.parte('m' + i, { en: [0, -50, 0] });
    g.cilindro({ radio: 0.11, alto: 0.03, lados: 10, centro: true, gira: [90, 0, 0], color: i % 3 ? ORO : '#ffe27a', emite: ORO, fuerza: 0.7, sombra: false });
    const or = ORIGENES[i % ORIGENES.length];
    S.push({ x0: or[0] + ((i * 37) % 10) * 0.03, z0: or[1] + ((i * 17) % 7) * 0.04, fase: (i * 0.6180339) % 1, pico: 1.3 + ((i * 29) % 10) * 0.12 });
  }
  p.anima((t, g) => {
    for (let i = 0; i < N; i++) {
      const s = S[i], k = ((t / T + s.fase) % 1 + 1) % 1;
      const x = s.x0 + (D[0] - s.x0) * k, z = s.z0 + (D[2] - s.z0) * k;
      const y = 1.9 + (D[1] - 1.9) * k + Math.sin(k * Math.PI) * s.pico;
      const m = g.userData.partes['m' + i];
      m.position.set(x, y, z);
      m.rotation.set(k * 9 + i, k * 11, 0);
      m.visible = k < 0.97;
    }
  });
  return p.fin();
});
