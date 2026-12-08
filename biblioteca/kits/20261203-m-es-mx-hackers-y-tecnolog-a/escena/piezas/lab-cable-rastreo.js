// Cable del rastreo: un cable oscuro del armario de cintas a la mesa del rastreo, con una línea verde luminosa encima.
// `userData.hasta(k, tLocal)`: deja encendido solo el tramo de 0 a k (0..1) de la línea; en k < 1 aparece una chispa en el corte.
// `partes.pulso` es un destello que recorre la línea solo (si nadie llama a `hasta`).
import { Pieza, registrar } from '../motor/src/motor.js';

/** Punto a fracción k (0..1) del recorrido de `pts`, por longitud. */
export function sobreCable(pts, k) {
  const lg = [0]; for (let i = 1; i < pts.length; i++) lg.push(lg[i - 1] + Math.hypot(...pts[i].map((v, c) => v - pts[i - 1][c])));
  const s = Math.max(0, Math.min(1, k)) * lg[lg.length - 1]; let i = 1; while (i < pts.length - 1 && lg[i] < s) i++;
  const m = (s - lg[i - 1]) / (lg[i] - lg[i - 1]);
  return pts[i - 1].map((v, c) => +(v + (pts[i][c] - v) * m).toFixed(3));
}

registrar('lab_cable_rastreo', {
  mundo: 'actual',
  desc: 'Cable del rastreo con línea verde que se apaga a partir de k: grupo.userData.hasta(k, t). `puntos` = camino [[x,y,z],...].',
  op: { puntos: [[0, 0.03, 0], [1, 0.03, 0]], tramos: 40, radio: 0.03, color: '#2f4a46', luz: '#49ffa1' },
}, (o) => {
  const p = new Pieza('lab_cable_rastreo');
  const P = o.puntos, N = o.tramos;
  p.tubo({ puntos: P, radio: o.radio * 0.8, color: o.color, curva: false, lados: 6, sombra: false });
  for (let i = 0; i < N; i++) {
    const a = sobreCable(P, i / N), b = sobreCable(P, (i + 1) / N);
    const t = p.parte('tramo' + i);
    t.tubo({ puntos: [a, b], radio: o.radio, color: '#aaffd2', emite: o.luz, fuerza: 2.4, curva: false, lados: 6, tapas: false, tinta: false, sombra: false });
  }
  const pulso = p.parte('pulso');
  pulso.esfera({ radio: 0.07, lados: 8, emite: '#ffffff', fuerza: 3.2, tinta: false, sombra: false });
  const chispa = p.parte('chispa');
  chispa.esfera({ radio: 0.09, lados: 8, emite: '#fff6a8', fuerza: 3.5, tinta: false, sombra: false });
  p.anima((t, g) => {
    const q = sobreCable(P, (t * 0.35) % 1);
    g.userData.partes.pulso.position.set(...q);
    g.userData.partes.chispa.visible = false;
  });
  const grupo = p.fin();
  grupo.userData.hasta = (k, tLocal = 0) => {
    const partes = grupo.userData.partes;
    for (let i = 0; i < N; i++) partes['tramo' + i].visible = (i + 1) / N <= k + 1e-6;
    const q = sobreCable(P, k);
    partes.pulso.position.set(...q);
    partes.pulso.visible = k > 0;
    const c = partes.chispa;
    c.visible = k < 0.999 && k > 0;
    c.position.set(...q);
    c.scale.setScalar(1 + 0.4 * Math.sin(tLocal * 40));
  };
  return grupo;
});
