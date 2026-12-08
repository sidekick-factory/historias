// Plató «mapa»: las olas del mar abierto vistas desde el cielo. `n` crestas de espuma blanca (con su lomo azul claro detrás)
// que llegan desde −Z, se doblan alrededor de la isla (la abrazan por los dos lados) y se apagan al entrar en la zona de
// calma de detrás de la isla y al llegar a la costa. En coordenadas del mundo del plató: ponla en [0, 0, 0].
// Se mueven solas (`anima`, función pura de t). `velocidad` en m/s; `velocidad: 0` las deja quietas.
import { Pieza, registrar, util } from '../motor/src/motor.js';
import { ISLA, ORILLA, enIsla, anchoCalma } from './mapa-comun.js';

const { escalon } = util;
const M = 30;            // tramos por cresta
const X = 95;            // de −X a +X
const xs = []; for (let j = 0; j <= M; j++) { const u = -1 + (2 * j) / M; xs.push(X * Math.sign(u) * Math.pow(Math.abs(u), 1.55)); }

/** El frente de una ola que va por z = s (lejos de la isla): z(x). Se retrasa alrededor de la isla y la abraza. */
export function frente(s, x, i = 0) {
  const L = 0.9 * Math.max(0, s - (ISLA.z - ISLA.rz - 1.5));
  return s - L * Math.exp(-(x * x) / (2 * 13 * 13)) + 0.8 * Math.sin(x * 0.11 + i * 1.7);
}

registrar('mapa_olas', {
  mundo: 'naturaleza',
  desc: 'Crestas de olas que avanzan hacia +Z y rodean la isla del mapa cenital (anima). partes o<i>_<j>.',
  op: { n: 10, separacion: 19, velocidad: 5.5, desde: -150, espuma: '#ffffff', lomo: '#8fd0f4' },
}, (o) => {
  const p = new Pieza('mapa_olas', { tinta: 'suelo' });
  const nombres = [];
  for (let i = 0; i < o.n; i++) {
    const fila = [];
    for (let j = 0; j < M; j++) {
      const nom = `o${i}_${j}`;
      const s = p.parte(nom);
      s.caja({ tam: [1, 0.2, 1.15], en: [0, 0.22, 0], centro: true, color: o.espuma, emite: '#ffffff', fuerza: 0.12, tinta: false, sombra: false });
      s.caja({ tam: [1, 0.08, 2.6], en: [0, 0.12, -1.75], centro: true, color: o.lomo, tinta: false, sombra: false, funde: true });
      fila.push(nom);
    }
    nombres.push(fila);
  }
  const ciclo = o.n * o.separacion;
  p.anima((t, g) => {
    const partes = g.userData.partes;
    for (let i = 0; i < o.n; i++) {
      const s = o.desde + ((((t * o.velocidad + i * o.separacion) % ciclo) + ciclo) % ciclo);
      const nace = escalon(o.desde, o.desde + 18, s);
      let px = xs[0], pz = frente(s, xs[0], i);
      for (let j = 0; j < M; j++) {
        const qx = xs[j + 1], qz = frente(s, qx, i);
        const mx = (px + qx) / 2, mz = (pz + qz) / 2, dx = qx - px, dz = qz - pz, len = Math.hypot(dx, dz);
        let f = nace * escalon(ORILLA - 2, ORILLA - 7, mz);
        if (enIsla(mx, mz, 1.3)) f = 0;
        const c = anchoCalma(mz);
        if (c > 0) f *= escalon(c + 1, c + 5, Math.abs(mx));
        if (mz > ISLA.z && Math.abs(mx) < 4) f = 0;
        const parte = partes[nombres[i][j]];
        parte.visible = f > 0.03;
        if (parte.visible) {
          parte.position.set(mx, 0, mz);
          parte.rotation.set(0, Math.atan2(-dz, dx), 0);
          parte.scale.set(len * 1.08, 1, Math.max(0.05, f));
        }
        px = qx; pz = qz;
      }
    }
  });
  return p.fin();
});
