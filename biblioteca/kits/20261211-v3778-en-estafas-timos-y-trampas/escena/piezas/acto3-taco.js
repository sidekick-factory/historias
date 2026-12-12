// Un taco de boletos de lotería (0,26 x 0,16 x 0,15 m) con su liga como parte aparte (`partes.liga`: escala 0 = sin liga, 1 = puesta). Base en y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const PAPEL = { amarillo: '#ffd23f', rosa: '#ff7fb0', azul: '#5aa8ff' };

registrar('acto3_taco', {
  mundo: 'comun',
  desc: 'Taco de boletos con liga puesta o quitada (partes.liga, pivote en el centro del taco). `tono`: amarillo | rosa | azul.',
  op: { tono: 'amarillo', liga: '#e0262e' },
}, (o) => {
  const p = new Pieza('acto3_taco');
  const col = PAPEL[o.tono] || o.tono, W = 0.26, H = 0.16, D = 0.15;
  p.caja({ tam: [W, H, D], en: [0, 0, 0], color: col, emite: col, fuerza: 0.5 });
  p.caja({ tam: [W * 0.98, 0.02, D * 0.98], en: [0, H - 0.02, 0], color: util.mezclaColor(col, '#ffffff', 0.55), emite: col, fuerza: 0.6, funde: true });
  for (const [k, an, dx] of [[0.35, 0.6, -0.04], [0.6, 0.34, -0.07]]) {
    p.caja({ tam: [W * an, H * 0.1, 0.004], en: [dx, H * k, D / 2 + 0.002], color: '#3a2a4a', tinta: false, sombra: false });
  }
  const l = p.parte('liga', { en: [0, H / 2, 0] });
  for (const sx of [-0.06, 0.06]) l.caja({ tam: [0.04, H + 0.03, D + 0.03], en: [sx, 0, 0], centro: true, color: o.liga, emite: o.liga, fuerza: 0.5, funde: true });
  l.caja({ tam: [W * 0.5, 0.03, D + 0.03], en: [0, H / 2 + 0.005, 0], centro: true, color: o.liga, emite: o.liga, fuerza: 0.5, funde: true });
  return p.fin();
});
