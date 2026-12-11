import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const tricolor = () => texturaPropia('colina_tricolor', null, [384, 256], (g, w, h) => {
  const franjas = ['#1f3c9e', '#f6f3ea', '#d3262e'];
  franjas.forEach((c, i) => { g.fillStyle = c; g.fillRect((i * w) / 3, 0, w / 3 + 1, h); });
  // pliegues de tela
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'; g.fillRect((i * w) / 6 + w / 24, 0, w / 12, h); }
});

registrar('colina_bandera', {
  mundo: 'comun',
  desc: 'Bandera tricolor francesa (azul, blanco y rojo) en un mástil de 4,3 m con bola dorada; la tela ondea un poco (partes.tela). Mira a +Z, se clava en el suelo.',
  op: { alto: 4.3, ancho: 1.8, largo: 1.2 },
}, (o) => {
  const p = new Pieza('colina_bandera');
  p.cilindro({ radio: 0.055, radio2: 0.045, alto: o.alto, lados: 8, color: '#6b4a2c' });
  p.esfera({ radio: 0.12, en: [0, o.alto + 0.08, 0], lados: 10, color: '#f2c230' });
  p.cilindro({ radio: 0.03, alto: o.ancho + 0.1, centro: true, en: [o.ancho / 2, o.alto - 0.1, 0], gira: [0, 0, 90], lados: 6, color: '#6b4a2c' });
  const tela = p.parte('tela', { en: [0, 0, 0.02] });
  tela.plano({ tam: [o.ancho, o.largo], en: [o.ancho / 2 + 0.05, o.alto - 0.12 - o.largo / 2, 0], textura: tricolor(), dobleCara: true, alfa: 0.5 });
  p.anima((t, g) => { g.userData.partes.tela.rotation.y = Math.sin(t * 2.1) * 0.12; });
  return p.fin();
});
