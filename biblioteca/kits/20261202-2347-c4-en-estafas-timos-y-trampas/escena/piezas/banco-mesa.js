// banco · mesa de despacho de los sesenta: dos cajoneras con plafones, tapete de cuero y placa con nombre.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

registrar('banco-mesa', {
  mundo: 'dinero',
  desc: 'Mesa de despacho de madera oscura (2,2 × 0,95 m, tablero a 0,78) con dos cuerpos de cajones, faldón al frente (+Z, lo que ve la cámara), molduras doradas y tapete de cuero; quien la usa se pone detrás (−Z). `placa`: texto de la placa de mesa ("" sin placa).',
  op: { ancho: 2.2, fondo: 0.95, alto: 0.78, color: '#8c4a22', cuero: '#2f8a52', oro: '#e0a92e', placa: '' },
}, (o) => {
  const p = new Pieza('banco-mesa');
  const W = o.ancho, D = o.fondo, H = o.alto, mad = tex.madera({ color: o.color }), claro = util.tono(o.color, 1.18), osc = util.tono(o.color, 0.7);
  const pw = Math.min(0.55, W * 0.25);
  p.caja({ tam: [W - 0.06, 0.08, D - 0.08], en: [0, 0, 0], color: osc });                                    // zócalo
  for (const s of [-1, 1]) {
    const x = s * (W / 2 - pw / 2 - 0.03);
    p.caja({ tam: [pw, H - 0.14, D - 0.06], en: [x, 0.08, 0], textura: mad, funde: true });
    for (let k = 0; k < 2; k++) {
      const hh = (H - 0.3) / 2;
      p.caja({ tam: [pw - 0.1, hh - 0.06, 0.03], en: [x, 0.14 + k * hh, D / 2 - 0.02], color: claro });
      p.caja({ tam: [0.12, 0.025, 0.03], en: [x, 0.14 + k * hh + hh * 0.55, D / 2 + 0.01], color: o.oro, emite: o.oro, fuerza: 0.15 });
    }
  }
  p.caja({ tam: [W - pw * 2 - 0.06, H - 0.26, 0.04], en: [0, 0.14, D / 2 - 0.1], textura: mad });          // faldón
  p.caja({ tam: [W - pw * 2 - 0.3, H - 0.46, 0.02], en: [0, 0.24, D / 2 - 0.07], color: claro });
  p.caja({ tam: [W + 0.06, 0.07, D + 0.04], en: [0, H - 0.07, 0], textura: mad });                         // tablero
  p.caja({ tam: [W + 0.07, 0.018, 0.02], en: [0, H - 0.05, D / 2 + 0.02], color: o.oro, funde: true, tinta: false });
  p.caja({ tam: [W - 0.4, 0.006, D - 0.3], en: [0, H, -0.02], color: o.cuero, funde: true, tinta: false });   // tapete
  if (o.placa) {
    p.caja({ tam: [0.5, 0.1, 0.06], en: [0, H, D / 2 - 0.14], color: osc });
    p.cartel({ texto: o.placa, tam: [0.46, 0.085], en: [0, H + 0.05, D / 2 - 0.108], fondo: '#2a1a12', borde: o.oro, colorTexto: '#ffd77a' });
  }
  return p.fin();
});
