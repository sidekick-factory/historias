// Desorden del suelo: bolas de papel arrugado, latas de refresco (de pie y tumbadas) y un calcetín. Repartido en una zona
// de `ancho` × `fondo` m centrada en `en`, apoyado en y = 0. Cambia con `semilla`.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto-basura', {
  mundo: 'comun',
  desc: 'Bolas de papel, latas y un calcetín tirados por el suelo (zona ancho × fondo).',
  op: { ancho: 1.2, fondo: 0.8, bolas: 6, latas: 3, semilla: 1 },
}, (o) => {
  const p = new Pieza('cuarto-basura');
  let s = o.semilla * 7 + 3;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const sitio = () => [(r() - 0.5) * o.ancho, (r() - 0.5) * o.fondo];
  for (let i = 0; i < o.bolas; i++) {
    const [x, z] = sitio(), rad = 0.045 + r() * 0.03;
    p.esfera({ radio: rad, lados: 7, plana: true, en: [x, rad * 0.85, z], escala: [1, 0.85, 1.1], color: i % 3 ? '#f4f1e6' : '#fff3a8' });
  }
  const colLata = ['#e23b3b', '#2fa866', '#2456c8', '#ff8a1f'];
  for (let i = 0; i < o.latas; i++) {
    const [x, z] = sitio(), c = colLata[i % colLata.length];
    if (i % 2) p.cilindro({ radio: 0.033, alto: 0.12, lados: 12, en: [x, 0.033, z], centro: true, gira: [90, r() * 180, 0], color: c });
    else {
      p.cilindro({ radio: 0.033, alto: 0.12, lados: 12, en: [x, 0, z], color: c });
      p.cilindro({ radio: 0.03, alto: 0.006, lados: 12, en: [x, 0.12, z], color: '#c9ced8', funde: true });
    }
  }
  const [x, z] = sitio();
  p.caja({ tam: [0.1, 0.03, 0.26], en: [x, 0, z], gira: [0, 35, 0], color: '#ffffff' });
  p.caja({ tam: [0.1, 0.031, 0.06], en: [x + 0.075, 0, z - 0.1], gira: [0, 35, 0], color: '#e23b3b', funde: true });
  return p.fin();
});
