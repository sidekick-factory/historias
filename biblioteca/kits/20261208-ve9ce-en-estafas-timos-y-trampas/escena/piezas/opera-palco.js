// El palco de Ella en la Ópera (plató «opera»). El origen es donde está ella (marca `ella` [0, 0, 0]).
//   ['opera-palco', { en: 'ella', id: 'palco' }]
// Suelo de moqueta a y = 0; antepecho dorado de 1 m (con el terciopelo) cuya cara está en z = 0,6; columnas doradas a
// los lados, paredes granate, cortinas rojas recogidas con borla, lambrequín festoneado arriba y dos apliques encendidos
// (el de la izquierda da luz). Sin pared del fondo: detrás se ve el teatro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('opera-palco', {
  mundo: 'comun',
  desc: 'Palco de ópera: antepecho dorado de 1 m con terciopelo (z = 0,6), cortinas rojas recogidas, columnas doradas, lambrequín y apliques.',
  op: { ancho: 2.4, oro: '#efb52f', oro2: '#c98a1c', terciopelo: '#c3122c', cortina: '#d0182f', granate: '#6a1226', moqueta: '#8e1a2a', luz: true },
}, (o) => {
  const p = new Pieza('opera-palco');
  const W = o.ancho, Z = 0.6, H = 2.55;
  // moqueta
  p.caja({ tam: [W + 0.3, 0.02, 2.4], en: [0, 0.005, -0.55], color: o.moqueta, tinta: false });
  // paredes laterales granate y su zócalo dorado
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.12, H + 0.45, 2.4], en: [s * (W / 2 + 0.2), 0, -0.55], color: o.granate });
    p.caja({ tam: [0.04, 0.12, 2.4], en: [s * (W / 2 + 0.13), 0.9, -0.55], color: o.oro, funde: true });
  }
  // antepecho: cuerpo dorado, molduras, tres cuarterones de terciopelo y medallón con guirnaldas
  p.caja({ tam: [W, 0.84, 0.2], en: [0, 0.04, Z - 0.1], color: o.oro });
  p.caja({ tam: [W + 0.1, 0.06, 0.28], en: [0, 0, Z - 0.1], color: o.oro2, funde: true });
  p.caja({ tam: [W + 0.08, 0.05, 0.3], en: [0, 0.86, Z - 0.1], color: o.oro2 });
  for (const x of [-0.78, 0, 0.78]) {
    p.caja({ tam: [0.62, 0.42, 0.03], en: [x, 0.16, Z + 0.01], color: o.terciopelo });
    p.caja({ tam: [0.7, 0.04, 0.035], en: [x, 0.6, Z + 0.01], color: '#ffd760', funde: true });
  }
  p.cilindro({ radio: 0.15, alto: 0.05, lados: 20, en: [0, 0.66, Z + 0.03], gira: [90, 0, 0], centro: true, color: '#ffd760' });
  p.esfera({ radio: 0.07, en: [0, 0.66, Z + 0.06], color: o.oro2, funde: true });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[s * 0.18, 0.7, Z + 0.04], [s * 0.45, 0.62, Z + 0.06], [s * 0.75, 0.66, Z + 0.05], [s * 1.08, 0.74, Z + 0.04]], radio: 0.025, color: '#ffd760' });
    p.esfera({ radio: 0.05, en: [s * 1.08, 0.74, Z + 0.05], color: '#ffd760', funde: true });
  }
  // el terciopelo de encima (el borde redondo hacia la sala)
  p.caja({ tam: [W + 0.06, 0.08, 0.3], en: [0, 0.89, Z - 0.12], color: o.terciopelo });
  p.cilindro({ radio: 0.075, alto: W + 0.06, lados: 14, en: [0, 0.965, Z - 0.02], gira: [0, 0, 90], centro: true, color: o.terciopelo, funde: true });
  // columnas doradas a los lados
  for (const s of [-1, 1]) {
    const x = s * (W / 2 + 0.07);
    p.caja({ tam: [0.26, 0.14, 0.26], en: [x, 0, Z - 0.1], color: o.oro2 });
    p.cilindro({ radio: 0.085, alto: H - 0.26, lados: 14, en: [x, 0.14, Z - 0.1], color: o.oro, funde: true });
    p.caja({ tam: [0.28, 0.14, 0.28], en: [x, H - 0.12, Z - 0.1], color: o.oro2 });
  }
  // lambrequín festoneado con su fleco dorado (no echa sombra sobre la cara de ella)
  const fest = [], fleco = [], n = 4, x0 = -W / 2 - 0.15, x1 = W / 2 + 0.15;
  for (let i = 0; i <= n * 8; i++) {
    const x = x0 + ((x1 - x0) * i) / (n * 8), k = (i % 8) / 8;
    const y = -0.16 * Math.sin(k * Math.PI);
    fest.push([x, y]); fleco.push([x, y + H - 0.32, Z + 0.07]);
  }
  p.extrusion({ forma: [[x1, 0.4], [x0, 0.4], ...fest], fondo: 0.12, en: [0, H - 0.3, Z + 0.02], color: o.cortina, sombra: false });
  p.tubo({ puntos: fleco, radio: 0.03, color: '#ffd760', sombra: false, funde: true });
  p.caja({ tam: [W + 0.5, 0.12, 0.2], en: [0, H + 0.1, Z - 0.02], color: o.oro, sombra: false });
  // cartela dorada en lo alto
  const cart = [];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; cart.push([Math.cos(a) * 0.34, Math.sin(a) * 0.3 * (1 + 0.25 * Math.sin(a * 3))]); }
  p.extrusion({ forma: cart, fondo: 0.08, bisel: 0.02, en: [0, H + 0.22, Z], color: o.oro, sombra: false });
  p.cilindro({ radio: 0.1, alto: 0.04, en: [0, H + 0.35, Z + 0.06], gira: [90, 0, 0], centro: true, color: o.terciopelo, sombra: false });
  // cortinas recogidas: caen de la barra, se estrechan en la borla y se abren hacia el suelo
  for (const s of [-1, 1]) {
    const ext = W / 2 + 0.02;
    const borde = [[0.42, H - 0.3], [0.5, 1.95], [0.62, 1.6], [0.74, 1.32], [0.68, 1.0], [0.62, 0.6], [0.6, 0.0]];
    const forma = [[ext, H - 0.3], [ext, 0], ...borde.slice().reverse()].map(([x, y]) => [s * x, y]);
    if (s < 0) forma.reverse();
    p.extrusion({ forma, fondo: 0.16, bisel: 0.03, en: [0, 0, Z - 0.3], color: o.cortina });
    // pliegues
    for (const f of [0.28, 0.55, 0.8]) {
      const pts = borde.map(([x, y]) => [s * (x + (ext - x) * f), y, Z - 0.19]).filter((q) => q[1] > 0.05);
      p.tubo({ puntos: pts, radio: 0.028, color: '#a10f25', funde: true, tinta: false });
    }
    // alzapaño y borla
    p.tubo({ puntos: [[s * 0.72, 1.36, Z - 0.1], [s * 0.95, 1.3, Z - 0.06], [s * (ext + 0.05), 1.38, Z - 0.1]], radio: 0.035, color: '#ffd760' });
    p.esfera({ radio: 0.07, en: [s * 0.74, 1.27, Z - 0.05], color: '#ffd760' });
    p.cilindro({ radio: 0.07, radio2: 0.02, alto: 0.18, en: [s * 0.74, 1.05, Z - 0.05], color: o.oro, funde: true });
  }
  // apliques dorados con su tulipa encendida en las paredes
  for (const s of [-1, 1]) {
    const x = s * (W / 2 + 0.13);
    p.tubo({ puntos: [[x, 1.55, -0.2], [x - s * 0.12, 1.62, -0.2], [x - s * 0.2, 1.78, -0.2]], radio: 0.025, color: o.oro });
    p.esfera({ radio: 0.1, en: [x - s * 0.2, 1.88, -0.2], color: '#fff3d0', emite: '#ffd98a', fuerza: 2.2, sombra: false });
    if (o.luz && s < 0) p.luz({ en: [x - s * 0.35, 1.9, 0.0], color: '#ffc77a', fuerza: 1.4, alcance: 3.5 });
  }
  return p.fin();
});
