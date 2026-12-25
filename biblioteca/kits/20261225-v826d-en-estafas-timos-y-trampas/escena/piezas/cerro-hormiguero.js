// cerro_hormiguero: hormiguero del cerro (montículo de tierra rojiza con cráter y un agujerito, ~0,8 m de ancho y 0,26 de alto),
// con un palo delgado clavado en el agujero y una gema que brilla en la boca. Para planos de detalle (0,7 m) y de lejos.
// partes.palo: pivote en el fondo del agujero (rotation.z/x lo inclina, position lo saca o lo hunde).
// partes.gema: pivote en el centro de la piedra, sobre el agujero (position.y negativo la hunde; scale 0 la oculta).
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono, mezclaColor, azar } from '../motor/src/util.js';

registrar('cerro-hormiguero', { mundo: 'comun', desc: 'Hormiguero con agujerito, palo delgado (partes.palo) y gema roja que brilla (partes.gema). 0,8 m de ancho.', op: { tam: 1, color: '#c25e2c', gema: true, palo: true, colorGema: '#ff2a44', hormigas: 6, semilla: 3 } }, (o) => {
  const p = new Pieza('cerro-hormiguero', { tinta: 'objeto' });
  const r = azar(o.semilla), s = o.tam;
  const R = 0.4 * s, top = R * 0.62;
  // montículo: cúpula + terrones alrededor
  p.esfera({ radio: R, lados: 12, media: true, escala: [1, 0.62, 1], en: [0, 0, 0], color: o.color, plana: true });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.283 + r.entre(-0.2, 0.2), d = R * r.entre(0.62, 0.92), q = R * r.entre(0.1, 0.18);
    p.esfera({ radio: q, lados: 6, plana: true, en: [Math.cos(a) * d, q * 0.35, Math.sin(a) * d], escala: [1.25, 0.7, 1], color: tono(o.color, r.entre(0.78, 1.18)), tinta: false });
  }
  // cráter claro con el agujerito oscuro
  p.cilindro({ radio: 0.15 * s, radio2: 0.105 * s, alto: 0.05 * s, lados: 12, en: [0, top - 0.025 * s, 0], color: mezclaColor(o.color, '#f2c288', 0.6), plana: true });
  const yh = top + 0.026 * s;
  p.cilindro({ radio: 0.07 * s, alto: 0.006 * s, lados: 12, en: [0, yh, 0], color: '#2a130a', tinta: false, sombra: false });
  // migas de tierra sacadas del agujero
  for (let i = 0; i < 6; i++) { const a = r() * 6.283, d = R * r.entre(0.3, 0.55); p.esfera({ radio: 0.012 * s, lados: 5, plana: true, en: [Math.cos(a) * d, top * (1 - d / R * 0.5) , Math.sin(a) * d], color: tono(o.color, 0.7), tinta: false, sombra: false }); }
  // hormigas negras: una fila que sale del agujero y unas sueltas
  const hormiga = (x, y, z, a) => {
    const c = Math.cos(a), sn = Math.sin(a), k = s;
    p.esfera({ radio: 0.0085 * k, lados: 6, en: [x, y + 0.007 * k, z], escala: [1, 0.8, 1], color: '#150b0b', tinta: false, sombra: false });
    p.esfera({ radio: 0.0065 * k, lados: 6, en: [x + c * 0.0105 * k, y + 0.007 * k, z + sn * 0.0105 * k], color: '#150b0b', tinta: false, sombra: false });
    p.esfera({ radio: 0.0075 * k, lados: 6, en: [x + c * 0.0205 * k, y + 0.007 * k, z + sn * 0.0205 * k], color: '#150b0b', tinta: false, sombra: false });
    for (const dz of [-1, 0, 1]) p.caja({ tam: [0.0025 * k, 0.0025 * k, 0.026 * k], centro: true, en: [x + c * (0.01 + dz * 0.006) * k, y + 0.004 * k, z + sn * (0.01 + dz * 0.006) * k], gira: [0, -a * 57.3, 0], color: '#150b0b', tinta: false, sombra: false });
  };
  for (let i = 0; i < o.hormigas; i++) {
    const a = 1.15 + (i % 2) * 0.1 + r.entre(-0.04, 0.04), d = R * (0.3 + 0.13 * i);
    const rr = Math.min(d, R * 1.1), y = rr < R ? R * 0.62 * Math.sqrt(Math.max(0, 1 - (rr / R) ** 2)) : 0;
    hormiga(Math.cos(a) * rr, Math.max(0, y) + 0.002, Math.sin(a) * rr, a + r.entre(-0.4, 0.4));
  }
  // palo delgado clavado en el agujero, inclinado hacia la derecha
  if (o.palo) {
    const pa = p.parte('palo', { en: [0.02 * s, yh - 0.04 * s, 0], gira: [0, 0, -22] });
    pa.cilindro({ radio: 0.0145 * s, radio2: 0.011 * s, alto: 1.05 * s, lados: 6, color: '#c8924a', plana: true });
    pa.cilindro({ radio: 0.0125 * s, radio2: 0.0125 * s, alto: 0.05 * s, lados: 6, en: [0, 0.4 * s, 0], color: '#8a5a2a', tinta: false, sombra: false });
    pa.esfera({ radio: 0.012 * s, lados: 5, en: [0.0, 1.05 * s, 0], color: '#a8763a', tinta: false });
  }
  // gema roja en la boca del agujero
  if (o.gema) {
    const g = p.parte('gema', { en: [-0.03 * s, yh + 0.03 * s, 0.02 * s], gira: [0, 20, 0] });
    g.esfera({ radio: 0.05 * s, lados: 5, plana: true, escala: [1, 0.9, 1], color: o.colorGema, emite: o.colorGema, fuerza: 2.1 });
    g.esfera({ radio: 0.018 * s, lados: 4, plana: true, en: [-0.014 * s, 0.02 * s, 0.032 * s], color: '#ffffff', emite: '#fff2f2', fuerza: 3, tinta: false, sombra: false });
    // destello en cruz que mira a +Z
    g.caja({ tam: [0.15 * s, 0.008 * s, 0.002 * s], centro: true, en: [0, 0.01 * s, 0.04 * s], color: '#ffffff', emite: '#ffe0e4', fuerza: 2.6, tinta: false, sombra: false });
    g.caja({ tam: [0.008 * s, 0.15 * s, 0.002 * s], centro: true, en: [0, 0.01 * s, 0.04 * s], color: '#ffffff', emite: '#ffe0e4', fuerza: 2.6, tinta: false, sombra: false });
  }
  return p.fin();
});
