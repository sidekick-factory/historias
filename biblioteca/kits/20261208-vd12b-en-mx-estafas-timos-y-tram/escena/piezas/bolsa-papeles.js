// Plató bolsa: papeletas de órdenes tiradas por el suelo del parqué (un corro de ~1,2 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bolsa-papeles', { mundo: 'bolsa', desc: 'Corro de papeletas tiradas en el suelo (~1,2 m), pegadas a 1-2 cm, algunas arrugadas en bola.', op: { n: 9, radio: 0.6, semilla: 1 } }, (o) => {
  const p = new Pieza('bolsa-papeles');
  let r = o.semilla * 13.7 + 1;
  const az = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
  const cols = ['#fffaf0', '#fff1a8', '#ffd0d8', '#d6f0ff', '#ffffff'];
  for (let i = 0; i < o.n; i++) {
    const a = az() * Math.PI * 2, d = Math.sqrt(az()) * o.radio;
    p.caja({ tam: [0.18 + az() * 0.08, 0.004, 0.24 + az() * 0.08], en: [Math.cos(a) * d, 0.012 + i * 0.0015, Math.sin(a) * d], gira: [0, az() * 180, 0], color: cols[i % cols.length], sombra: false });
  }
  for (let i = 0; i < 3; i++) { const a = az() * Math.PI * 2, d = az() * o.radio; p.esfera({ radio: 0.06, lados: 7, en: [Math.cos(a) * d, 0.055, Math.sin(a) * d], color: cols[i], plana: true }); }
  return p.fin();
});
