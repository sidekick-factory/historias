// Piezas del plató laboratorio: friso de pared con tubo, bandeja de cables del techo y luminaria.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const METAL = '#9aa3b6';

registrar('laboratorio_friso', {
  mundo: 'actual',
  desc: 'Banda de color a lo largo de X pegada a una pared (espalda en z = 0, base en y = 0) con un tubo de canalización paralelo y abrazaderas. largo en metros.',
  op: { largo: 16, color: '#8f5bff', tubo: '#dfe5f5', alto: 0.16 },
}, (o) => {
  const p = new Pieza('laboratorio_friso');
  p.caja({ tam: [o.largo, o.alto, 0.05], en: [0, 0, 0.025], color: o.color });
  p.caja({ tam: [o.largo, 0.018, 0.06], en: [0, o.alto + 0.0, 0.03], emite: '#ffffff', fuerza: 1.2, sombra: false, tinta: false });
  p.cilindro({ radio: 0.045, alto: o.largo, gira: [0, 0, 90], centro: true, lados: 10, en: [0, o.alto + 0.26, 0.07], color: o.tubo });
  for (let x = -o.largo / 2 + 0.8; x < o.largo / 2; x += 1.6) p.caja({ tam: [0.06, 0.14, 0.05], en: [x, o.alto + 0.19, 0.03], color: METAL });
  return p.fin();
});

registrar('laboratorio_bandeja', {
  mundo: 'actual',
  desc: 'Bandeja de cables colgada del techo, a lo largo de X, con cables de colores que cuelgan y una tira LED. `en` es el centro de la bandeja (y = su altura); `colgar` = metros hasta el techo.',
  op: { largo: 6, colgar: 0.6, led: '#7b61ff' },
}, (o) => {
  const p = new Pieza('laboratorio_bandeja');
  const L = o.largo;
  p.caja({ tam: [L, 0.035, 0.46], en: [0, 0, 0], color: '#4a5173' });
  for (const s of [-1, 1]) p.caja({ tam: [L, 0.1, 0.03], en: [0, 0, s * 0.215], color: '#5a6288', funde: s > 0 });
  for (let x = -L / 2 + 0.3; x < L / 2; x += 0.6) p.caja({ tam: [0.04, 0.02, 0.46], en: [x, 0.036, 0], color: '#6a73a0', funde: true });
  p.caja({ tam: [L - 0.1, 0.012, 0.1], en: [0, -0.014, 0], emite: o.led, fuerza: 2.2, sombra: false, tinta: false });
  for (let x = -L / 2 + 0.5; x < L / 2; x += 2.2) for (const s of [-1, 1]) p.cilindro({ radio: 0.012, alto: o.colgar, en: [x, 0.03, s * 0.2], lados: 6, color: METAL, funde: true });
  const cols = ['#ff3a55', '#ffd23f', '#35f0a6', '#19c3ff', '#ff4fd0'];
  let i = 0;
  for (let x = -L / 2 + 0.8; x < L / 2 - 0.4; x += 1.1, i++) {
    const c = cols[i % cols.length], d = 0.3 + (i % 3) * 0.1;
    p.tubo({ puntos: [[x - 0.2, 0.0, 0.1], [x - 0.12, -d * 0.7, 0.18], [x + 0.1, -d, 0.2], [x + 0.25, -d * 0.6, 0.14], [x + 0.3, -0.02, 0.1]], radio: 0.012, color: c });
  }
  return p.fin();
});

registrar('laboratorio_luminaria', {
  mundo: 'actual',
  desc: 'Panel de luz alargado colgado de un techo (`en` = el punto del techo; el panel queda a 0,1 m por debajo). Emite blanco azulado hacia abajo. largo en metros.',
  op: { largo: 1.5, ancho: 0.3, color: '#cfe6ff' },
}, (o) => {
  const p = new Pieza('laboratorio_luminaria');
  p.caja({ tam: [o.largo, 0.06, o.ancho], en: [0, -0.12, 0], color: '#d9def0' });
  p.plano({ tam: [o.largo - 0.1, o.ancho - 0.06], suelo: true, en: [0, -0.123, 0], gira: [180, 0, 0], emite: o.color, fuerza: 2.1, sombra: false, tinta: false });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.008, alto: 0.1, en: [s * (o.largo / 2 - 0.15), -0.1, 0], lados: 5, color: METAL, funde: s > 0 });
  return p.fin();
});

registrar('laboratorio_cables', {
  mundo: 'actual',
  desc: 'Manojo de cables de colores tendidos por el suelo a lo largo de X (`en` = inicio, `hasta` = fin [x, y, z]) con dos pasacables amarillos. Pegado al suelo.',
  op: { hasta: [6, 0, 0], n: 4 },
}, (o) => {
  const p = new Pieza('laboratorio_cables');
  const L = o.hasta[0], cols = ['#ff3a55', '#ffd23f', '#35f0a6', '#19c3ff', '#ff4fd0'];
  for (let c = 0; c < o.n; c++) {
    const pts = []; const k = 9;
    for (let i = 0; i <= k; i++) pts.push([(L * i) / k, 0.022, Math.sin(i * 1.3 + c * 1.7) * 0.35 + c * 0.05 - 0.1]);
    p.tubo({ puntos: pts, radio: 0.02, color: cols[c % cols.length] });
  }
  for (const f of [0.35, 0.7]) p.caja({ tam: [0.5, 0.045, 1.1], en: [L * f, 0, 0.05], color: '#ffd23f' });
  return p.fin();
});

registrar('laboratorio_linea', {
  mundo: 'actual',
  desc: 'Franja de seguridad pintada en el suelo, a lo largo de X, centrada en `en` (amarilla con rayitas negras).',
  op: { largo: 14, ancho: 0.14, color: '#ffd23f' },
}, (o) => {
  const p = new Pieza('laboratorio_linea');
  p.caja({ tam: [o.largo, 0.012, o.ancho], en: [0, 0, 0], color: o.color, tinta: false, sombra: false });
  for (let x = -o.largo / 2 + 0.3; x < o.largo / 2 - 0.2; x += 0.6) p.caja({ tam: [0.2, 0.014, o.ancho], en: [x, 0, 0], color: '#1a1f48', tinta: false, sombra: false, funde: true });
  return p.fin();
});
