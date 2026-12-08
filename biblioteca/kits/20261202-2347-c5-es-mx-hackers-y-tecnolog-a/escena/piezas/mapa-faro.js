// Plató mapa: faro de rayas rojas y blancas (≈10 m) con galería y linterna que emite (luz puntual opcional).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mapa_faro', { mundo: 'comun', desc: 'Faro de costa de rayas (≈10 m) sobre zócalo de piedra, con galería y linterna que emite. Luz opcional.',
  op: { alto: 8, color: '#e8392f', color2: '#fff6dc', luz: true, fuerza: 2, alcance: 10 } }, (o) => {
  const p = new Pieza('mapa_faro', { tinta: 'edificio' });
  const H = o.alto, R0 = 1.15, R1 = 0.75, n = 5;
  p.cilindro({ radio: 1.6, radio2: 1.45, alto: 0.7, lados: 10, plana: true, color: '#a9a3b4' });
  for (let i = 0; i < n; i++) {
    const a = i / n, b = (i + 1) / n;
    p.cilindro({ radio: R0 + (R1 - R0) * a, radio2: R0 + (R1 - R0) * b, alto: H / n, lados: 16, en: [0, 0.7 + a * H, 0], color: i % 2 ? o.color2 : o.color, funde: i > 0 });
  }
  const y = 0.7 + H;
  p.cilindro({ radio: 1.1, alto: 0.18, lados: 16, en: [0, y, 0], color: '#2f3340' });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.caja({ tam: [0.05, 0.55, 0.05], en: [Math.sin(a) * 1.02, y + 0.18, Math.cos(a) * 1.02], color: '#2f3340' }); }
  p.cilindro({ radio: 1.06, alto: 0.06, lados: 16, en: [0, y + 0.72, 0], color: '#2f3340', funde: true });
  p.cilindro({ radio: 0.55, alto: 1.0, lados: 10, en: [0, y + 0.18, 0], color: '#ffe9a0', emite: '#ffe08a', fuerza: 2.4 });
  p.cilindro({ radio: 0.75, radio2: 0.05, alto: 0.8, lados: 10, en: [0, y + 1.18, 0], color: o.color });
  p.caja({ tam: [0.7, 1.3, 0.1], en: [0, 0.7, R0 - 0.02], color: '#3d4660' });   // puerta
  if (o.luz) p.luz({ en: [0, y + 0.7, 0.9], color: '#ffe08a', fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
