import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Bandera tricolor francesa (azul, blanca, roja en vertical) en asta clavada en el suelo; ondea un poco.
registrar('campo_bandera', { mundo: 'comun', desc: 'Bandera tricolor en asta de 4,2 m; la tela mira a +Z y ondea (partes.tela).', op: { alto: 4.2, ancho: 1.8, largo: 1.2 } }, (o) => {
  const p = new Pieza('campo_bandera');
  p.cilindro({ radio: 0.045, alto: o.alto, lados: 8, color: '#5b3a29' });
  p.esfera({ radio: 0.09, en: [0, o.alto + 0.04, 0], lados: 8, color: '#f2c230' });
  const tela = p.parte('tela', { en: [0.04, o.alto - 0.1, 0.02] });
  const cols = ['#2447b5', '#f4f1e8', '#d6332f'];
  const w = o.ancho / 3;
  cols.forEach((c, i) => tela.caja({ tam: [w, o.largo, 0.03], en: [w * i + w / 2, -o.largo / 2, 0], color: c, centro: false }));
  p.anima((t, g) => { const pt = g.userData.partes.tela; if (pt) { pt.rotation.y = Math.sin(t * 1.7) * 0.12; pt.rotation.z = Math.sin(t * 1.1) * 0.015; } });
  return p.fin();
});
