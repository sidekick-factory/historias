// marco-heno — pieza compartida (Dorchester, Massachusetts, 1776): un «chandelier» de Putnam, marco de vigas de madera
// relleno de fajinas (haces de ramas) y heno. 3 m de ancho × 2,2 m de alto × 1 m de fondo, apoyado en y = 0, mira a +Z.
// Se usa en loma (m1…m6), taller (marco_a…c), puerto (el fuerte lejano, con `escala`) y camino.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

registrar('marco-heno', { mundo: 'comun', desc: 'Marco de madera (chandelier) relleno de fajinas y heno: 3 × 2,2 × 1 m. `relleno`: 0..1 (cuánto relleno lleva; 0 = solo la armazón).', op: { ancho: 3, alto: 2.2, fondo: 1, relleno: 1, semilla: 1 } }, (o) => {
  const p = new Pieza('marco-heno');
  const W = o.ancho, H = o.alto, D = o.fondo, r = azar(o.semilla + 11);
  const MAD = '#9a6a3a', MAD2 = '#7a4f2a', HENO = '#e6c25a', RAMA = '#8b6a3e';
  // armazón: cuatro postes y travesaños
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.16, H, 0.16], en: [sx * (W / 2 - 0.08), 0, sz * (D / 2 - 0.08)], color: MAD });
  for (const y of [0.1, H * 0.5, H - 0.16]) {
    for (const sz of [-1, 1]) p.caja({ tam: [W, 0.14, 0.12], en: [0, y, sz * (D / 2 - 0.08)], textura: tex.madera({ color: MAD2 }) });
    for (const sx of [-1, 1]) p.caja({ tam: [0.12, 0.14, D], en: [sx * (W / 2 - 0.08), y, 0], color: MAD2 });
  }
  // aspa para que se lea como armazón de ingeniería
  p.caja({ tam: [0.1, Math.hypot(W, H) * 0.85, 0.08], centro: true, en: [0, H / 2, D / 2 - 0.03], gira: [0, 0, (Math.atan2(H, W) * 180) / Math.PI], color: MAD });
  // relleno: fajinas (cilindros tumbados) y heno encima
  if (o.relleno > 0) {
    const filas = Math.max(1, Math.round((H - 0.3) / 0.26 * o.relleno));
    for (let i = 0; i < filas; i++) {
      const y = 0.22 + i * 0.26, par = i % 2 ? 0.07 : -0.07;
      p.cilindro({ radio: 0.13, alto: W - 0.32, lados: 8, centro: true, en: [par * 0.2, y, 0.16], gira: [0, 0, 90], color: tono(i % 3 === 0 ? RAMA : HENO, r.entre(0.92, 1.06)), plana: true });
      p.cilindro({ radio: 0.13, alto: W - 0.32, lados: 8, centro: true, en: [-par * 0.2, y, -0.16], gira: [0, 0, 90], color: tono(i % 2 === 0 ? HENO : RAMA, r.entre(0.92, 1.06)), plana: true });
    }
    // greña de heno que sobresale arriba
    for (let k = 0; k < 7; k++) p.cilindro({ radio: 0.2, radio2: 0.02, alto: 0.55, lados: 5, en: [-W / 2 + 0.4 + k * ((W - 0.8) / 6), H - 0.3, r.entre(-0.2, 0.2)], color: tono(HENO, r.entre(0.95, 1.1)), funde: true });
  }
  return p.fin();
});
