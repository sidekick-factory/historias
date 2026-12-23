// Piezas del plató laboratorio: banco de trabajo con laptops y matraces, y matraces sueltos.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';

const METAL = '#9aa3b6';
const LIQUIDOS = ['#35f0a6', '#ff4fd0', '#ffb02e', '#19c3ff', '#b04dff', '#ff5a5a'];

registrar('laboratorio_matraz', {
  mundo: 'actual',
  desc: 'Recipiente de laboratorio de vidrio con líquido de color que emite un poco. tipo: erlenmeyer | balon | probeta | vaso. alto en metros.',
  op: { tipo: 'erlenmeyer', alto: 0.28, liquido: '#35f0a6', vidrio: '#d6f1ff', nivel: 0.5 },
}, (o) => {
  const p = new Pieza('laboratorio_matraz');
  const k = o.alto, liq = { color: o.liquido, emite: o.liquido, fuerza: 0.9, sombra: false, tinta: false };
  const vid = { color: o.vidrio, cristal: 0.34 };
  const esc = (pts) => pts.map(([r, y]) => [r * k, y * k]);
  if (o.tipo === 'erlenmeyer') {
    p.torno({ perfil: esc([[0, 0], [0.29, 0], [0.3, 0.03], [0.07, 0.62], [0.07, 0.88], [0.095, 0.92], [0.095, 1]]), lados: 18, ...vid });
    const ny = 0.04 + o.nivel * 0.55, rr = 0.3 - 0.23 * ((ny - 0.03) / 0.59);
    p.torno({ perfil: esc([[0, 0.012], [0.275, 0.012], [rr - 0.008, ny], [0, ny]]), lados: 18, ...liq });
  } else if (o.tipo === 'balon') {
    p.esfera({ radio: 0.3 * k, en: [0, 0.3 * k, 0], lados: 18, ...vid });
    p.cilindro({ radio: 0.07 * k, alto: 0.5 * k, en: [0, 0.55 * k, 0], lados: 12, ...vid });
    p.esfera({ radio: 0.27 * k, media: true, gira: [180, 0, 0], en: [0, 0.3 * k, 0], lados: 16, ...liq });
    p.cilindro({ radio: 0.268 * k, alto: 0.006, en: [0, 0.3 * k, 0], lados: 16, ...liq, funde: true });
    p.cilindro({ radio: 0.085 * k, alto: 0.1 * k, radio2: 0.07 * k, en: [0, 1.0 * k, 0], lados: 10, color: '#c98a4b' });
  } else if (o.tipo === 'probeta') {
    p.torno({ perfil: esc([[0, 0], [0.14, 0], [0.14, 0.04], [0.05, 0.06], [0.05, 0.95], [0.065, 1]]), lados: 14, ...vid });
    p.cilindro({ radio: 0.042 * k, alto: (0.06 + o.nivel * 0.8) * k, en: [0, 0.05 * k, 0], lados: 12, ...liq });
  } else {
    p.torno({ perfil: esc([[0, 0], [0.2, 0], [0.21, 0.92], [0.23, 1]]), lados: 16, ...vid });
    p.cilindro({ radio: 0.19 * k, alto: (0.1 + o.nivel * 0.7) * k, en: [0, 0.02 * k, 0], lados: 16, ...liq });
  }
  return p.fin();
});

registrar('laboratorio_banco', {
  mundo: 'actual',
  desc: 'Banco de laboratorio de 3 × 0,85 m y 0,92 de alto: muebles blancos con cajones de color, tapa oscura con filo luminoso, y encima laptops (`portatiles`), un osciloscopio (`osciloscopio`) y matraces (`matraces`). El frente mira a +Z; se trabaja por +Z.',
  op: { largo: 3, fondo: 0.85, alto: 0.92, cuerpo: '#e9edf8', tapa: '#1a1f48', acento: '#19c3ff', portatiles: 1, matraces: 3, osciloscopio: false, grifo: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('laboratorio_banco');
  const r = util.azar(o.semilla);
  const L = o.largo, D = o.fondo, H = o.alto, zf = D / 2;
  p.caja({ tam: [L - 0.08, 0.1, D - 0.1], color: '#222a55' });
  const n = Math.max(2, Math.round(L / 0.75)), cw = L / n;
  const cajones = [o.acento, '#ff8a1f', '#b04dff'];
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + cw * (i + 0.5);
    p.caja({ tam: [cw - 0.02, H - 0.17, D - 0.06], en: [x, 0.1, 0], color: o.cuerpo });
    const c = cajones[(i + o.semilla) % 3];
    for (let j = 0; j < 2; j++) {
      p.caja({ tam: [cw - 0.07, (H - 0.3) / 2 - 0.02, 0.025], en: [x, 0.14 + j * ((H - 0.3) / 2 + 0.02), zf - 0.03 + 0.012], color: j ? util.tono(c, 1.05) : c, funde: j > 0 });
      p.caja({ tam: [0.22, 0.025, 0.03], en: [x, 0.14 + j * ((H - 0.3) / 2 + 0.02) + (H - 0.3) / 2 - 0.1, zf - 0.03 + 0.04], color: '#2b2f4a', funde: true });
    }
  }
  p.caja({ tam: [L, 0.06, D], en: [0, H - 0.06, 0], color: o.tapa });
  p.caja({ tam: [L + 0.004, 0.014, 0.012], en: [0, H - 0.04, zf + 0.004], emite: o.acento, fuerza: 1.8, sombra: false, tinta: false });
  // lo de encima
  const huecos = [];
  for (let i = 0; i < o.portatiles; i++) huecos.push('p');
  if (o.osciloscopio) huecos.push('o');
  for (let i = 0; i < o.matraces; i++) huecos.push('m');
  const paso = (L - 0.9) / Math.max(1, huecos.length - 1);
  let m = 0;
  huecos.forEach((h, i) => {
    const x = huecos.length === 1 ? 0 : -L / 2 + 0.45 + i * paso;
    if (h === 'p') {
      p.pon(hacer('portatil', { pantalla: r.elige(['codigo', 'codigo', 'tabla']), acento: r.elige(['#5cf2c2', '#ff6adf', '#ffd23f']), semilla: o.semilla + i, color: '#c5cad4' }), { en: [x, H, 0.04], gira: r.entre(-10, 10) });
    } else if (h === 'o') {
      p.caja({ tam: [0.42, 0.3, 0.3], en: [x, H, -0.04], color: '#3b4270' });
      p.pantalla({ tam: [0.3, 0.19], en: [x, H + 0.17, -0.04 + 0.152], tipo: 'grafica', acento: '#5cf2c2', semilla: o.semilla });
      for (let q = 0; q < 3; q++) p.cilindro({ radio: 0.024, alto: 0.02, gira: [90, 0, 0], centro: true, lados: 8, en: [x - 0.14 + q * 0.07, H + 0.05, 0.116], color: ['#ff3a55', '#ffd23f', '#35f0a6'][q] });
    } else {
      const tipo = ['erlenmeyer', 'balon', 'probeta', 'vaso', 'erlenmeyer'][m % 5], al = tipo === 'probeta' ? 0.34 : tipo === 'vaso' ? 0.16 : 0.26 + r.entre(0, 0.05);
      p.pon(hacer('laboratorio_matraz', { tipo, alto: al, liquido: LIQUIDOS[(m + o.semilla) % LIQUIDOS.length], nivel: r.entre(0.35, 0.7) }), { en: [x + r.entre(-0.1, 0.1), H, r.entre(-0.08, 0.18)] });
      m++;
    }
  });
  if (o.grifo) {
    const gx = L / 2 - 0.3;
    p.caja({ tam: [0.4, 0.05, 0.4], en: [gx, H - 0.0, -0.05], color: '#cfd6e6' });
    p.tubo({ puntos: [[gx, H + 0.05, -0.2], [gx, H + 0.4, -0.2], [gx, H + 0.48, -0.1], [gx, H + 0.4, 0.0]], radio: 0.02, color: METAL });
  }
  return p.fin();
});
