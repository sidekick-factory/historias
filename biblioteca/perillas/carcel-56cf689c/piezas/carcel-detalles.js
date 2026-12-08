// Detalles de la celda: vigas del techo (a lo ancho, en y = `alto`), cadena con bola de hierro y grilletes en la pared del
// fondo, y el haz de luna en el suelo (ventana de 4 cristales proyectada, emite poco). Una sola pieza, sin partes móviles.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('carcel_detalles', { mundo: 'comun', desc: 'Vigas de techo (ancho x fondo de la sala), cadena con bola y grilletes de pared, haz de luna en el suelo.', op: { ancho: 3.8, fondo: 5, alto: 2.8, vigas: 3 } }, (o) => {
  const p = new Pieza('carcel_detalles');
  for (let i = 0; i < o.vigas; i++) {
    const z = -o.fondo / 2 + 0.6 + (i * (o.fondo - 1.2)) / (o.vigas - 1);
    p.caja({ tam: [o.ancho, 0.16, 0.18], en: [0, o.alto - 0.16, z], color: '#7a4f2b' });
  }
  // grilletes en la pared del fondo (z = -fondo/2)
  const zf = -o.fondo / 2 + 0.04;
  for (const x of [0.2, 0.55]) p.cilindro({ radio: 0.09, radio2: 0.09, alto: 0.05, gira: [90, 0, 0], en: [x, 1.0, zf], color: '#8d94c0', lados: 12 });
  p.tubo({ puntos: [[0.2, 0.98, zf + 0.04], [0.28, 0.7, zf + 0.06], [0.45, 0.68, zf + 0.06], [0.55, 0.98, zf + 0.04]], radio: 0.018, color: '#8d94c0' });
  // bola con cadena en el suelo, junto al catre
  p.esfera({ radio: 0.17, en: [-0.2, 0.17, -1.6], color: '#4a4f78' });
  p.tubo({ puntos: [[-0.2, 0.1, -1.75], [-0.45, 0.03, -1.95], [-0.62, 0.03, -2.2]], radio: 0.02, color: '#8d94c0' });
  // haz de luna: la ventana (x = -0.75) proyectada en el suelo, deslizada hacia +x y +z
  const cx = -0.45, cz = -1.0;
  for (const dx of [-0.17, 0.17]) for (const dz of [-0.3, 0.3]) {
    p.caja({ tam: [0.29, 0.012, 0.5], en: [cx + dx + dz * 0.5, 0.012, cz + dz], color: '#b9d3ff', emite: '#b9d3ff', fuerza: 0.55, tinta: false, sombra: false });
  }
  return p.fin();
});
