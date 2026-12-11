// Emblema genérico de azotea (sin marcas reales). tipo 'lupa' (aro con mango) o 'red' (cuatro nodos unidos). Mira a +Z; origen en la base.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campus_emblema', {
  mundo: 'comun',
  desc: 'Escultura de azotea de ~6 m: una lupa (tipo "lupa") o una red de nodos (tipo "red"). Emite un poco.',
  op: { tipo: 'lupa', color: '#ffd23f', tam: 1 },
}, (o) => {
  const p = new Pieza('campus_emblema');
  const k = o.tam;
  p.cilindro({ radio: 0.25 * k, radio2: 0.35 * k, alto: 0.5 * k, lados: 10, color: '#4a5068' });
  if (o.tipo === 'red') {
    const n = [[0, 3.6], [-2.1, 5.2], [2.2, 5.8], [0.4, 7.4]].map(([x, y]) => [x * k, y * k]);
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3], [1, 2]]) p.tubo({ puntos: [[n[a][0], n[a][1], 0], [n[b][0], n[b][1], 0]], radio: 0.1 * k, lados: 6, curva: false, color: o.color });
    n.forEach(([x, y], i) => p.esfera({ radio: (i === 3 ? 0.9 : 0.62) * k, lados: 12, en: [x, y, 0], color: o.color, emite: o.color, fuerza: 0.5 }));
    p.cilindro({ radio: 0.12 * k, alto: 3.3 * k, lados: 6, en: [0, 0.4 * k, 0], color: '#4a5068', funde: true });
  } else {
    const pts = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; pts.push([Math.cos(a) * 2.0 * k, 5.6 * k + Math.sin(a) * 2.0 * k, 0]); }
    p.tubo({ puntos: pts, radio: 0.3 * k, lados: 8, cerrado: true, color: o.color, emite: o.color, fuerza: 0.5 });
    p.tubo({ puntos: [[1.5 * k, 4.2 * k, 0], [2.7 * k, 2.6 * k, 0], [2.9 * k, 0.9 * k, 0]], radio: 0.32 * k, lados: 8, curva: false, color: '#4a5068' });
    p.cristal({ tam: [3.6 * k, 3.6 * k], en: [0, 5.6 * k, 0], color: '#cfeaff', opacidad: 0.25 });
  }
  return p.fin();
});
