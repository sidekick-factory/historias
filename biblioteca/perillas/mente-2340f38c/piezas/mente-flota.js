import { Pieza, registrar } from '../motor/src/motor.js';

// Pensamiento flotante: moneda o burbuja con un símbolo que se mece sola.
registrar('mente_flota', { mundo: 'comun', desc: 'Moneda con símbolo que flota y se mece.', op: { y: 3, simbolo: '$', color: '#f6c32c', fondo: '#d99a12', radio: 0.4, fase: 0 } }, (o) => {
  const p = new Pieza('mente_flota');
  const c = p.parte('cuerpo', { en: [0, o.y, 0] });
  c.cilindro({ radio: o.radio, alto: 0.08, lados: 24, gira: [90, 0, 0], centro: true, color: o.color, emite: o.color, fuerza: 0.5 });
  c.cartel({ tam: [o.radio * 1.35, o.radio * 1.35], texto: o.simbolo, fondo: o.fondo, colorTexto: '#fff6a8', en: [0, 0, 0.06], forma: 'redondo' });
  p.anima((t, g) => {
    const k = g.userData.partes.cuerpo;
    k.position.y = o.y + Math.sin(t * 1.1 + o.fase) * 0.12;
    k.rotation.y = Math.sin(t * 0.7 + o.fase) * 0.35;
  });
  return p.fin();
});
