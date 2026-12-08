// Cable del rastreo: una línea de luz verde (tramos suelto `seg0..seg{n-1}`) que recorre `puntos` con un pulso brillante
// (`partes.pulso`, anima solo). Para cortarla desde un plano: `piezas.cable_rastreo.userData.hasta(k, tLocal)` (k 0..1: deja
// encendido ese tanto de línea, apaga el resto, esconde el pulso y enciende `partes.chispa` en el corte). Sin llamarla, entera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('lab_cable_rastreo', { mundo: 'actual', desc: 'Línea de luz verde con pulso que alFotograma puede cortar (userData.hasta).', op: { puntos: [[0, 0.04, 0], [1, 0.04, 0]], n: 18, color: '#3dff7a', radio: 0.02 } }, (o) => {
  const p = new Pieza('lab_cable_rastreo');
  const pts = o.puntos, lg = [0]; for (let i = 1; i < pts.length; i++) lg.push(lg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const total = lg[lg.length - 1];
  const en = (k) => { const s = Math.min(1, Math.max(0, k)) * total; let i = 1; while (i < pts.length - 1 && lg[i] < s) i++; const m = (s - lg[i - 1]) / ((lg[i] - lg[i - 1]) || 1); return pts[i - 1].map((v, c) => v + (pts[i][c] - v) * m); };
  // base negra por debajo (el cable de verdad) y encima la línea de luz en tramos
  p.tubo({ puntos: pts, radio: o.radio * 1.15, curva: false, lados: 6, color: '#15151c' });
  const segs = [];
  for (let i = 0; i < o.n; i++) {
    const s = p.parte('seg' + i);
    s.tubo({ puntos: [en(i / o.n), en((i + 1) / o.n)], radio: o.radio, curva: false, lados: 6, emite: o.color, fuerza: 3.2, tinta: false, tapas: false, sombra: false });
    segs.push(s);
  }
  const pulso = p.parte('pulso'); pulso.esfera({ radio: o.radio * 2.6, lados: 10, emite: '#d8ffe4', fuerza: 4.5, tinta: false, sombra: false });
  const chispa = p.parte('chispa');
  for (let a = 0; a < 6; a++) chispa.cilindro({ radio: 0.03, radio2: 0, alto: 0.22, lados: 5, gira: [a * 60 + 20, a * 37, 20 + a * 31], emite: a % 2 ? '#ffe066' : '#ffffff', fuerza: 4.5, tinta: false, sombra: false });
  const g = p.fin();
  const P = g.userData.partes;
  P.chispa.visible = false;
  g.userData.hasta = (k, t = 0) => {
    const n = o.n, cuantos = Math.round(Math.min(1, Math.max(0, k)) * n);
    for (let i = 0; i < n; i++) P['seg' + i].visible = i < cuantos;
    const corta = k < 0.999;
    P.pulso.visible = false;
    P.chispa.visible = corta;
    if (corta) { const q = en(k); P.chispa.position.set(q[0], q[1], q[2]); P.chispa.rotation.set(0, t * 9, 0); P.chispa.scale.setScalar(0.7 + 0.5 * Math.abs(Math.sin(t * 31))); }
  };
  g.userData.punto = en;
  g.userData.anima.push((t, gg) => { const q = en(((t * 0.55) % 1)); gg.userData.partes.pulso.position.set(q[0], q[1], q[2]); });
  return g;
});
