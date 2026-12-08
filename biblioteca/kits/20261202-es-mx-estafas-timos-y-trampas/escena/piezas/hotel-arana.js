// Araña de luz dorada de gran hotel (años 20): cadena, fuste torneado, dos coronas de brazos con velas que emiten,
// cuentas de cristal y una luz cálida. El origen es el punto del techo; cuelga `caida` m.
// partes.cuerpo (todo menos el florón del techo): se puede mecer con rotation.z / rotation.x.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hotel_arana', {
  mundo: 'comun',
  desc: 'Araña de techo dorada con dos coronas de velas y cuentas de cristal (1,5 m de ancho). El origen es el techo; cuelga `caida` m. partes.cuerpo.',
  op: { caida: 1.3, radio: 0.75, color: '#f0b93a', luz: true, fuerza: 2.4, alcance: 9, colorLuz: '#ffd28a' },
}, (o) => {
  const p = new Pieza('hotel_arana');
  const oro = o.color, oroOsc = '#c98a22', R = o.radio, H = o.caida;
  // florón del techo
  p.cilindro({ radio: 0.32, radio2: 0.22, alto: 0.06, lados: 18, en: [0, -0.06, 0], color: '#f6e2b0' });
  p.cilindro({ radio: 0.12, radio2: 0.09, alto: 0.08, lados: 10, en: [0, -0.12, 0], color: oro });
  const c = p.parte('cuerpo', { en: [0, -0.12, 0] });
  // cadena (eslabones como esferas aplastadas)
  const largoCadena = H - 0.85;
  const n = Math.max(3, Math.round(largoCadena / 0.11));
  for (let i = 0; i < n; i++) c.esfera({ radio: 0.035, achata: 1.5, lados: 6, en: [0, -0.05 - i * (largoCadena / n), 0], color: oroOsc, funde: i > 0 });
  const y0 = -largoCadena; // arranque del cuerpo
  // fuste torneado: copa arriba, bola, plato
  c.torno({ perfil: [[0.001, y0 - 0.78], [0.05, y0 - 0.76], [0.11, y0 - 0.68], [0.08, y0 - 0.58], [0.2, y0 - 0.52], [0.22, y0 - 0.47], [0.07, y0 - 0.42], [0.05, y0 - 0.3], [0.1, y0 - 0.2], [0.06, y0 - 0.1], [0.03, y0]], lados: 16, color: oro });
  c.esfera({ radio: 0.07, lados: 10, en: [0, y0 - 0.83, 0], color: oroOsc, funde: true });
  // dos coronas de brazos
  const vela = { emite: '#ffe7a6', fuerza: 3.2, tinta: false, sombra: false };
  const corona = (yb, r, nb, alza) => {
    for (let i = 0; i < nb; i++) {
      const a = (i / nb) * Math.PI * 2 + (alza > 0.2 ? Math.PI / nb : 0), cx = Math.cos(a), cz = Math.sin(a);
      // brazo en S que sale del fuste y sube hasta la copa de la vela
      c.tubo({ puntos: [[cx * 0.12, yb, cz * 0.12], [cx * r * 0.45, yb - 0.12, cz * r * 0.45], [cx * r * 0.85, yb - 0.05, cz * r * 0.85], [cx * r, yb + alza, cz * r]], radio: 0.022, lados: 6, color: oro, funde: true });
      // copa (arandela) y vela con su llama
      c.cilindro({ radio: 0.07, radio2: 0.05, alto: 0.04, lados: 10, en: [cx * r, yb + alza, cz * r], color: oro, funde: true });
      c.cilindro({ radio: 0.022, alto: 0.12, lados: 8, en: [cx * r, yb + alza + 0.04, cz * r], color: '#fff6e2', tinta: false });
      c.esfera({ radio: 0.035, achata: 1.6, lados: 8, en: [cx * r, yb + alza + 0.2, cz * r], ...vela });
      // cuenta de cristal colgando del brazo
      c.esfera({ radio: 0.03, achata: 1.7, lados: 6, en: [cx * r * 0.62, yb - 0.21, cz * r * 0.62], color: '#dff4ff', emite: '#bfe8ff', fuerza: 0.9, tinta: false, sombra: false });
    }
  };
  corona(y0 - 0.5, R, 8, 0.16);
  corona(y0 - 0.25, R * 0.55, 6, 0.24);
  // guirnaldas de cuentas entre brazos de la corona grande
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2, a1 = ((i + 1) / 8) * Math.PI * 2;
    for (let k = 1; k < 5; k++) {
      const u = k / 5, a = a0 + (a1 - a0) * u, rr = R * 0.93, yy = y0 - 0.46 - Math.sin(u * Math.PI) * 0.13;
      c.esfera({ radio: 0.018, lados: 5, en: [Math.cos(a) * rr, yy, Math.sin(a) * rr], color: '#e6f6ff', emite: '#cdeeff', fuerza: 0.7, tinta: false, sombra: false });
    }
  }
  // lágrimas grandes debajo
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    c.esfera({ radio: 0.04, achata: 1.8, lados: 6, en: [Math.cos(a) * 0.16, y0 - 0.66, Math.sin(a) * 0.16], color: '#dff4ff', emite: '#bfe8ff', fuerza: 0.9, tinta: false, sombra: false });
  }
  if (o.luz) c.luz({ en: [0, y0 - 0.65, 0], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
