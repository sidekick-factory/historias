// rio_remanso: el agua quieta de detrás de la roca. Una mancha lisa y más clara (1 cm sobre el agua del río), dos
// remolinos lentos, espuma que corre por los bordes (donde el agua rápida roza la quieta) y espuma en la cara de la roca
// que da a la corriente. Marco propio: origen = centro de la roca, +X aguas abajo; ponla con el `gira` del río.
import { Pieza, registrar } from '../motor/src/motor.js';

const mod = (a, b) => ((a % b) + b) % b;
const lim = (x) => Math.min(1, Math.max(0, x));

registrar('rio_remanso', {
  mundo: 'comun',
  desc: 'Remanso liso y claro detrás de una roca de río (3 × 2,4 m), con dos remolinos que giran, espuma que corre por sus bordes y espuma delante de la roca. Origen = centro de la roca; +X aguas abajo.',
  op: { agua: 0.024, desde: 0.6, largo: 3.0, ancho: 2.4, centro: 2.6, separa: 0.48, roca: 1.2, color: '#9fe0fa', borde: '#5ab6ea', vel: 1.4 },
}, (o) => {
  const p = new Pieza('rio_remanso', { tinta: 'suelo' });
  const y = o.agua, cx = o.desde + o.largo / 2;
  // la mancha: borde algo más oscuro y la lámina clara encima (1 cm y 1,4 cm sobre el agua)
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 28, en: [cx - 0.05, y + 0.006, 0], escala: [o.largo + 0.35, 1, o.ancho + 0.3], color: o.borde, sombra: false, tinta: false });
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 28, en: [cx, y + 0.010, 0], escala: [o.largo, 1, o.ancho], color: o.color, sombra: false, tinta: false });
  p.cilindro({ radio: 0.5, alto: 0.004, lados: 22, en: [o.desde + 0.35, y + 0.008, 0], escala: [1.2, 1, o.ancho * 0.8], color: o.color, sombra: false, tinta: false, funde: true });
  // brillos quietos (el agua lisa refleja el cielo)
  for (const [x, z, a, b] of [[cx - 0.7, 0.15, 0.5, 0.12], [cx + 0.55, -0.3, 0.38, 0.09], [cx + 0.2, 0.62, 0.3, 0.07]])
    p.cilindro({ radio: 0.5, alto: 0.003, lados: 14, en: [x, y + 0.0145, z], escala: [a, 1, b], color: '#f2fbff', sombra: false, tinta: false });
  // dos remolinos: arcos claros que giran despacio (el de +Z en sentido horario, el de −Z al revés)
  for (const s of [1, -1]) {
    const r = p.parte(s === 1 ? 'remolino_a' : 'remolino_b', { en: [o.centro, y + 0.016, s * o.separa] });
    for (const [rad, a0, a1] of [[0.22, 0, 230], [0.44, 160, 330], [0.62, 20, 120]]) {
      const pts = [];
      for (let k = 0; k <= 12; k++) { const a = ((a0 + (a1 - a0) * (k / 12)) * Math.PI) / 180; pts.push([Math.cos(a) * rad, 0, Math.sin(a) * rad * s]); }
      r.tubo({ puntos: pts, radio: 0.014, lados: 4, color: '#e9f8ff', tinta: false, sombra: false, escala: [1, 0.3, 1] });
    }
  }
  // espuma que corre por los dos bordes del remanso (la frontera entre el agua rápida y la quieta)
  const N = 12, largoE = 5.2;
  for (let i = 0; i < N; i++) {
    const e = p.parte('espuma' + i, { en: [0, y + 0.012, 0] });
    e.cilindro({ radio: 0.5, alto: 0.004, lados: 10, escala: [0.34 + (i % 3) * 0.08, 1, 0.07 + (i % 2) * 0.03], color: '#ffffff', sombra: false, tinta: false });
  }
  // espuma en la cara de la roca que da a la corriente (arco de bultos blancos aplastados)
  const proa = p.parte('proa', { en: [0, y, 0] });
  for (let i = 0; i < 9; i++) {
    const a = ((128 + i * 13) * Math.PI) / 180, R = o.roca + (i % 2) * 0.12;
    proa.esfera({ radio: 0.16 - (i % 3) * 0.03, lados: 8, en: [Math.cos(a) * R, 0.0, Math.sin(a) * R], escala: [1.4, 0.28, 1], color: i % 2 ? '#ffffff' : '#e2f5ff', sombra: false, tinta: false });
  }
  p.anima((t, g) => {
    const P = g.userData.partes;
    P.remolino_a.rotation.y = t * 0.55;
    P.remolino_b.rotation.y = -t * 0.55;
    for (let i = 0; i < N; i++) {
      const s = i % 2 ? 1 : -1, d = mod(t * o.vel + (i * largoE) / N * 2.3, largoE), x = 0.1 + d;
      const z = s * (o.roca * 0.85 + 0.09 * x + 0.05 * Math.sin(x * 2.1 + i));
      const k = Math.min(lim(d / 0.5), lim((largoE - d) / 0.7));
      const e = P['espuma' + i];
      e.position.x = x; e.position.z = z; e.rotation.y = -s * 0.08; e.scale.setScalar(Math.max(0.001, k)); e.visible = k > 0.01;
    }
    const q = 1 + 0.06 * Math.sin(t * 5.3);
    P.proa.scale.set(q, 1, q);
  });
  return p.fin();
});
