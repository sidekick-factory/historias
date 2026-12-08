// Escuela primaria de dos pisos (plató «patio»): fachada amarilla con zócalo rojo óxido, pasillo volado con barandal en el
// piso de arriba, torre central con frontón, reloj y rótulo, y tinacos en la azotea. La fachada mira a +Z; su cara está en
// z = 0 (el pasillo sobresale 1,5 m hacia +Z).
//   ['patio_escuela', { en: [0, 0, -11], id: 'escuela' }]
import { Pieza, registrar, hacer, tex } from '../motor/src/motor.js';

registrar('patio_escuela', {
  mundo: 'comun',
  desc: 'Escuela primaria amarilla de 2 pisos con pasillo y barandal, torre con reloj y rótulo, tinacos (24 m de ancho).',
  op: { ancho: 24, color: '#f7d867', zocalo: '#c2462f', marco: '#fbf6ea', barandal: '#2f9a5c', puerta: '#2f9a5c', texto: 'ESCUELA PRIMARIA', hora: 12.08 },
}, (o) => {
  const p = new Pieza('patio_escuela', { tinta: 'edificio' });
  const W = o.ancho, P = 3.3, H = P * 2 + 0.6, D = 7, V = 1.5;
  const pared = tex.enlucido({ color: o.color, semilla: 3 });
  // cuerpo
  p.caja({ tam: [W, H, D], en: [0, 0, -D / 2], textura: pared });
  p.caja({ tam: [W + 0.06, 1.0, 0.05], en: [0, 0, 0.0], color: o.zocalo, funde: true });
  p.caja({ tam: [W + 0.3, 0.25, D + 0.3], en: [0, H, -D / 2], color: o.marco });                       // pretil
  // pasillo volado del primer piso: losa, columnas y barandal
  for (const s of [-1, 1]) p.caja({ tam: [W / 2 - 2.2, 0.24, V], en: [s * (W / 4 + 1.1), P - 0.12, V / 2], color: o.marco });
  const nCol = 7;
  for (let i = 0; i < nCol; i++) {
    const x = -W / 2 + 0.3 + i * ((W - 0.6) / (nCol - 1));
    if (Math.abs(x) < 2.6) continue;                                                                     // la torre
    p.caja({ tam: [0.3, P - 0.12, 0.3], en: [x, 0, V - 0.2], color: o.marco });
  }
  const yb = P + 0.12, hb = 0.95;
  for (const s of [-1, 1]) {
    const x0 = s * 2.4, x1 = s * (W / 2 - 0.05);
    p.tubo({ puntos: [[x0, yb + hb, V - 0.06], [x1, yb + hb, V - 0.06]], curva: false, radio: 0.045, color: o.barandal });
    p.tubo({ puntos: [[x0, yb + 0.45, V - 0.06], [x1, yb + 0.45, V - 0.06]], curva: false, radio: 0.025, color: o.barandal, funde: true });
    const n = Math.round(Math.abs(x1 - x0) / 0.5);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * (i / n);
      p.caja({ tam: [0.04, hb, 0.04], en: [x, yb, V - 0.06], color: o.barandal, funde: true });
    }
  }
  // ventanas y puertas de los salones
  const ventana = (x, y, w, h) => {
    p.caja({ tam: [w + 0.16, h + 0.16, 0.06], en: [x, y - 0.08, 0.02], color: o.marco });
    p.caja({ tam: [w, h, 0.02], en: [x, y, 0.06], color: '#8cc8f2', funde: true });
    p.caja({ tam: [0.05, h, 0.03], en: [x, y, 0.07], color: o.marco, funde: true });
    p.caja({ tam: [w, 0.05, 0.03], en: [x, y + h * 0.55, 0.07], color: o.marco, funde: true });
  };
  for (const s of [-1, 1]) {
    for (const k of [0, 1, 2]) {
      const x = s * (3.9 + k * 2.9);
      if (k === 1) {                                                                                     // puerta del salón
        p.caja({ tam: [1.15, 2.25, 0.06], en: [x, 0, 0.02], color: o.marco });
        p.caja({ tam: [0.95, 2.1, 0.03], en: [x, 0, 0.06], color: o.puerta, funde: true });
        p.caja({ tam: [0.5, 0.4, 0.02], en: [x, 1.4, 0.08], color: '#8cc8f2', funde: true });
      } else ventana(x, 1.15, 1.9, 1.2);
      ventana(x, P + 1.05, 1.9, 1.3);
    }
  }
  // torre central con frontón, rótulo y reloj
  const TW = 4.6, TH = 9.6;
  p.caja({ tam: [TW, TH, 1.6], en: [0, 0, 0.6], textura: tex.enlucido({ color: '#f3c94c', semilla: 7 }) });
  p.caja({ tam: [TW + 0.06, 1.0, 0.04], en: [0, 0, 1.4], color: o.zocalo, funde: true });
  p.caja({ tam: [TW + 0.3, 0.25, 1.9], en: [0, TH, 0.6], color: o.marco });
  p.tejado({ tam: [TW + 0.4, 1.5, 1.9], en: [0, TH + 0.25, 0.6], color: o.zocalo });
  // portón de entrada
  p.caja({ tam: [2.3, 2.9, 0.08], en: [0, 0, 1.42], color: o.marco });
  p.caja({ tam: [1.0, 2.7, 0.04], en: [-0.52, 0, 1.48], color: '#8a4b2a', funde: true });
  p.caja({ tam: [1.0, 2.7, 0.04], en: [0.52, 0, 1.48], color: '#8a4b2a', funde: true });
  p.caja({ tam: [3.0, 0.16, 0.9], en: [0, 0, 1.85], color: '#d6d0c4' });                                // escalón
  ventana(0, P + 1.05, 1.6, 1.3);
  p.cartel({ texto: o.texto, tam: [4.1, 0.62], en: [0, 6.55, 1.42], fondo: '#1f7a4a', colorTexto: '#fff6dc', borde: '#fff6dc' });
  p.cilindro({ radio: 0.95, alto: 0.08, gira: [90, 0, 0], centro: true, en: [0, 8.2, 1.42], color: o.marco });
  p.pon(hacer('reloj_pared', { radio: 0.8, hora: o.hora, anda: false, color: '#fff9ea', marco: '#2a2238' }), { en: [0, 8.2, 1.47] });
  // tinacos en la azotea
  for (const x of [-7.5, 6.2]) {
    p.caja({ tam: [1.6, 0.4, 1.6], en: [x, H + 0.25, -2.5], color: '#9a98a6' });
    p.cilindro({ radio: 0.65, alto: 1.3, en: [x, H + 0.65, -2.5], color: '#2b2b38', lados: 18 });
    p.cilindro({ radio: 0.4, radio2: 0.12, alto: 0.2, en: [x, H + 1.95, -2.5], color: '#2b2b38', lados: 18, funde: true });
  }
  return p.fin();
});
