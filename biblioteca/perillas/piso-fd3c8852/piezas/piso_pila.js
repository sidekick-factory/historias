// Pila de facturas y contratos apilados y torcidos (id 'pila'). `alto` m de pila; la historia puede estirarla con escala.y.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_pila', {
  mundo: 'comun',
  desc: 'Pila de papeles apilados y torcidos (0,45 m de base) con alguna carpeta de color y sellos rojos en el canto. `alto` m de pila (por defecto 0,9). Apoyada en y = 0 o sobre una mesa; la historia la puede estirar con escala.y.',
  op: { alto: 0.9, ancho: 0.46, semilla: 1 },
}, (o) => {
  const p = new Pieza('piso_pila');
  let s = o.semilla * 7919 + 13;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const grosor = 0.045;
  const n = Math.max(2, Math.round(o.alto / grosor));
  const tonos = ['#f4efe0', '#ece5cf', '#fbf7ea', '#e4dcc3'];
  const carpetas = ['#e8b84a', '#6fa8e6', '#e5675c', '#7bc47f'];
  let y = 0;
  for (let i = 0; i < n; i++) {
    const carpeta = i % 6 === 3;
    const w = o.ancho * (0.96 + r() * 0.1), d = o.ancho * 1.38 * (0.96 + r() * 0.08);
    const dx = (r() - 0.5) * 0.06, dz = (r() - 0.5) * 0.06;
    const color = carpeta ? carpetas[Math.floor(r() * carpetas.length)] : tonos[Math.floor(r() * tonos.length)];
    p.caja({ tam: [w, grosor * (carpeta ? 0.8 : 1), d], en: [dx, y, dz], gira: [0, (r() - 0.5) * 16, 0], color });
    if (i % 4 === 1) p.caja({ tam: [0.1, grosor * 0.5, 0.012], en: [dx + w * 0.22, y + grosor * 0.2, dz + d / 2 + 0.002], gira: [0, 0, 0], color: '#d62f2f', funde: true, tinta: false });
    y += grosor * 0.98;
  }
  // hoja de arriba, medio caída
  p.caja({ tam: [o.ancho * 0.8, 0.008, o.ancho * 1.1], en: [0.03, y, 0.02], gira: [0, 24, 3], color: '#ffffff' });
  p.cilindro({ radio: 0.03, alto: 0.012, lados: 10, en: [0.1, y + 0.008, 0.12], color: '#d62f2f' });
  return p.fin();
});
