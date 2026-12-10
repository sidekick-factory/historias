// Chorro de agua que sale de la válvula de t1 (plano 20). En el plató va oculto en reposo; para sacarlo:
//   alFotograma: (tl, { piezas }) => {
//     const c = piezas.chorro, k = Math.min(1, Math.max(0, (tl - T) / 0.35));   // T = cuándo revienta (segundos locales)
//     c.visible = k > 0; c.userData.partes.arco.scale.set(1, 1, Math.max(0.01, k)); c.userData.partes.charco.visible = k >= 1;
//   }
// El agua corre sola (anima). El origen es la boca de la válvula; el arco va hacia +Z y cae `caida` m hasta el suelo.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('granja_chorro', {
  mundo: 'comun',
  desc: 'Chorro grueso de agua azul en arco: sale de su origen hacia +Z, sube `alto` y cae al suelo (`caida` por debajo del origen) a `alcance` m, con gotas, espuma y charco con salpicadura al final. partes.arco (scale.z lo hace crecer) y partes.charco.',
  op: { alcance: 6.5, alto: 1.4, caida: 0.85, radio: 0.24, radio2: 0.5, color: '#3fa4f0' },
}, (o) => {
  const p = new Pieza('granja_chorro');
  const L = o.alcance, h = o.alto, c = o.caida, q = Math.sqrt((h + c) / h), zp = L / (1 + q), k = h / (zp * zp);
  const y = (z) => h - k * (z - zp) ** 2;
  const agua = tex.agua({ color: o.color, metros: 1.4 });
  const arco = p.parte('arco', { en: [0, 0, 0] });
  const N = 10;
  for (let i = 0; i < N; i++) {
    const z0 = (L * i) / N - (i ? 0.08 : 0), z1 = Math.min(L, (L * (i + 1)) / N + 0.08), rr = o.radio + (o.radio2 - o.radio) * ((i + 0.5) / N);
    const pts = [0, 1, 2, 3].map((j) => { const z = z0 + ((z1 - z0) * j) / 3; return [Math.sin(z * 2.1) * 0.05, y(z), z]; });
    arco.tubo({ puntos: pts, radio: rr, lados: 12, textura: agua, emite: '#7fd0ff', fuerza: 0.25, funde: i > 0, tapas: i === 0 || i === N - 1 });
    arco.tubo({ puntos: pts.map(([x, yy, z]) => [x - rr * 0.25, yy + rr * 0.72, z]), radio: rr * 0.22, lados: 6, color: '#e6f8ff', emite: '#cfefff', fuerza: 0.5, funde: true, tinta: false });
  }
  // gotas alrededor del arco
  for (let i = 0; i < 22; i++) {
    const z = 0.6 + ((i * 0.618) % 1) * (L - 0.6), a = i * 2.4, d = o.radio2 * (1.2 + ((i * 0.37) % 1) * 0.9);
    arco.esfera({ radio: 0.05 + ((i * 0.29) % 1) * 0.07, en: [Math.cos(a) * d, y(z) + Math.sin(a) * d, z], color: '#8fd4ff', lados: 8, tinta: i % 3 === 0 });
  }
  // charco y salpicadura donde cae
  const ch = p.parte('charco', { en: [0, -c, L] });
  ch.cilindro({ radio: 1.6, alto: 0.02, lados: 24, en: [0, 0.012, 0], color: '#4fb0f0', tinta: false, sombra: false });
  ch.cilindro({ radio: 1.15, alto: 0.025, lados: 24, en: [0, 0.015, 0.3], color: '#8fd4ff', funde: true, tinta: false, sombra: false });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ch.esfera({ radio: 0.16, achata: 2.2, en: [Math.cos(a) * 0.85, 0.32 + (i % 3) * 0.12, Math.sin(a) * 0.6], color: '#a6dcff', lados: 8 });
  }
  ch.esfera({ radio: 0.75, achata: 0.55, media: true, en: [0, 0, 0], color: '#bfe8ff', emite: '#cfefff', fuerza: 0.3, lados: 14 });
  p.anima((t) => { agua.offset.x = -t * 1.6; });
  return p.fin();
});
