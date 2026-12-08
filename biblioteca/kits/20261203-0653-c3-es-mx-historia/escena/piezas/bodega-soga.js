// bodega-soga: rollo de soga gruesa en el suelo (`colgante: true` = un seno de soga que cuelga de una viga).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bodega-soga', { mundo: 'comun', desc: 'Rollo de soga gruesa de 0,7 m en el suelo, o `colgante` (cuelga de una viga a `alto` m).', op: { radio: 0.36, vueltas: 4, color: '#d8b36a', colgante: false, alto: 1.4 } }, (o) => {
  const p = new Pieza('bodega-soga');
  if (!o.colgante) {
    for (let k = 0; k < o.vueltas; k++) {
      const pts = [], r = o.radio * (1 - k * 0.12);
      for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push([Math.cos(a) * r, 0.05 + k * 0.08, Math.sin(a) * r]); }
      p.tubo({ puntos: pts, radio: 0.05, lados: 6, color: o.color });
    }
  } else {
    p.tubo({ puntos: [[0, o.alto, 0], [0.04, o.alto * 0.6, 0.02], [0.1, 0.5, 0], [0.18, 0.32, 0.03], [0.1, 0.18, 0], [-0.08, 0.2, 0.02], [-0.12, 0.34, 0]], radio: 0.04, lados: 6, curva: true, color: o.color });
  }
  return p.fin();
});
