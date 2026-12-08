// Plató «colina»: el reflejo de la luna en el agua (rayitas que brillan), una franja hacia la cámara. Ponla a ras del agua.
//   ['colina-reflejo', { en: [x, yAgua + 0.02, zCerca], largo: 26, ancho: 5 }]   la franja va de z = en.z hacia -Z `largo` m.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('colina-reflejo', { mundo: 'naturaleza', desc: 'Reflejo de la luna en el agua: rayas horizontales que brillan, en una franja de `largo` (hacia -Z) por `ancho`.', op: { largo: 26, ancho: 5, n: 70, color: '#dfe6ff', fuerza: 0.95, semilla: 3 } }, (o) => {
  const p = new Pieza('colina-reflejo');
  let s = o.semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < o.n; i++) {
    const k = Math.sqrt(r()), z = -k * o.largo, w = o.ancho * (0.55 + 0.45 * k);
    const x = (r() - 0.5) * w, l = (0.3 + r() * 0.9) * (1 - 0.3 * k);
    p.plano({ suelo: true, tam: [l, 0.05 + 0.05 * (1 - k)], en: [x, 0, z], color: o.color, emite: o.color, fuerza: o.fuerza, tinta: false, sombra: false });
  }
  return p.fin();
});
