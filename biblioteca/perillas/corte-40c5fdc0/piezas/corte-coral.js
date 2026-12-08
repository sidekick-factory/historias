// corte_coral: vida del fondo del mar para rellenar. `tipo`: 'rama' (coral de ramas), 'cerebro' (coral redondo con
// surcos), 'abanico' (gorgonia plana de cara a +Z), 'estrella' (estrella de mar tumbada) o 'concha' (vieira tumbada).
// Nace en y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar, tono, mezclaColor } = util;

registrar('corte_coral', {
  mundo: 'comun',
  desc: "Coral y bichos del fondo: tipo 'rama' (0,9 m), 'cerebro' (0,6 m), 'abanico' (1,1 m, de cara a +Z), 'estrella' (0,4 m) o 'concha' (0,3 m). `tam` escala.",
  op: { tipo: 'rama', tam: 1, color: '#ff6f9c', semilla: 1 },
}, (o) => {
  const p = new Pieza('corte_coral');
  const r = azar(o.semilla), s = o.tam, c = o.color;
  if (o.tipo === 'rama') {
    const rama = (x0, y0, ang, largo, grosor, nivel) => {
      const a = (ang * Math.PI) / 180, x1 = x0 + Math.sin(a) * largo, y1 = y0 + Math.cos(a) * largo;
      p.tubo({ puntos: [[x0, y0, 0], [(x0 + x1) / 2 + r.entre(-0.03, 0.03) * s, (y0 + y1) / 2, r.entre(-0.04, 0.04) * s], [x1, y1, 0]], radio: grosor, lados: 6, color: tono(c, 1 - nivel * 0.06) });
      if (nivel < 2) for (const d of [-1, 1]) rama(x1, y1, ang + d * r.entre(22, 38), largo * 0.72, grosor * 0.78, nivel + 1);
      else p.esfera({ radio: grosor * 1.4, lados: 6, en: [x1, y1, 0], color: mezclaColor(c, '#fff0f5', 0.45), sombra: false });
    };
    rama(0, 0, r.entre(-8, 8), 0.38 * s, 0.065 * s, 0);
    rama(0.1 * s, 0, 30, 0.26 * s, 0.05 * s, 1);
  } else if (o.tipo === 'cerebro') {
    p.esfera({ radio: 0.32 * s, media: true, lados: 14, en: [0, 0, 0], escala: [1.15, 0.95, 1], color: c });
    for (let k = 0; k < 5; k++) p.tubo({ puntos: [[-0.3 * s, 0.05 * s + k * 0.055 * s, 0.12 * s], [0, (0.1 + k * 0.05) * s, 0.27 * s - k * 0.02 * s], [0.3 * s, 0.05 * s + k * 0.055 * s, 0.12 * s]].map(([x, y, z]) => [x * (1 - k * 0.15), y, z]), radio: 0.014 * s, lados: 4, color: tono(c, 0.72), tinta: false, sombra: false });
  } else if (o.tipo === 'abanico') {
    const pts = [[0, 0]];
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (0.12 + 0.76 * (k / 10)); pts.push([Math.cos(a) * 0.55 * s, 0.25 * s + Math.sin(a) * 0.8 * s]); }
    const huecos = [];
    for (let k = 0; k < 9; k++) { const a = Math.PI * (0.2 + 0.6 * r()), d = r.entre(0.3, 0.75); const cx = Math.cos(a) * 0.55 * s * d, cy = 0.25 * s + Math.sin(a) * 0.8 * s * d, rr = 0.05 * s; huecos.push([0, 1, 2, 3, 4, 5].map((j) => [cx + Math.cos(j * 1.047) * rr, cy + Math.sin(j * 1.047) * rr])); }
    p.extrusion({ forma: pts, agujeros: huecos, fondo: 0.03, color: c });
    p.cilindro({ radio: 0.04 * s, alto: 0.3 * s, lados: 6, color: tono(c, 0.7) });
  } else if (o.tipo === 'estrella') {
    const pts = [];
    for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, rr = (k % 2 ? 0.08 : 0.2) * s; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    p.extrusion({ forma: pts, fondo: 0.05 * s, en: [0, 0.025 * s + 0.01, 0], gira: [-90, 0, r() * 60], bisel: 0.012 * s, color: c });
    for (let k = 0; k < 5; k++) { const a = Math.PI / 2 + (k * 2 * Math.PI) / 5; p.esfera({ radio: 0.018 * s, lados: 5, en: [Math.cos(a) * 0.1 * s, 0.07 * s, -Math.sin(a) * 0.1 * s], color: mezclaColor(c, '#ffffff', 0.5), tinta: false, sombra: false }); }
  } else { // concha
    const pts = [[0, 0]];
    for (let k = 0; k <= 8; k++) { const a = Math.PI * (0.15 + 0.7 * (k / 8)); pts.push([Math.cos(a) * 0.17 * s, Math.sin(a) * 0.2 * s + 0.03 * s]); }
    p.extrusion({ forma: pts, fondo: 0.04 * s, en: [0, 0.03 * s, 0.04 * s], gira: [-70, 0, 0], color: c });
    p.esfera({ radio: 0.035 * s, lados: 6, en: [0, 0.03 * s, 0.04 * s], escala: [1.4, 0.7, 1], color: tono(c, 0.85), sombra: false });
  }
  return p.fin();
});
