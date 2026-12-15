// Coche rojo del kit con un cartel de techo «BOLETOS» (taxi-style, legible por los dos costados).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('calle_coche', {
  mundo: 'actual',
  desc: 'El `coche` del kit (morro a +X, ruedas giran con rotation.z) con un cartel de techo luminoso «BOLETOS» en los dos costados. Faros y luz delantera encendidos por defecto.',
  op: { color: '#e23b3b', texto: 'TICKETS', cartel: '#ffd23a', colorTexto: '#b3202c', faros: true, luz: true },
}, (o) => {
  const p = new Pieza('calle_coche');
  const c = hacer('coche', { color: o.color, faros: o.faros, luz: o.luz });
  p.pon(c);
  // cartel sobre el techo (el techo está a y = 1,45; la cabina va de x = -1,25 a 0,22)
  const cx = -0.5;
  for (const x of [cx - 0.5, cx + 0.5]) p.caja({ tam: [0.06, 0.12, 0.06], en: [x, 1.43, 0], color: '#3a3d4a' });
  p.caja({ tam: [1.4, 0.34, 0.22], en: [cx, 1.54, 0], emite: o.cartel, fuerza: 1.2, sombra: false });
  for (const s of [-1, 1]) p.cartel({ texto: o.texto, tam: [1.32, 0.3], en: [cx, 1.71, s * 0.112], gira: s > 0 ? 0 : 180, fondo: o.cartel, colorTexto: o.colorTexto, borde: '#23232c' });
  const g = p.fin();
  g.userData.partes = { ...(c.userData.partes || {}), ...g.userData.partes };
  return g;
});
