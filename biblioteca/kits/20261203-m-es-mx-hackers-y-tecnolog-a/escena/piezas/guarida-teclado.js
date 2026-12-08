// Teclado beige de los 80 para la mesa del espía (y = tablero).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texTeclas() {
  return texturaPropia('guarida_teclas', null, [512, 192], (g, w, h, r) => {
    g.fillStyle = '#6b6350'; g.fillRect(0, 0, w, h);
    const cols = ['#f1ead2', '#f1ead2', '#f1ead2', '#e0d8bd', '#ff9a3c'];
    for (let f = 0; f < 5; f++) for (let c = 0; c < 15; c++) {
      g.fillStyle = f === 4 && c > 2 && c < 11 ? '#f1ead2' : cols[Math.floor(r() * cols.length)];
      if (f === 4 && (c < 3 || c >= 11)) continue;
      const x = 10 + c * 33 + (f === 4 && c === 3 ? 0 : 0), y = 12 + f * 34;
      const ancho = f === 4 && c === 3 ? 33 * 8 - 4 : 29;
      g.fillRect(x, y, ancho, 28);
      if (f === 4 && c === 3) break;
    }
  });
}

registrar('guarida_teclado', { mundo: 'comun', desc: 'Teclado beige de 46 × 17 cm para una mesa.', op: { color: '#d9d0b4' } }, (o) => {
  const p = new Pieza('guarida_teclado');
  p.caja({ tam: [0.47, 0.022, 0.18], en: [0, 0, 0], color: o.color });
  p.plano({ suelo: true, tam: [0.44, 0.16], en: [0, 0.0235, 0], textura: texTeclas(), sombra: false, tinta: false });
  return p.fin();
});
