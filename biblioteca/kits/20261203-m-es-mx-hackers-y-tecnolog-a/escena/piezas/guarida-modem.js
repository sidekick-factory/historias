// Módem de los 80: caja beige con pilotos que parpadean, dos antenas y una etiqueta «MODEM». Mira a +Z.
// partes.piloto0..piloto3 (visible sí/no, parpadean con `anima`).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_modem', { mundo: 'comun', desc: 'Módem beige de 40 × 10 × 26 cm con pilotos que parpadean y antenas.', op: { color: '#e4dac0', etiqueta: 'MODEM' } }, (o) => {
  const p = new Pieza('guarida_modem');
  p.caja({ tam: [0.4, 0.09, 0.26], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.4, 0.012, 0.262], en: [0, 0.04, 0], color: '#8b6fe0', tinta: false });
  p.cartel({ texto: o.etiqueta, tam: [0.13, 0.034], fondo: '#2a2250', colorTexto: '#fff6dc', en: [-0.12, 0.05, 0.1325] });
  const cols = ['#39ff88', '#39ff88', '#ffb020', '#ff3b5c'];
  cols.forEach((c, i) => {
    p.caja({ tam: [0.024, 0.016, 0.012], en: [0.0 + i * 0.045 - 0.0, 0.052, 0.131], centro: true, color: '#1a1a28', tinta: false });
    const pi = p.parte('piloto' + i, { en: [i * 0.045, 0.052, 0.14] });
    pi.caja({ tam: [0.02, 0.012, 0.01], centro: true, color: c, emite: c, fuerza: 2.6, tinta: false, sombra: false });
  });
  for (const sx of [-1, 1]) {
    p.tubo({ puntos: [[sx * 0.17, 0.04, -0.1], [sx * 0.2, 0.2, -0.12], [sx * 0.2, 0.3, -0.12]], radio: 0.008, lados: 5, curva: false, color: '#2a2250' });
  }
  p.luz({ en: [0, 0.2, 0.35], color: '#7dffb0', fuerza: 0.5, alcance: 1.6 });
  p.anima((t, g) => {
    const P = g.userData.partes;
    for (let i = 0; i < 4; i++) {
      const v = i === 0 ? true : i === 1 ? Math.floor(t * 9) % 3 !== 0 : i === 2 ? Math.floor(t * 6 + 1) % 2 === 0 : Math.floor(t * 4) % 5 === 0;
      P['piloto' + i].visible = v;
    }
  });
  return p.fin();
});
