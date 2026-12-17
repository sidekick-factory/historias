// Cacharros del cuarto de Samy: latas, caja de pizza, cables, altavoces y el póster.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('cuarto_latas', { mundo: 'comun', desc: 'Latas de refresco (12 cm) de pie y alguna caída, para una mesa. `n` latas en fila desordenada.',
  op: { n: 5, colores: ['#e0262a', '#1f9d55', '#c9d1dc', '#2a6ad6', '#e0262a', '#c9d1dc'] } }, (o) => {
  const p = new Pieza('cuarto_latas');
  const spots = [[0, 0], [0.085, 0.035], [0.17, -0.01], [0.05, -0.1], [0.13, -0.12], [0.24, 0.05]];
  for (let i = 0; i < Math.min(o.n, spots.length); i++) {
    const [x, z] = spots[i], c = o.colores[i % o.colores.length];
    if (i === 3) { p.cilindro({ radio: 0.033, alto: 0.12, lados: 10, centro: true, gira: [0, 0, 90], en: [x, 0.033, z], color: c });
    } else {
      p.cilindro({ radio: 0.033, alto: 0.12, lados: 10, en: [x, 0, z], color: c });
      p.cilindro({ radio: 0.026, alto: 0.008, lados: 10, en: [x, 0.12, z], color: '#d8dde6', funde: true });
      p.cilindro({ radio: 0.034, alto: 0.03, lados: 10, en: [x, 0.04, z], color: '#f6f3ea', funde: true });
    }
  }
  return p.fin();
});

registrar('cuarto_pizza', { mundo: 'comun', desc: 'Caja de pizza abierta (36 cm) con un par de porciones.', op: { color: '#efe6cf' } }, (o) => {
  const p = new Pieza('cuarto_pizza');
  p.caja({ tam: [0.36, 0.04, 0.36], color: o.color });
  p.cilindro({ radio: 0.15, alto: 0.012, lados: 14, en: [0, 0.04, 0], color: '#e8b64a', funde: true });
  for (const [x, z] of [[-0.05, 0.05], [0.07, -0.04], [0.02, -0.09]]) p.cilindro({ radio: 0.03, alto: 0.016, lados: 8, en: [x, 0.052, z], color: '#c4302b', funde: true });
  p.caja({ tam: [0.36, 0.02, 0.3], en: [0, 0.2, -0.2], gira: [-75, 0, 0], color: o.color });
  return p.fin();
});

registrar('cuarto_cable', { mundo: 'comun', desc: 'Cable suelto que serpentea por el suelo entre dos puntos locales (`desde`, `hasta`), con una curva.', op: { desde: [0, 0, 0], hasta: [1, 0, 0.6], color: '#1b1b22', radio: 0.012, comba: 0.25 } }, (o) => {
  const p = new Pieza('cuarto_cable');
  const [a, b] = [o.desde, o.hasta];
  const m = [(a[0] + b[0]) / 2 + o.comba * 0.5, a[1], (a[2] + b[2]) / 2 + o.comba];
  p.tubo({ puntos: [[a[0], a[1] + o.radio, a[2]], [m[0] - 0.2, m[1] + o.radio, m[2] - 0.1], [m[0], m[1] + o.radio, m[2]], [m[0] + 0.2, m[1] + o.radio, m[2] + 0.08], [b[0], b[1] + o.radio, b[2]]], radio: o.radio, lados: 5, color: o.color, sombra: false });
  return p.fin();
});

registrar('cuarto_altavoz', { mundo: 'comun', desc: 'Altavoz de sobremesa de 28 cm con dos conos; mira a +Z.', op: { color: '#2b2640', aro: '#8d96a6' } }, (o) => {
  const p = new Pieza('cuarto_altavoz');
  p.caja({ tam: [0.15, 0.28, 0.16], color: o.color });
  p.cilindro({ radio: 0.055, alto: 0.012, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0.2, 0.083], color: o.aro });
  p.cilindro({ radio: 0.035, alto: 0.012, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0.2, 0.09], color: '#14131c', funde: true });
  p.cilindro({ radio: 0.04, alto: 0.012, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0.07, 0.083], color: o.aro });
  p.cilindro({ radio: 0.026, alto: 0.012, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0.07, 0.09], color: '#14131c', funde: true });
  p.caja({ tam: [0.012, 0.012, 0.01], en: [0.05, 0.255, 0.082], color: '#49ffa1', emite: '#49ffa1', fuerza: 2.5, tinta: false });
  return p.fin();
});

function texPoster({ titulo, c1, c2, c3 }) {
  return texturaPropia('cuarto_poster:' + [titulo, c1, c2, c3].join('|'), null, [384, 512], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = c3; g.beginPath(); g.arc(w / 2, 200, 120, 0, 7); g.fill();
    g.fillStyle = c1; g.beginPath(); g.arc(w / 2 + 40, 175, 100, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(40, 330); g.lineTo(130, 270); g.lineTo(210, 330); g.lineTo(290, 250); g.lineTo(350, 330); g.lineTo(350, 360); g.lineTo(40, 360); g.fill();
    g.fillStyle = '#ffffff'; g.font = '900 86px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let t = 86; while (g.measureText(titulo).width > w - 50 && t > 20) { t -= 4; g.font = `900 ${t}px Nunito, sans-serif`; }
    g.fillText(titulo, w / 2, 430);
    g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(40, 470, w - 80, 8);
  });
}
registrar('cuarto_poster', { mundo: 'comun', desc: 'Póster de pared (0,6×0,8 m): luna, montañas y un título. Trasera en z = 0, origen en su centro, con chinchetas.',
  op: { ancho: 0.62, titulo: 'MODO NOCTURNO', c1: '#2a0f5e', c2: '#d7268a', c3: '#ffd23f' } }, (o) => {
  const p = new Pieza('cuarto_poster');
  const w = o.ancho, h = w * 4 / 3;
  p.plano({ tam: [w, h], en: [0, 0, 0.012], textura: texPoster(o), tinta: true });
  for (const [x, y] of [[-w / 2 + 0.02, h / 2 - 0.02], [w / 2 - 0.02, h / 2 - 0.02]]) p.esfera({ radio: 0.014, lados: 6, en: [x, y, 0.024], color: '#e0262a' });
  return p.fin();
});
