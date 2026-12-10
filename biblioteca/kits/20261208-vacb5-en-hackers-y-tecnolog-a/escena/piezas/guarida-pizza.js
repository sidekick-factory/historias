// Cajas de pizza de la guarida: pilas cerradas y una abierta con su pizza a medias.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('guarida_pizza', { mundo: 'actual', desc: 'Pila de n cajas de pizza (lado 0,36 m). `abierta: true` pone encima una abierta con pizza de pepperoni y la tapa levantada.', op: { n: 3, abierta: false, semilla: 1, color: '#e9d3a2' } }, (o) => {
  const p = new Pieza('guarida_pizza');
  let y = 0;
  for (let i = 0; i < o.n; i++) {
    const gi = ((o.semilla * 7 + i * 13) % 17 - 8) * 1.2;
    p.caja({ tam: [0.36, 0.045, 0.36], en: [((i * 5 + o.semilla) % 3 - 1) * 0.006, y, 0], gira: [0, gi, 0], color: i % 2 ? '#dcc592' : o.color });
    y += 0.047;
    if (i === o.n - 1 && !o.abierta) p.cartel({ tam: [0.28, 0.1], texto: 'PIZZA', fondo: '#c3202b', colorTexto: '#ffe14d', en: [0, y + 0.002, 0], gira: [-90, gi, 0] });
  }
  if (o.abierta) {
    p.caja({ tam: [0.36, 0.045, 0.36], en: [0, y, 0], color: o.color }); y += 0.047;
    p.cilindro({ radio: 0.155, alto: 0.018, lados: 20, en: [0, y - 0.01, 0.01], color: '#f2c24f' });
    p.cilindro({ radio: 0.12, alto: 0.012, lados: 20, en: [0, y + 0.006, 0.01], color: '#d63a2a', funde: true });
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + 0.3; p.cilindro({ radio: 0.026, alto: 0.01, lados: 10, en: [Math.cos(a) * 0.075, y + 0.016, 0.01 + Math.sin(a) * 0.075], color: '#9c1f2a', funde: true }); }
    // la tapa levantada detrás
    const t = p.parte('tapa', { en: [0, y, -0.18] });
    t.caja({ tam: [0.36, 0.02, 0.36], en: [0, 0, 0.18], color: '#e1c78f' });
    t.caja({ tam: [0.3, 0.005, 0.1], en: [0, 0.022, 0.1], color: '#c3202b', funde: true });
  }
  p.anima((t, g) => { const k = g.userData.partes?.tapa; if (k) k.rotation.x = -1.75; });
  return p.fin();
});
