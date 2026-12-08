// Regadera de pared con su chorro de agua que cae y se mueve (gotas que bajan, salpicaduras que botan).
// Trasera en z = 0 (contra la pared), base en y = 0 (el suelo). El chorro cae desde la alcachofa hasta `hasta`.
// partes: agua (todo el chorro: ocúltalo con visible = false para cerrar el grifo), chorro0..N, salpica.
import { Pieza, registrar } from '../motor/src/motor.js';

const frac = (x) => x - Math.floor(x);

registrar('bano_regadera', {
  mundo: 'comun',
  desc: 'Regadera de pared: grifo, tubo, brazo y alcachofa (a `alto` m, saliente `saliente`), con chorro animado que cae hasta `hasta` (la altura del plato de ducha). Trasera en z = 0. partes.agua (todo el chorro).',
  op: { alto: 2.15, saliente: 0.55, hasta: 0.1, chorros: 14, velocidad: 3.4, color: '#bff0ff', metal: '#dfe7f0', agua: true },
}, (o) => {
  const p = new Pieza('bano_regadera');
  const M = o.metal, z0 = 0.045;
  // grifo mezclador
  p.cilindro({ radio: 0.1, alto: 0.02, lados: 20, en: [0, 1.12, 0.01], gira: [90, 0, 0], color: M });
  p.caja({ tam: [0.34, 0.07, 0.06], en: [0, 1.085, 0.04], color: M });
  for (const [s, c] of [[-1, '#e23b3b'], [1, '#3d7fd9']]) {
    p.cilindro({ radio: 0.045, alto: 0.06, lados: 12, en: [s * 0.2, 1.12, 0.07], gira: [90, 0, 0], color: M });
    p.cilindro({ radio: 0.03, alto: 0.015, lados: 12, en: [s * 0.2, 1.12, 0.105], gira: [90, 0, 0], color: c, funde: true });
  }
  // tubo vertical y brazo
  p.cilindro({ radio: 0.02, alto: o.alto - 1.12, lados: 10, en: [0, 1.12, z0], color: M });
  p.tubo({ puntos: [[0, o.alto, z0], [0, o.alto + 0.06, z0 + 0.12], [0, o.alto + 0.05, o.saliente - 0.1], [0, o.alto + 0.01, o.saliente]], radio: 0.02, lados: 8, color: M });
  p.cilindro({ radio: 0.035, alto: 0.04, lados: 10, en: [0, o.alto - 0.01, z0], color: M });
  // alcachofa
  const yh = o.alto - 0.07;
  p.cilindro({ radio: 0.15, radio2: 0.05, alto: 0.08, lados: 22, en: [0, yh, o.saliente], color: M });
  p.cilindro({ radio: 0.13, alto: 0.008, lados: 22, en: [0, yh - 0.004, o.saliente], color: '#8ea3b8', funde: true });

  if (o.agua) {
    const agua = p.parte('agua', { en: [0, 0, o.saliente] });
    const L = yh - o.hasta - 0.02, s = 0.17, nGotas = Math.max(1, Math.floor((L - 0.15) / s));
    // velo translúcido del chorro (se abre hacia abajo)
    agua.cilindro({ radio: 0.11, radio2: 0.24, alto: L, lados: 20, en: [0, o.hasta + 0.01, 0], abierto: true, cristal: 0.2, color: '#d8f6ff', emite: '#9fe6ff', fuerza: 0.35 });
    agua.cilindro({ radio: 0.07, radio2: 0.14, alto: L, lados: 16, en: [0, o.hasta + 0.01, 0], abierto: true, cristal: 0.22, color: '#e8fbff' });
    // charco sobre el plato
    agua.cilindro({ radio: 0.34, alto: 0.008, lados: 24, en: [0, o.hasta + 0.006, 0], cristal: 0.4, color: '#9fe2ff' });
    // gotas: cada chorro es una columna de gotas que baja y vuelve a empezar (función pura de t)
    const cols = [];
    for (let i = 0; i < o.chorros; i++) {
      const a = (i / o.chorros) * Math.PI * 2 + (i % 2) * 0.3, r0 = i % 3 === 0 ? 0.03 : 0.09;
      const abre = 0.035 + (i % 4) * 0.012;                  // cuánto se separa del centro por metro de caída
      const dx = Math.cos(a), dz = Math.sin(a);
      const ch = agua.parte('chorro' + i, { en: [dx * r0, yh, dz * r0] });
      for (let k = 0; k < nGotas; k++) {
        const y = -k * s - 0.04, sep = -y * abre;
        ch.cilindro({ radio: 0.011, radio2: 0.016, alto: 0.11, lados: 6, en: [dx * sep, y - 0.055, dz * sep], color: o.color, emite: '#8fe0ff', fuerza: 0.55, tinta: false, sombra: false, funde: k > 0 });
      }
      cols.push({ fase: frac(i * 0.618), s, L });
    }
    // salpicaduras al pie
    const sal = agua.parte('salpica', { en: [0, o.hasta + 0.01, 0] });
    for (let j = 0; j < 8; j++) {
      const a = (j / 8) * Math.PI * 2, r = 0.2 + (j % 2) * 0.08;
      sal.parte('gota' + j, { en: [Math.cos(a) * r, 0, Math.sin(a) * r] })
        .esfera({ radio: 0.022, lados: 8, achata: 1.4, en: [0, 0.03, 0], color: o.color, emite: '#8fe0ff', fuerza: 0.5, tinta: false, sombra: false });
    }
    p.anima((t, g) => {
      const P = g.userData.partes;
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i], d = frac(t * o.velocidad / c.s + c.fase) * c.s;
        const ch = P['chorro' + i];
        if (ch) { ch.position.y = yh - d; ch.visible = true; }
      }
      for (let j = 0; j < 8; j++) {
        const gt = P['gota' + j]; if (!gt) continue;
        const k = frac(t * 2.6 + j * 0.37);
        gt.position.y = 4 * k * (1 - k) * (0.1 + (j % 3) * 0.04);
        gt.scale.setScalar(0.6 + 0.6 * (1 - k));
      }
    });
  }
  return p.fin();
});
