// vecino_taladro — taladro eléctrico de mano (el del obrero del piso de la pared fina, Ciudad de México, actualidad).
// El origen es el CENTRO DE LA EMPUÑADURA (donde cierra la mano); la broca apunta a +X (punta a 0,35 m del origen) y
// el cable sale por abajo. Para clavarlo en una pared que está a x = X con la broca dentro: `en` x = X - 0.35.
// partes.cuerpo (todo menos el cable; es lo que vibra) y partes.cable (visible = false si va en la mano).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('vecino_taladro', {
  mundo: 'comun',
  desc: 'Taladro eléctrico de mano con cuerpo amarillo, broca gris y cable (origen en la empuñadura, broca a +X, 0,35 m). `vibra`: fuerza de la vibración (0 = quieto); `cable`: con cable; `hasta`: dónde acaba el cable respecto al origen. partes.cuerpo, partes.cable.',
  op: { color: '#f7c21b', vibra: 1, cable: true, hasta: [0.275, -0.9, 0.7] },
}, (o) => {
  const p = new Pieza('vecino_taladro');
  const AM = o.color, NE = '#2b2a35', GR = '#c3cad6';
  const c = p.parte('cuerpo', { en: [0, 0, 0] });
  // motor (carcasa amarilla) y tapa trasera
  c.cilindro({ radio: 0.054, alto: 0.25, lados: 14, centro: true, gira: [0, 0, 90], en: [-0.01, 0.16, 0], color: AM });
  c.cilindro({ radio: 0.057, alto: 0.045, lados: 14, centro: true, gira: [0, 0, 90], en: [-0.155, 0.16, 0], color: NE });
  for (const x of [-0.07, -0.045, -0.02]) c.caja({ tam: [0.012, 0.012, 0.116], centro: true, en: [x, 0.213, 0], color: NE, funde: true });
  // mandril y broca
  c.cilindro({ radio: 0.038, alto: 0.05, lados: 12, centro: true, gira: [0, 0, 90], en: [0.14, 0.16, 0], color: NE });
  c.cilindro({ radio: 0.04, alto: 0.025, lados: 12, centro: true, gira: [0, 0, 90], en: [0.115, 0.16, 0], color: GR });
  c.cilindro({ radio: 0.0115, alto: 0.2, lados: 8, centro: true, gira: [0, 0, 90], en: [0.265, 0.16, 0], color: GR });
  for (const x of [0.2, 0.235, 0.27, 0.305]) c.cilindro({ radio: 0.0145, alto: 0.01, lados: 8, centro: true, gira: [0, 0, 90], en: [x, 0.16, 0], color: tono(GR, 0.68), funde: true });
  c.cilindro({ radio: 0.0115, radio2: 0.001, alto: 0.03, lados: 8, centro: true, gira: [0, 0, -90], en: [0.34, 0.16, 0], color: GR, funde: true });
  // empuñadura: goma negra con tira amarilla, gatillo rojo y base
  c.caja({ tam: [0.068, 0.21, 0.078], centro: true, gira: [0, 0, 9], en: [-0.012, 0, 0], color: NE });
  c.caja({ tam: [0.07, 0.04, 0.08], centro: true, gira: [0, 0, 9], en: [-0.012, 0.02, 0], color: AM });
  c.caja({ tam: [0.024, 0.055, 0.03], centro: true, en: [0.03, 0.065, 0], color: '#d62f2f' });
  c.caja({ tam: [0.15, 0.05, 0.09], centro: true, en: [-0.03, -0.125, 0], color: tono(AM, 0.95) });
  if (o.cable) {
    const h = o.hasta, k = p.parte('cable', { en: [0, 0, 0] });
    k.tubo({
      puntos: [[-0.03, -0.15, 0], [-0.065, -0.3, 0.03], [h[0] * 0.15 - 0.05, h[1] * 0.5, h[2] * 0.3], [h[0] * 0.6, h[1] * 0.85, h[2] * 0.75], [h[0], h[1], h[2]]],
      radio: 0.009, lados: 6, color: '#1c1b24',
    });
    k.caja({ tam: [0.035, 0.05, 0.04], centro: true, en: [h[0] - 0.012, h[1] + 0.02, h[2]], color: '#f1efe8' });
  }
  p.anima((t, g) => {
    const v = o.vibra, k = g.userData.partes.cuerpo;
    k.position.set(Math.sin(t * 113) * 0.0035 * v, Math.sin(t * 97 + 1) * 0.003 * v, Math.sin(t * 79 + 2) * 0.002 * v);
    k.rotation.z = Math.sin(t * 71) * 0.006 * v;
  });
  return p.fin();
});
