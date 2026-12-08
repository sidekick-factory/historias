// Tres monedas de 25 centavos grandes, tumbadas en fila sobre la mesa (la prueba de los 75 centavos).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono, mezclaColor } = util;

function texCuarto(color) {
  return texturaPropia(`fbi_cuarto:${color}`, null, [256, 256], (g) => {
    g.clearRect(0, 0, 256, 256);
    g.fillStyle = tono(color, 0.62); g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill();
    g.fillStyle = color; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.fill();
    g.fillStyle = tono(color, 0.7);
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; g.beginPath(); g.arc(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104, 3.2, 0, 7); g.fill(); }
    g.strokeStyle = tono(color, 0.66); g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 92, 0, 7); g.stroke();
    g.fillStyle = mezclaColor(color, '#ffffff', 0.6); g.beginPath(); g.ellipse(84, 78, 34, 14, -0.7, 0, 7); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 34px Nunito, sans-serif'; g.fillStyle = tono(color, 0.5); g.fillText('LIBERTY', 128, 62);
    g.font = '900 96px Nunito, sans-serif'; g.fillStyle = tono(color, 0.4); g.fillText('25¢', 130, 142);
  });
}

registrar('fbi_monedas', {
  mundo: 'dinero',
  desc: 'Tres monedas de 25 centavos (radio 0,12) tumbadas: `forma` "corro" (triángulo compacto, cabe en un detalle vertical) o "fila" (a lo largo de X, separadas `separa`). partes.moneda0..2 (pivote en el centro de cada una).',
  op: { n: 3, radio: 0.12, separa: 0.31, forma: 'corro', color: '#dfe6f2', semilla: 1 },
}, (o) => {
  const p = new Pieza('fbi_monedas');
  const R = o.radio, g = R * 0.2, t = texCuarto(o.color);
  const giros = [8, -14, 21, -5, 11];
  for (let i = 0; i < o.n; i++) {
    const corro = [[-0.15, 0.075], [0.15, 0.075], [0.0, -0.135]];
    const [x, z] = o.forma === 'corro' && i < 3 ? corro[i] : [(i - (o.n - 1) / 2) * o.separa, i % 2 ? -0.03 : 0.02];
    const m = p.parte('moneda' + i, { en: [x, 0, z], gira: giros[i % giros.length] });
    m.cilindro({ radio: R, alto: g, lados: 28, en: [0, 0.002, 0], color: tono(o.color, 0.78), emite: o.color, fuerza: 0.12 });
    m.plano({ tam: [R * 2, R * 2], en: [0, g + 0.005, 0], suelo: true, textura: t, alfa: 0.5, tinta: false, sombra: false });
  }
  return p.fin();
});
