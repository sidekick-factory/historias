// Pieza del plató «monasterio»: pergamino medio desenrollado para una mesa. Origen = centro de la base (en la mesa).
// Opciones: largo 0.5, ancho 0.3, papel '#f1dfae'. Mira a +Z (se lee de frente).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('monasterio_rollo', {
  mundo: 'comun',
  desc: 'Pergamino desenrollado sobre la mesa, con sus dos rodillos de madera y unas líneas de escritura.',
  op: { largo: 0.5, ancho: 0.3, papel: '#f1dfae' },
}, (o) => {
  const p = new Pieza('monasterio_rollo');
  const L = o.largo, A = o.ancho;
  p.caja({ tam: [L, 0.012, A], en: [0, 0.0, 0], color: o.papel });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.035, alto: A + 0.05, centro: true, gira: [90, 0, 0], en: [s * (L / 2 + 0.02), 0.035, 0], lados: 10, color: '#e6cf94' });
    p.cilindro({ radio: 0.014, alto: A + 0.12, centro: true, gira: [90, 0, 0], en: [s * (L / 2 + 0.02), 0.035, 0], lados: 6, color: '#6b3a1c', funde: true });
  }
  for (let i = 0; i < 5; i++) p.caja({ tam: [L * (0.8 - (i % 3) * 0.1), 0.004, 0.012], en: [-0.01 * (i % 2), 0.013, -A * 0.34 + i * A * 0.17], color: '#5a2a1a', sombra: false, funde: true });
  return p.fin();
});
