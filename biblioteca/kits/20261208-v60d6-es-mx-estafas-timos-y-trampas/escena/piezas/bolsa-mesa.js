// Plató bolsa: mesa de operador con sus teléfonos, papeles y un pincho de órdenes (1,6 × 0,8 m; tablero a 0,8).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './bolsa-telefono.js';

registrar('bolsa-mesa', { mundo: 'bolsa', desc: 'Mesa de operador del parqué (1,6 × 0,8 m, tablero a 0,8) con faldón de madera, 2-3 teléfonos de disco, montones de papeletas y un pincho de órdenes. El frente mira a +Z.', op: { largo: 1.6, color: '#8a5a34', tablero: '#3f6b4f', telefonos: 3, semilla: 1 } }, (o) => {
  const p = new Pieza('bolsa-mesa');
  const L = o.largo, F = 0.8, H = 0.8;
  p.caja({ tam: [L, H - 0.05, F - 0.1], en: [0, 0, -0.03], color: o.color });                      // faldón macizo
  p.caja({ tam: [L - 0.2, 0.5, 0.02], en: [0, 0.12, F / 2 - 0.08 + 0.011], color: '#a97646', funde: true });   // panel delantero
  p.caja({ tam: [L + 0.08, 0.05, F + 0.04], en: [0, H - 0.05, 0], color: o.tablero });            // tablero de linóleo
  p.caja({ tam: [L + 0.1, 0.02, F + 0.06], en: [0, H - 0.06, 0], color: '#c9ced8', funde: true });  // canto cromado
  let r = o.semilla * 7.3;
  const az = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  for (let i = 0; i < o.telefonos; i++) {
    const x = -L / 2 + 0.3 + i * ((L - 0.6) / Math.max(1, o.telefonos - 1));
    p.pon(hacer('bolsa-telefono', { color: i === 1 ? '#c0392b' : '#1d1f2b' }), { en: [x, H, -0.12], gira: (az() - 0.5) * 30 });
  }
  for (let i = 0; i < 4; i++) {
    const n = 2 + Math.floor(az() * 4);
    for (let k = 0; k < n; k++) p.caja({ tam: [0.21, 0.004, 0.28], en: [-L / 2 + 0.25 + i * 0.38 + (az() - 0.5) * 0.06, H + 0.001 + k * 0.005, 0.2 + (az() - 0.5) * 0.06], gira: (az() - 0.5) * 40, color: ['#fffaf0', '#fff1a8', '#ffd0d8', '#d6f0ff'][k % 4], tinta: k === n - 1 });
  }
  // pincho de órdenes
  p.cilindro({ radio: 0.05, alto: 0.02, lados: 10, en: [L / 2 - 0.15, H, 0.25], color: '#2f3340' });
  p.cilindro({ radio: 0.005, alto: 0.2, lados: 5, en: [L / 2 - 0.15, H + 0.02, 0.25], color: '#c9ced8' });
  for (let k = 0; k < 5; k++) p.caja({ tam: [0.12, 0.003, 0.09], en: [L / 2 - 0.15, H + 0.03 + k * 0.025, 0.25], gira: k * 33, color: k % 2 ? '#fffaf0' : '#fff1a8', tinta: false });
  return p.fin();
});
