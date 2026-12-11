// Caña de pescar colgada de la pared con un papel en el anzuelo. Trasera en z = 0 (la pared); `en` = el pie de la pared.
// Sube hacia +X: puño en (-1,0; 2,75) y punta en (0,7; 3,35); el sedal cae hasta el anzuelo con su papel (partes.papel se mece solo).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function pintaPapel(g, w, h) {
  g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#3b3a46'; g.lineWidth = 4; g.lineCap = 'round';
  [34, 54, 74, 94].forEach((y, i) => { g.beginPath(); g.moveTo(14, y); g.lineTo(w - 14 - (i % 2) * 22, y); g.stroke(); });
  g.fillStyle = '#d63b2f'; g.fillRect(12, 8, w - 24, 14);
  g.strokeStyle = '#d63b2f'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#d63b2f'; g.font = '900 30px Nunito, sans-serif'; g.textAlign = 'center'; g.fillText('SECRET', w / 2, h - 18);
}

registrar('salaguerra_cana', {
  mundo: 'comun', desc: 'Caña de pescar de pared (2 m) con carrete y un papel en el anzuelo que se mece solo. partes.papel.', op: { color: '#8a5a33' },
}, (o) => {
  const p = new Pieza('salaguerra_cana');
  const z = 0.14;
  for (const [x, y] of [[-0.8, 2.77], [0.1, 3.09]]) p.caja({ tam: [0.1, 0.12, z], en: [x, y - 0.06, 0], color: '#4a2c1a' });
  p.tubo({ puntos: [[-1.0, 2.75, z], [-0.15, 3.05, z]], radio: 0.026, curva: false, color: o.color });
  p.tubo({ puntos: [[-0.15, 3.05, z], [0.7, 3.35, z]], radio: 0.014, curva: false, color: '#d9a25a' });
  p.cilindro({ radio: 0.11, alto: 0.07, gira: [90, 0, 0], centro: true, en: [-0.7, 2.7, z + 0.07], color: '#c3c8d0', lados: 14 });
  p.cilindro({ radio: 0.045, alto: 0.09, gira: [90, 0, 0], centro: true, en: [-0.7, 2.7, z + 0.07], color: '#d8961a', lados: 8 });
  p.tubo({ puntos: [[0.7, 3.35, z], [0.73, 3.0, z], [0.75, 2.45, z]], radio: 0.005, color: '#f4f4ee', tinta: false });
  p.tubo({ puntos: [[0.75, 2.45, z], [0.75, 2.39, z], [0.79, 2.36, z], [0.82, 2.4, z]], radio: 0.009, color: '#8d939c' });
  const pa = p.parte('papel', { en: [0.75, 2.4, z + 0.01] });
  pa.plano({ tam: [0.26, 0.32], en: [0, -0.16, 0.0], textura: texturaPropia('salaguerra:papelcana', null, [160, 200], pintaPapel), dobleCara: true, sombra: false });
  p.anima((t, g) => { g.userData.partes.papel.rotation.z = Math.sin(t * 1.7) * 0.1; });
  return p.fin();
});
