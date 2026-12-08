import { Pieza, registrar, hacer } from '../motor/src/motor.js';

// Hucha de cerdito del kit con la moneda como parte suelta (`partes.moneda`): en reposo asoma de la ranura; con
// alFotograma se baja (position.y negativo) para que "entre". Mira a +X.
registrar('fbi_hucha', {
  mundo: 'comun',
  desc: 'Hucha de cerdito (0,42 m) con moneda suelta partes.moneda (pivote en la ranura). Mira a +X.',
  op: { color: '#f58fb0', tam: 0.42 },
}, (o) => {
  const p = new Pieza('fbi_hucha');
  const s = o.tam, r = s * 0.36, yc = s * 0.2 + r * 0.82;
  p.pon(hacer('hucha', { color: o.color, tam: s, moneda: false }));
  const m = p.parte('moneda', { en: [-s * 0.02, yc + r * 0.975, 0] });
  m.cilindro({ radio: s * 0.12, alto: 0.014, lados: 16, gira: [90, 0, 0], centro: true, en: [0, s * 0.06, 0], color: '#f6c32c', emite: '#f6c32c', fuerza: 0.3 });
  m.cilindro({ radio: s * 0.08, alto: 0.018, lados: 12, gira: [90, 0, 0], centro: true, en: [0, s * 0.06, 0], color: '#d99a14', tinta: false });
  return p.fin();
});
