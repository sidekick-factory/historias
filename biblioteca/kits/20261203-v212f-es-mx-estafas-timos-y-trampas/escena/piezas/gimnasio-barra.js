// Barra olímpica con discos grandes: la que el madrugador levanta sobre la cabeza.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_barra', {
  mundo: 'comun',
  desc: 'Barra olímpica de 1,7 m (de dibujos: un poco más corta que la real, para que quepa en un plano medio) a lo largo de X con `discos` discos grandes por lado. El ORIGEN es el centro de la barra (no se apoya en el suelo: se pone a la altura de las manos). partes.barra lleva todo (para subirla o inclinarla).',
  op: { largo: 1.7, discos: 3, radio: 0.25, color: '#2a64d6', color2: '#f2c230', acero: '#cfd4de' },
}, (o) => {
  const p = new Pieza('gimnasio_barra');
  const b = p.parte('barra', { en: [0, 0, 0] });
  const L = o.largo / 2, X = [0, 0, 90];
  b.cilindro({ radio: 0.02, alto: 1.04, centro: true, gira: X, color: o.acero, lados: 10 });
  for (const s of [-1, 1]) {
    b.cilindro({ radio: 0.05, alto: 0.04, centro: true, gira: X, en: [s * 0.53, 0, 0], color: '#3a3d4a', lados: 12 });
    b.cilindro({ radio: 0.03, alto: L - 0.53, centro: true, gira: X, en: [s * (0.53 + (L - 0.53) / 2), 0, 0], color: o.acero, lados: 10 });
    let x = 0.56;
    for (let i = 0; i < o.discos; i++) {
      const ult = i === o.discos - 1 && o.discos > 1, r = ult ? o.radio * 0.86 : o.radio, g = 0.075;
      b.cilindro({ radio: r, alto: g, centro: true, gira: X, en: [s * (x + g / 2), 0, 0], color: ult ? o.color2 : o.color, lados: 30 });
      b.cilindro({ radio: r * 0.3, alto: g + 0.006, centro: true, gira: X, en: [s * (x + g / 2), 0, 0], color: '#e6e9ef', lados: 16 });
      x += g + 0.006;
    }
    b.cilindro({ radio: 0.05, alto: 0.035, centro: true, gira: X, en: [s * (x + 0.02), 0, 0], color: '#e23b3b', lados: 12 });
  }
  return p.fin();
});
