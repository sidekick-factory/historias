// corte_algas: mata de algas del fondo del mar (cintas que suben ondulando, con hojitas) que se mecen solas con la
// corriente (anima, función pura de t). Cada tallo es una parte con el pivote en su pie. Nace en y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar, tono, mezclaColor } = util;

registrar('corte_algas', {
  mundo: 'comun',
  desc: 'Mata de algas (1,6 m) que se mecen solas. `n` tallos, `alto`, `ancho` de la mata, `color`.',
  op: { n: 5, alto: 1.6, ancho: 0.8, color: '#3fae5a', color2: '#9bd84a', semilla: 1 },
}, (o) => {
  const p = new Pieza('corte_algas');
  const r = azar(o.semilla);
  const tallos = [];
  // matojo del pie
  p.esfera({ radio: o.ancho * 0.32, media: true, lados: 9, plana: true, en: [0, 0, 0], escala: [1.2, 0.5, 0.8], color: tono(o.color, 0.7) });
  for (let i = 0; i < o.n; i++) {
    const x = r.entre(-0.5, 0.5) * o.ancho, z = r.entre(-0.25, 0.25) * o.ancho;
    const h = o.alto * r.entre(0.6, 1.1), col = r() < 0.5 ? o.color : mezclaColor(o.color, o.color2, r.entre(0.3, 0.8));
    const t = p.parte(`tallo${i + 1}`, { en: [x, 0, z] });
    const amp = r.entre(0.08, 0.16), f = r() * 6.28, pts = [];
    for (let k = 0; k <= 6; k++) { const y = (h * k) / 6; pts.push([Math.sin(f + k * 1.2) * amp * (k / 6 + 0.2), y, 0]); }
    t.tubo({ puntos: pts, radio: 0.045 * (o.alto / 1.6) + 0.01, lados: 6, color: col });
    for (let k = 1; k < 6; k++) {
      const [px, py] = pts[k], lado = k % 2 ? 1 : -1;
      t.esfera({ radio: 0.09 * (o.alto / 1.6) + 0.03, lados: 7, en: [px + lado * 0.09, py, 0], escala: [1.6, 0.5, 0.35], gira: [0, 0, lado * 32], color: tono(col, 1.08), sombra: false });
    }
    tallos.push({ nombre: `tallo${i + 1}`, f: r() * 6.28, k: r.entre(0.8, 1.25) });
  }
  p.anima((t, g) => {
    for (const tl of tallos) {
      const pt = g.userData.partes[tl.nombre];
      if (!pt) continue;
      pt.rotation.z = 0.13 * Math.sin(t * 1.3 * tl.k + tl.f);
      pt.rotation.x = 0.05 * Math.sin(t * 0.9 * tl.k + tl.f * 2);
    }
  });
  return p.fin();
});
