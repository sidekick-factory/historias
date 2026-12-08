import { Pieza, registrar } from '../motor/src/motor.js';

// Racimo de globos atados a un peso, que se mecen. Sin naranja (el naranja es de Khalil).
registrar('plaza_globos', { mundo: 'comun', desc: 'Racimo de globos de colores sobre un peso, 3 m de alto.', op: { colores: ['#e23b8a', '#3d7fd9', '#f6d230', '#4faa3c', '#9b5de5', '#e23b3b'], alto: 2.6 } }, (o) => {
  const p = new Pieza('plaza_globos');
  p.cilindro({ radio: 0.14, radio2: 0.1, alto: 0.16, lados: 10, en: [0, 0, 0], color: '#6c6f80' });
  const g = p.parte('racimo', { en: [0, 0.16, 0] });
  const cx = [0, -0.34, 0.36, -0.15, 0.2, 0];
  const cy = [0, -0.2, -0.1, 0.4, 0.45, 0.9];
  for (let i = 0; i < 6; i++) {
    const x = cx[i], y = o.alto - 0.5 + cy[i] - 0.3;
    g.tubo({ puntos: [[0, 0, 0], [x * 0.4, y * 0.5, 0], [x, y - 0.36, 0]], radio: 0.008, lados: 4, color: '#40404f', tinta: false, sombra: false });
    g.esfera({ radio: 0.3, achata: 1.2, en: [x, y, 0], lados: 12, color: o.colores[i % o.colores.length] });
  }
  p.anima((t, gr) => { const r = gr.userData.partes.racimo; r.rotation.z = Math.sin(t * 1.3) * 0.05; r.rotation.x = Math.sin(t * 0.9 + 1) * 0.03; });
  return p.fin();
});
