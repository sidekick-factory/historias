// Estantería metálica de taller con latas de aceite, garrafas, cajas y una llanta.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('mecanico_estanteria', {
  mundo: 'comun',
  desc: 'Estantería metálica de taller (`ancho` × `alto`, 0,45 de fondo) con latas de aceite de colores, garrafas, cajas y botes. El frente mira a +Z; cambia con `semilla`.',
  op: { ancho: 1.5, alto: 2.1, fondo: 0.45, baldas: 4, color: '#ff7a1a', balda: '#8e98aa', semilla: 1 },
}, (o) => {
  const p = new Pieza('mecanico_estanteria');
  const r = util.azar(o.semilla), W = o.ancho, H = o.alto, D = o.fondo;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, H, 0.05], en: [sx * (W / 2 - 0.025), 0, sz * (D / 2 - 0.025)], color: o.color });
  const colores = ['#e23b3b', '#ffd23f', '#2fa866', '#3d7fd9', '#f2f2ea', '#ff8a1f', '#7b4fd0'];
  for (let b = 0; b < o.baldas; b++) {
    const y = 0.12 + b * ((H - 0.2) / (o.baldas - 1));
    p.caja({ tam: [W - 0.04, 0.035, D - 0.02], en: [0, y, 0], color: o.balda });
    p.caja({ tam: [W, 0.06, 0.02], en: [0, y - 0.015, D / 2 - 0.01], color: o.color, funde: true });
    if (b === o.baldas - 1) { // arriba: cajas de cartón
      let x = -W / 2 + 0.08;
      while (x < W / 2 - 0.35) {
        const w = r.entre(0.28, 0.42), h = r.entre(0.2, 0.3);
        p.caja({ tam: [w, h, D * 0.8], en: [x + w / 2, y + 0.018, 0], color: r.elige(['#c99a5b', '#b98a4f', '#d8b27a']) });
        p.caja({ tam: [w + 0.005, 0.04, D * 0.8 + 0.005], en: [x + w / 2, y + 0.018 + h * 0.5, 0], color: '#a87a43', funde: true });
        x += w + 0.04;
      }
      continue;
    }
    let x = -W / 2 + 0.1;
    while (x < W / 2 - 0.12) {
      const tipo = r();
      if (tipo < 0.55) { // lata de aceite (cilindro con etiqueta)
        const rr = r.entre(0.06, 0.09), h = r.entre(0.18, 0.3), c = r.elige(colores);
        p.cilindro({ radio: rr, alto: h, en: [x + rr, y + 0.018, D * 0.12], color: c, lados: 12 });
        p.cilindro({ radio: rr + 0.003, alto: h * 0.35, en: [x + rr, y + 0.018 + h * 0.3, D * 0.12], color: r.elige(['#f2f2ea', '#1d1f28', '#ffd23f']), lados: 12, funde: true });
        p.cilindro({ radio: rr * 0.3, alto: 0.03, en: [x + rr * 1.4, y + 0.018 + h, D * 0.12], color: '#1d1f28', lados: 8 });
        x += rr * 2 + 0.03;
      } else if (tipo < 0.8) { // garrafa
        const w = 0.18, h = r.entre(0.26, 0.34), c = r.elige(colores);
        p.caja({ tam: [w, h, 0.12], en: [x + w / 2, y + 0.018, D * 0.1], color: c });
        p.cilindro({ radio: 0.03, alto: 0.05, en: [x + w * 0.7, y + 0.018 + h, D * 0.1], color: '#1d1f28', lados: 8 });
        x += w + 0.03;
      } else { // caja de piezas
        const w = r.entre(0.22, 0.3), h = r.entre(0.12, 0.18);
        p.caja({ tam: [w, h, D * 0.7], en: [x + w / 2, y + 0.018, 0], color: r.elige(['#3d7fd9', '#e23b3b', '#c99a5b']) });
        p.caja({ tam: [w * 0.5, h * 0.4, 0.01], en: [x + w / 2, y + 0.018 + h * 0.3, D * 0.35 + 0.006], color: '#f2f2ea', funde: true });
        x += w + 0.03;
      }
    }
  }
  return p.fin();
});
