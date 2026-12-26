import { Pieza, registrar } from '../motor/src/motor.js';

// Neurona de adorno: núcleo que emite y tres dendritas que acaban en nodos.
registrar('mente_neurona', { mundo: 'comun', desc: 'Neurona flotante de dibujos.', op: { y: 4, color: '#ff6fb5', radio: 0.45 } }, (o) => {
  const p = new Pieza('mente_neurona');
  const c = p.parte('cuerpo', { en: [0, o.y, 0] });
  c.esfera({ radio: o.radio, en: [0, 0, 0], color: o.color, emite: o.color, fuerza: 0.7 });
  const brazos = [[1.4, 0.7, 0.2], [-1.3, 0.4, -0.3], [0.2, -1.2, 0.4], [-0.4, 1.3, 0.1]];
  for (const [x, y, z] of brazos) {
    c.tubo({ puntos: [[0, 0, 0], [x * 0.5, y * 0.7, z * 0.5], [x, y, z]], radio: 0.06, color: o.color, curva: true });
    c.esfera({ radio: 0.14, en: [x, y, z], color: '#ffe6f4', emite: '#ffe6f4', fuerza: 0.8 });
  }
  p.anima((t, g) => { const k = g.userData.partes.cuerpo; k.position.y = o.y + Math.sin(t * 0.9 + o.y) * 0.1; k.rotation.z = Math.sin(t * 0.5 + o.y) * 0.12; });
  return p.fin();
});
