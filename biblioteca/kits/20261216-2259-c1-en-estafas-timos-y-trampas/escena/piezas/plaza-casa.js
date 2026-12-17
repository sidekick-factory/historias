// Casa de ladrillo de ciudad (Nueva York, hacia 1849): fachada con ventanas de marco claro, escalinata con barandilla,
// puerta con montante, cornisa y chimeneas. Mira a +Z. Algunas ventanas con luz de gas (encendidas = proporción).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('plaza_casa', { mundo: 'comun', desc: 'Casa de ladrillo de 1849 (4,6 × 7 m, 4 pisos) con escalinata, ventanas con marco, cornisa y chimeneas. Mira a +Z.',
  op: { ancho: 4.6, fondo: 7, pisos: 4, altoPiso: 2.9, color: '#b4533a', marco: '#f1e6cc', puerta: '#2f4a7a', encendidas: 0.3, escalinata: true, semilla: 1 } }, (o) => {
  const p = new Pieza('plaza_casa', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, D = o.fondo, ph = o.altoPiso, bajo = 0.9, H = bajo + o.pisos * ph;
  const zf = D / 2;
  p.caja({ tam: [W, bajo, D], color: tono('#8b8579', 0.95) });                                    // zócalo de piedra
  p.caja({ tam: [W, o.pisos * ph, D], en: [0, bajo, 0], textura: tex.ladrillo({ color: o.color, metros: 1.6 }) });
  p.caja({ tam: [W + 0.1, 0.12, D + 0.1], en: [0, bajo - 0.06, 0], color: '#a9a396' });
  // cornisa y antepecho
  p.caja({ tam: [W + 0.4, 0.25, D + 0.4], en: [0, H, 0], color: o.marco });
  p.caja({ tam: [W + 0.2, 0.18, D + 0.2], en: [0, H + 0.25, 0], color: tono(o.marco, 0.9) });
  p.caja({ tam: [W - 0.4, 0.5, D - 0.4], en: [0, H + 0.43, 0], color: tono(o.color, 0.7) });
  // chimeneas
  for (const sx of [-1, 1]) { p.caja({ tam: [0.7, 1.4, 0.7], en: [sx * W * 0.3, H + 0.5, -D * 0.2], color: tono(o.color, 0.82) }); p.caja({ tam: [0.85, 0.15, 0.85], en: [sx * W * 0.3, H + 1.9, -D * 0.2], color: '#6d6a72' }); }
  // ventanas: 3 vanos por piso
  const xs = [-W / 3, 0, W / 3], vw = Math.min(0.95, W / 5), vh = ph * 0.52;
  for (let f = 0; f < o.pisos; f++) {
    for (let b = 0; b < 3; b++) {
      if (f === 0 && b === 1) continue;                                   // ahí va la puerta
      const y = bajo + f * ph + ph * 0.24 + (f === 0 ? 0.0 : 0);
      const x = xs[b];
      p.caja({ tam: [vw + 0.24, vh + 0.24, 0.08], en: [x, y - 0.12, zf], color: o.marco });
      const lit = r() < o.encendidas;
      if (lit) p.plano({ tam: [vw, vh], en: [x, y + vh / 2 - 0.12, zf + 0.045], emite: '#ffd27a', fuerza: r.entre(1.3, 1.8), sombra: false, tinta: false });
      else p.plano({ tam: [vw, vh], en: [x, y + vh / 2 - 0.12, zf + 0.045], color: '#5b6fa6', sombra: false, tinta: false });
      p.caja({ tam: [0.05, vh, 0.03], en: [x, y - 0.12, zf + 0.05], color: o.marco, funde: true, tinta: false });
      p.caja({ tam: [vw, 0.05, 0.03], en: [x, y + vh / 2 - 0.12, zf + 0.05], color: o.marco, funde: true, tinta: false });
      p.caja({ tam: [vw + 0.5, 0.14, 0.2], en: [x, y + vh + 0.1, zf], color: tono(o.marco, 0.92) });       // dintel
      p.caja({ tam: [vw + 0.35, 0.09, 0.22], en: [x, y - 0.2, zf], color: tono(o.marco, 0.85) });         // alféizar
    }
  }
  // puerta, montante y escalinata
  const sh = o.escalinata ? 0.9 : 0;
  p.caja({ tam: [1.25, 2.35, 0.1], en: [0, bajo, zf], color: o.marco });
  p.caja({ tam: [0.95, 1.9, 0.1], en: [0, bajo, zf + 0.04], color: o.puerta });
  p.caja({ tam: [0.95, 0.35, 0.1], en: [0, bajo + 1.95, zf + 0.04], emite: '#ffd27a', fuerza: 1.2, sombra: false });
  p.caja({ tam: [0.08, 0.08, 0.06], en: [0.32, bajo + 0.95, zf + 0.12], color: '#f2c230', funde: true, tinta: false });
  p.caja({ tam: [1.7, 0.14, 0.35], en: [0, bajo + 2.4, zf + 0.1], color: tono(o.marco, 0.9) });
  if (o.escalinata) {
    for (let i = 0; i < 4; i++) p.caja({ tam: [1.6, 0.2, 0.34], en: [0, i * 0.22, zf + 0.9 - i * 0.3], color: '#b5afa2' });
    for (const sx of [-1, 1]) { p.caja({ tam: [0.05, 0.9, 0.05], en: [sx * 0.85, 0.2, zf + 1.0], color: '#25252d' }); p.tubo({ puntos: [[sx * 0.85, 1.0, zf + 1.0], [sx * 0.85, 1.05, zf + 0.15]], radio: 0.025, lados: 5, curva: false, color: '#25252d', funde: true }); }
  }
  return p.fin();
});
