// Cartel «2600» colgado de un cable vacío (sin flujo), con una nota musical grande que vibra y ondas de sonido.
// El origen es el centro del cartel; el cable baja por la izquierda hasta el suelo (y = −1,6 si el cartel va a 1,6 m)
// y por la derecha acaba en un enchufe suelto. partes.nota (vibra), partes.ondas (parpadean).
import { Pieza, registrar } from '../motor/src/motor.js';
import { nota } from './centralita-cable.js';

registrar('centralita_cartel2600', { mundo: 'actual', desc: 'Cartel naranja «2600» colgado de un cable vacío, con una nota musical grande que vibra (partes.nota) y ondas (partes.ondas). Origen en el centro del cartel.', op: { texto: '2600', color: '#ff9d2e' } }, (o) => {
  const p = new Pieza('centralita_cartel2600');
  const cab = [[-2.1, -1.55], [-2.1, -0.5], [-1.7, 0.5], [-1.0, 0.82], [0, 0.9], [1.0, 0.82], [1.7, 0.4], [2.1, -0.15]].map(([x, y]) => [x, y, 0]);
  p.tubo({ puntos: cab, radio: 0.08, color: '#3b4fd0', lados: 10 });
  p.caja({ tam: [0.3, 0.42, 0.3], en: [2.1, -0.62, 0], color: '#22252f' });               // enchufe suelto
  for (const dx of [-0.07, 0.07]) p.caja({ tam: [0.04, 0.2, 0.04], en: [2.1 + dx, -0.82, 0], color: '#d9dde6' });
  for (const x of [-0.7, 0.7]) p.caja({ tam: [0.035, 0.5, 0.035], en: [x, 0.38, -0.02], color: '#8d96a6' });   // varillas
  p.caja({ tam: [2.1, 0.92, 0.1], en: [0, -0.46, -0.07], color: '#6a3a0e' });
  p.cartel({ tam: [2.0, 0.82], en: [0, 0, -0.01], texto: o.texto, fondo: o.color, colorTexto: '#1b1450', borde: '#6a3a0e' });
  const n = p.parte('nota', { en: [0, 1.75, 0.1] });
  nota(n, { en: [-0.3, 0, 0], s: 0.75, color: '#ffe27a', fuerza: 2.6, doble: true, tinta: true });
  const w = p.parte('ondas', { en: [0, 1.75, 0.1] });
  for (const [r, a] of [[0.7, 0.07], [0.95, 0.07], [1.2, 0.07]]) {
    for (const s of [-1, 1]) {
      const pts = []; for (let i = 0; i <= 8; i++) { const ang = (-0.55 + (i / 8) * 1.1); pts.push([s * Math.cos(ang) * r, Math.sin(ang) * r, 0]); }
      w.tubo({ puntos: pts, radio: a * 0.45, emite: '#ffe27a', fuerza: 2.2, tinta: false, lados: 6 });
    }
  }
  p.luz({ en: [0, 0.8, 1.6], color: '#ffd27a', fuerza: 1.6, alcance: 6 });
  p.anima((t, g) => {
    const pt = g.userData.partes;
    pt.nota.rotation.z = 0.1 * Math.sin(t * 46);
    pt.nota.scale.setScalar(1 + 0.07 * Math.sin(t * 61 + 1));
    pt.ondas.visible = Math.floor(t * 9) % 3 !== 0;
    pt.ondas.scale.setScalar(1 + 0.04 * Math.sin(t * 53));
  });
  return p.fin();
});
