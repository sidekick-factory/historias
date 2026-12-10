// Plató bolsa: tablero de cotizaciones de los sesenta (columnas de mercancías con sus precios en fichas blancas).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';

const FILAS = [['SOYBEAN OIL', '9.85', '+'], ['SOYBEANS', '2.62', '+'], ['WHEAT', '1.87', '-'], ['CORN', '1.21', '+'], ['COTTON', '33.40', '-'], ['COCOA', '23.10', '+'], ['LARD', '8.95', '-'], ['SUGAR', '2.90', '+']];

function texTablero(semilla) {
  return texturaPropia('bolsa-tablero:' + semilla, null, [1024, 512], (g, w, h) => {
    g.fillStyle = '#163a2e'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#0d241c'; g.fillRect(0, 0, w, 64);
    g.font = `900 40px ${FUENTE}, sans-serif`; g.textBaseline = 'middle';
    g.fillStyle = '#ffd23f'; g.textAlign = 'left'; g.fillText('COMMODITY', 24, 34); g.textAlign = 'right'; g.fillText('LAST', w - 220, 34); g.fillText('CHG', w - 24, 34);
    const fh = (h - 72) / FILAS.length;
    FILAS.forEach(([n, v, s], i) => {
      const y = 72 + i * fh + fh / 2, k = (i + semilla) % FILAS.length, fila = FILAS[k];
      g.fillStyle = i % 2 ? '#1c4537' : '#183f32'; g.fillRect(0, 72 + i * fh, w, fh);
      g.font = `900 34px ${FUENTE}, sans-serif`; g.textAlign = 'left'; g.fillStyle = '#f2efe6'; g.fillText(fila[0], 24, y);
      g.fillStyle = '#f4f1e4'; g.fillRect(w - 380, y - 22, 150, 44); g.fillRect(w - 200, y - 22, 176, 44);
      g.fillStyle = '#1a1a24'; g.textAlign = 'center'; g.fillText(fila[1], w - 305, y + 2);
      g.fillStyle = fila[2] === '+' ? '#1f9a52' : '#d22b3b'; g.fillText(fila[2] === '+' ? '▲ +1/4' : '▼ -1/2', w - 112, y + 2);
    });
  });
}

registrar('bolsa-tablero', { mundo: 'bolsa', desc: 'Tablero de cotizaciones de pared de los sesenta (`ancho` × `alto` m): marco de madera, filas de mercancías con precios en fichas blancas y flechas verdes/rojas; un poco luminoso. Trasera en z = 0, origen en su borde inferior. Mira a +Z.', op: { ancho: 4.4, alto: 2.2, marco: '#6e4a2c', semilla: 0 } }, (o) => {
  const p = new Pieza('bolsa-tablero', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho + 0.24, o.alto + 0.24, 0.12], en: [0, 0, 0.06], color: o.marco });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0.12 + o.alto / 2, 0.125], textura: texTablero(o.semilla), emite: true, fuerza: 0.9 });
  p.caja({ tam: [o.ancho * 0.5, 0.3, 0.06], en: [0, o.alto + 0.24, 0.06], color: o.marco });
  return p.fin();
});
