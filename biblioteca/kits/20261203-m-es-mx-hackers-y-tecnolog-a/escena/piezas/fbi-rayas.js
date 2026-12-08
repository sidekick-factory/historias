import { Pieza, registrar } from '../motor/src/motor.js';

// Franjas de sol que entran por la persiana de la pared izquierda y rayan el suelo y el tablero de la mesa.
// Es luz "pintada": bandas claras y translúcidas, calculadas con la geometría real del hueco (x = -3,6, y de 0,1 a 1,7
// m, z de -1,35 a 0,15 m) y la altura del sol `el`. Una banda por rendija entre lamas (paso 0,075 m). Sin animación.
registrar('fbi_rayas_sol', {
  mundo: 'comun',
  desc: 'Rayas de sol (luz pintada) de la persiana de la pared izquierda sobre el suelo (y=0,02) y la mesa (y=0,785).',
  op: { el: 13, color: '#ffae3a', alfa: 0.24, mesa: { x0: -0.92, x1: 0.92, z0: -0.2, z1: 0.15 }, suelo: { x0: -3.2, x1: 3.35, z0: -1.3, z1: 0.12 }, tableroY: 0.785 },
}, (o) => {
  const p = new Pieza('fbi_rayas_sol', { tinta: 'suelo' });
  const T = Math.tan(o.el * Math.PI / 180), X0 = -3.6, paso = 0.075;
  const banda = (y0, area) => {
    for (let k = 0; k < 21; k++) {
      const yg = 1.66 - (k + 0.5) * paso;
      if (yg < 0.12) break;
      const cx = X0 + (yg - y0) / T, ancho = (paso / T) * 0.5;
      const a = Math.max(cx - ancho / 2, area.x0), b = Math.min(cx + ancho / 2, area.x1);
      if (b - a < 0.02) continue;
      p.plano({ suelo: true, tam: [b - a, area.z1 - area.z0], en: [(a + b) / 2, y0, (area.z0 + area.z1) / 2], color: o.color, emite: o.color, fuerza: 0.55, alfa: o.alfa, sombra: false, tinta: false });
    }
  };
  banda(0.022, o.suelo);
  banda(o.tableroY, o.mesa);
  return p.fin();
});
