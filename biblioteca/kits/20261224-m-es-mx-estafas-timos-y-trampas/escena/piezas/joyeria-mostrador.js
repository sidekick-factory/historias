// joyeria_mostrador: gran mostrador de caoba de joyería (2,8 × 1,0 × 0,82 m): tablero con tapete verde y filo de latón, frente con
// paneles y vitrina de cristal con joyas sobre terciopelo azul, placa de latón con texto. El público delante (+Z); el joyero detrás.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_mostrador', { mundo: 'comun', desc: 'Mostrador de caoba de joyería (2,8×1,0×0,82 m) con vitrina de joyas en el frente, tapete verde y placa de latón. El público delante (+Z).', op: { largo: 2.8, fondo: 0.82, color: '#8a2e18', texto: 'TIFFANY & CO.' } }, (o) => {
  const p = new Pieza('joyeria_mostrador');
  const L = o.largo, D = o.fondo, mad = tex.madera({ color: o.color, metros: 1.1 }), oscura = util.tono(o.color, 0.62);
  // cuerpo y zócalo
  p.caja({ tam: [L, 0.12, D - 0.04], en: [0, 0, 0], color: '#3a1408' });
  p.caja({ tam: [L, 0.38, D - 0.02], en: [0, 0.1, 0], textura: mad });
  // paneles del frente con filete dorado
  const nP = 4, aP = (L - 0.2) / nP;
  for (let i = 0; i < nP; i++) {
    const x = -L / 2 + 0.1 + aP * (i + 0.5);
    p.caja({ tam: [aP - 0.1, 0.26, 0.03], en: [x, 0.16, D / 2 - 0.01], color: oscura });
    p.caja({ tam: [aP - 0.2, 0.012, 0.012], en: [x, 0.37, D / 2 + 0.012], color: ORO, funde: true });
    p.caja({ tam: [aP - 0.2, 0.012, 0.012], en: [x, 0.17, D / 2 + 0.012], color: ORO, funde: true });
  }
  // vitrina: fondo de madera por detrás, cristal por delante y a los lados
  const y0 = 0.48, hV = 0.46;
  p.caja({ tam: [L - 0.04, hV, 0.03], en: [0, y0, -D / 2 + 0.03], textura: mad });
  p.caja({ tam: [L - 0.04, 0.03, D - 0.1], en: [0, y0, -0.02], color: '#17237a' });
  p.caja({ tam: [L - 0.2, 0.2, 0.34], en: [0, y0 + 0.03, 0.04], gira: [-12, 0, 0], color: '#0f1f86' });          // terciopelo en pendiente
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, hV, 0.05], en: [sx * (L / 2 - 0.05), y0, D / 2 - 0.05], textura: mad });
  for (let i = 1; i < 3; i++) p.caja({ tam: [0.035, hV, 0.035], en: [-L / 2 + (L * i) / 3, y0, D / 2 - 0.04], textura: mad });
  p.cristal({ tam: [L - 0.1, hV - 0.02], en: [0, y0 + hV / 2, D / 2 - 0.045], color: '#ffffff', opacidad: 0.08 });
  // joyas dentro
  const cols = ['#ff2d55', '#2f6bff', '#35e58f', '#ffffff', '#b45cff', '#ffd23f'];
  for (let i = 0; i < 12; i++) {
    const x = -L / 2 + 0.28 + (i * (L - 0.56)) / 11, z = 0.0 + (i % 3) * 0.07, c = cols[i % cols.length];
    const y = y0 + 0.07 + (i % 3) * 0.035 + 0.02;
    p.cilindro({ radio: 0.003, radio2: 0.04, alto: 0.03, lados: 6, en: [x, y, z + 0.04], plana: true, color: c, emite: c, fuerza: 1.5 });
    p.cilindro({ radio: 0.04, radio2: 0.022, alto: 0.014, lados: 6, en: [x, y + 0.03, z + 0.04], plana: true, color: util.mezclaColor(c, '#ffffff', 0.4), emite: c, fuerza: 1.8, funde: true });
  }
  for (let i = 0; i < 3; i++) { // cadenas de oro
    const x = -L / 2 + 0.55 + i * 0.85;
    p.tubo({ puntos: [[x - 0.2, y0 + 0.1, 0.1], [x - 0.1, y0 + 0.055, 0.17], [x, y0 + 0.045, 0.2], [x + 0.1, y0 + 0.055, 0.17], [x + 0.2, y0 + 0.1, 0.1]], radio: 0.009, color: ORO, emite: '#ffd26a', fuerza: 0.5 });
  }
  // tablero, filo de latón y tapete verde
  p.caja({ tam: [L + 0.12, 0.07, D + 0.08], en: [0, 0.93, 0], textura: mad, tinte: '#d9b8a8' });
  p.caja({ tam: [L + 0.14, 0.018, 0.02], en: [0, 0.96, D / 2 + 0.05], color: ORO, emite: '#f0c040', fuerza: 0.4, funde: true });
  p.caja({ tam: [L * 0.78, 0.008, D * 0.62], en: [0, 1.0, -0.02], color: '#0e7a4a' });
  p.caja({ tam: [L * 0.78 + 0.03, 0.006, D * 0.62 + 0.03], en: [0, 0.998, -0.02], color: ORO, funde: true });
  if (o.texto) p.cartel({ texto: o.texto, tam: [1.1, 0.16], en: [0, 0.285, D / 2 + 0.03], fondo: '#d9a830', colorTexto: '#2a1408', borde: '#7a5612' });
  return p.fin();
});
