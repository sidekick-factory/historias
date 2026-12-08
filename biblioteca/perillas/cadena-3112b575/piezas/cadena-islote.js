// Plató «cadena»: islote de roca con plataforma de sillares para una torre y el noray de hierro donde se amarra la cadena.
//   ['cadena_islote', { en: [-19.5, 0, -2], radio: 4, lado: 1 }]   lado: 1 = la cadena sale hacia +X, -1 hacia −X.
// La plataforma queda a y = 0,7 (ahí se pone la torre).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('cadena_islote', { mundo: 'medieval', desc: 'Islote de rocas con plataforma de sillares (arriba a 0,7 m) y noray para la cadena.', op: { radio: 4, lado: 1, color: '#9b8f86', piedra: '#cdbb98', semilla: 3 } }, (o) => {
  const p = new Pieza('cadena_islote', { tinta: 'edificio' });
  const R = o.radio;
  let s = o.semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  // rocas alrededor
  const n = 13;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.3;
    const d = R * (0.78 + r() * 0.25), t = 1.3 + r() * 1.3;
    p.esfera({ radio: t, lados: 7, plana: true, en: [Math.cos(a) * d, -0.25, Math.sin(a) * d], escala: [1.2, 0.55 + r() * 0.35, 1], gira: [r() * 20, r() * 360, r() * 20], color: i % 3 ? o.color : '#857b74' });
  }
  // plataforma
  p.cilindro({ radio: R * 0.82, alto: 1.1, en: [0, -0.4, 0], lados: 22, textura: tex.sillares({ color: o.piedra, metros: 1.8 }) });
  p.cilindro({ radio: R * 0.85, alto: 0.12, en: [0, 0.62, 0], lados: 22, color: '#e2d3b4', funde: true });
  // noray: bloque de piedra con argolla de hierro mirando a la cadena
  const x = o.lado * (R * 0.66);
  p.caja({ tam: [0.9, 0.8, 1.1], en: [x, 0.7, -0], textura: tex.sillares({ color: '#bcae92', metros: 1 }) });
  p.tubo({ puntos: Array.from({ length: 10 }, (_, j) => [0, Math.sin(j / 10 * Math.PI * 2) * 0.32, Math.cos(j / 10 * Math.PI * 2) * 0.32]), cerrado: true, radio: 0.08, lados: 6, en: [x + o.lado * 0.5, 0.55, 0], color: '#4a4a60', tramos: 24 });
  return p.fin();
});
