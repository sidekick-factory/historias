// Cometa roja de rombo con cruceta, franja blanca y cola de lazos. Origen = amarre de la cuerda (centro del rombo).
// partes.cola: pivote en la punta inferior del rombo; rotation.z la hace ondear. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_roja', { mundo: 'comun', desc: 'Cometa roja en rombo con cola de lazos (origen = amarre).', op: { ancho: 2.0, alto: 2.7, color: '#e8202a', color2: '#ffd23f' } }, (o) => {
  const p = new Pieza('cometa_roja');
  const w = o.ancho / 2, h = o.alto / 2, cy = h * 0.3;   // el punto más ancho, algo por encima del centro
  const rombo = [[0, h], [w, cy], [0, -h], [-w, cy]];
  p.extrusion({ forma: rombo, fondo: 0.04, en: [0, 0, 0], color: o.color });
  // cuatro cuarteles: mitad inferior más clara (papel de dos tonos)
  p.extrusion({ forma: [[-w * 0.82, cy - 0.04], [0, -h * 0.88], [w * 0.82, cy - 0.04], [0, cy * 0.1]], fondo: 0.02, en: [0, 0, 0.03], color: '#ff5a3c', funde: true });
  // franja blanca en la diagonal vertical
  p.extrusion({ forma: [[-0.07, h * 0.9], [0.07, h * 0.9], [0.07, -h * 0.88], [-0.07, -h * 0.88]], fondo: 0.02, en: [0, 0, 0.05], color: '#fff6dc', funde: true });
  // cruceta amarilla
  p.caja({ tam: [o.ancho * 0.92, 0.06, 0.04], centro: true, en: [0, cy, 0.07], color: o.color2 });
  p.caja({ tam: [0.06, o.alto * 0.96, 0.04], centro: true, en: [0, 0, 0.07], color: o.color2 });
  p.esfera({ radio: 0.09, en: [0, cy, 0.1], color: '#fff6dc' });

  // cola de lazos que cuelga de la punta inferior
  const cola = p.parte('cola', { en: [0, -h, 0.02] });
  const L = 2.8, cols = ['#ffd23f', '#2f7bff', '#ff5d9e', '#ffffff', '#27c46b', '#ffd23f'];
  cola.tubo({ puntos: [[0, 0, 0], [0.12, -L * 0.3, 0], [-0.1, -L * 0.65, 0], [0.08, -L, 0]], radio: 0.022, lados: 5, color: '#fff6dc' });
  for (let i = 0; i < 6; i++) {
    const y = -0.35 - i * (L - 0.5) / 5.2;
    const x = Math.sin(i * 1.3) * 0.09;
    cola.extrusion({ forma: [[0, 0], [0.26, 0.13], [0.26, -0.13]], fondo: 0.02, en: [x, y, 0.03], color: cols[i] });
    cola.extrusion({ forma: [[0, 0], [-0.26, 0.13], [-0.26, -0.13]], fondo: 0.02, en: [x, y, 0.03], color: cols[i], funde: true });
  }
  p.anima((t, g) => {
    g.userData.partes.cola.rotation.z = Math.sin(t * 2.6) * 0.34 + Math.sin(t * 4.1) * 0.1;
    g.rotation.z = Math.sin(t * 1.3) * 0.07 - 0.05;
  });
  return p.fin();
});
