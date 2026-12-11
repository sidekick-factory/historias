import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

// Semáforo grande con tres lentes que se encienden por separado: partes rojo / ambar / verde (visible sí/no).
registrar('calle1974_semaforo', {
  mundo: 'actual',
  desc: 'Semáforo de calle de 3,8 m con cabeza grande y lentes de 28 cm, rótulo de calle y botón peatonal. partes.rojo / ambar / verde; `estado` inicial.',
  op: { alto: 3.8, estado: 'rojo', color: '#2f3340' },
}, (o) => {
  const p = new Pieza('calle1974_semaforo');
  const h = o.alto;
  p.cilindro({ radio: 0.14, radio2: 0.08, alto: 0.55, lados: 10, color: o.color });
  p.cilindro({ radio: 0.065, alto: h - 1.6, lados: 8, en: [0, 0.55, 0], color: o.color, funde: true });
  const y0 = h - 1.55;
  p.caja({ tam: [0.5, 1.5, 0.36], en: [0, y0, 0], color: '#f2c230' });
  p.caja({ tam: [0.58, 0.07, 0.44], en: [0, y0 + 1.5, 0], color: tono('#f2c230', 0.8) });
  const lentes = [['rojo', '#ff3030', 1.17], ['ambar', '#ffb020', 0.75], ['verde', '#3dff7a', 0.33]];
  for (const [nombre, color, y] of lentes) {
    p.cilindro({ radio: 0.15, alto: 0.03, centro: true, gira: [90, 0, 0], lados: 16, en: [0, y0 + y, 0.185], color: tono(color, 0.22) });
    p.caja({ tam: [0.34, 0.03, 0.2], en: [0, y0 + y + 0.15, 0.27], color: '#23252e', funde: true });
    const l = p.parte(nombre, { en: [0, y0 + y, 0.2] });
    l.cilindro({ radio: 0.135, alto: 0.02, centro: true, gira: [90, 0, 0], lados: 16, emite: color, fuerza: 3.8, sombra: false, tinta: false });
  }
  // rótulo de la calle y pulsador
  p.caja({ tam: [1.1, 0.26, 0.05], en: [0, h + 0.1, 0], color: '#1f7a4a' });
  p.cartel({ tam: [1.0, 0.2], texto: 'FIFTH AVE.', fondo: '#1f7a4a', colorTexto: '#ffffff', en: [0, h + 0.23, 0.04] });
  p.caja({ tam: [0.14, 0.2, 0.09], en: [0.1, 1.2, 0.08], color: '#c9ced8' });
  p.cilindro({ radio: 0.035, alto: 0.02, centro: true, gira: [90, 0, 0], lados: 8, en: [0.1, 1.32, 0.13], color: '#e23b3b', funde: true });
  const { estado } = o;
  p.anima((t, g) => { for (const n of ['rojo', 'ambar', 'verde']) { const l = g.userData.partes[n]; if (l) l.visible = n === estado; } });
  return p.fin();
});

// Boca de incendios
registrar('calle1974_hidrante', { mundo: 'actual', desc: 'Boca de incendios de 0,75 m.', op: { color: '#e23b3b' } }, (o) => {
  const p = new Pieza('calle1974_hidrante');
  p.cilindro({ radio: 0.2, alto: 0.1, lados: 10, color: tono(o.color, 0.7) });
  p.cilindro({ radio: 0.14, alto: 0.5, en: [0, 0.1, 0], lados: 10, color: o.color, funde: true });
  p.esfera({ radio: 0.15, media: true, en: [0, 0.6, 0], color: o.color, funde: true });
  p.cilindro({ radio: 0.05, alto: 0.1, en: [0, 0.74, 0], lados: 8, color: tono(o.color, 0.8), funde: true });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.065, alto: 0.2, gira: [0, 0, 90 * s], centro: true, en: [s * 0.17, 0.4, 0], lados: 8, color: tono(o.color, 0.85) });
  p.cilindro({ radio: 0.07, alto: 0.12, gira: [90, 0, 0], centro: true, en: [0, 0.4, 0.15], lados: 8, color: tono(o.color, 0.85), funde: true });
  return p.fin();
});

// Depósito de agua de azotea
registrar('calle1974_deposito', { mundo: 'actual', desc: 'Depósito de agua de madera sobre patas, para azoteas de Nueva York (6 m).', op: { color: '#9a6535' } }, (o) => {
  const p = new Pieza('calle1974_deposito');
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.caja({ tam: [0.14, 2.6, 0.14], en: [x, 0, z], color: '#2f3340', funde: x + z > -2 });
  p.caja({ tam: [2.6, 0.12, 2.6], en: [0, 2.5, 0], color: '#2f3340' });
  p.cilindro({ radio: 1.45, alto: 2.8, en: [0, 2.6, 0], lados: 14, color: o.color });
  for (const y of [3.0, 4.0, 5.0]) p.cilindro({ radio: 1.5, alto: 0.07, en: [0, y, 0], lados: 14, color: '#2f3340', funde: true });
  p.cilindro({ radio: 1.7, radio2: 0.1, alto: 1.1, en: [0, 5.4, 0], lados: 14, color: tono(o.color, 0.8) });
  return p.fin();
});

// Chimenea de vapor de la calle (rayada naranja y blanca) con volutas que suben
registrar('calle1974_vapor', { mundo: 'actual', desc: 'Chimenea de vapor de calle de 1,5 m, rayada naranja y blanca.', op: { alto: 1.5 } }, (o) => {
  const p = new Pieza('calle1974_vapor');
  const h = o.alto, n = 5;
  p.cilindro({ radio: 0.42, alto: 0.1, lados: 12, color: '#6f7786' });
  for (let k = 0; k < n; k++) p.cilindro({ radio: 0.33 - 0.045 * k, radio2: 0.33 - 0.045 * (k + 1), alto: (h - 0.1) / n, en: [0, 0.1 + k * (h - 0.1) / n, 0], lados: 12, color: k % 2 ? '#f6f3ea' : '#f08a24', funde: k > 0 });
  return p.fin();
});

// Acera elevada con bordillo
registrar('calle1974_acera', { mundo: 'actual', desc: 'Acera elevada de baldosas con bordillo claro; `borde`: "fondo" (bordillo en −Z) o "frente" (en +Z).', op: { largo: 80, fondo: 10, alto: 0.16, borde: 'fondo', color: '#d6c9b0' } }, (o) => {
  const p = new Pieza('calle1974_acera', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, o.alto, o.fondo], textura: tex.baldosa({ color: o.color, color2: tono(o.color, 0.93), junta: '#8a7f6a', metros: 1.5 }), sombra: false });
  const s = o.borde === 'frente' ? 1 : -1;
  p.caja({ tam: [o.largo, o.alto + 0.01, 0.22], en: [0, 0, s * (o.fondo / 2 - 0.11)], color: '#f0ece0', sombra: false, tinta: true });
  return p.fin();
});

// Tapa de alcantarilla pegada al suelo
registrar('calle1974_alcantarilla', { mundo: 'actual', desc: 'Tapa de alcantarilla de 0,8 m pegada a la acera.', op: { radio: 0.4 } }, (o) => {
  const p = new Pieza('calle1974_alcantarilla', { tinta: 'suelo' });
  p.cilindro({ radio: o.radio, alto: 0.02, lados: 18, en: [0, 0.01, 0], color: '#3a3d4a', sombra: false });
  p.cilindro({ radio: o.radio * 0.78, alto: 0.01, lados: 18, en: [0, 0.03, 0], color: '#575b6b', sombra: false, tinta: false, funde: true });
  for (let k = 0; k < 4; k++) p.caja({ tam: [o.radio * 1.5, 0.01, 0.045], en: [0, 0.035, 0], gira: [0, k * 45, 0], color: '#2a2c36', sombra: false, tinta: false, funde: true });
  return p.fin();
});

// Expendedor de periódicos
registrar('calle1974_expendedor', { mundo: 'actual', desc: 'Expendedor de periódicos de calle de 1,0 m con ventanilla y cabecera.', op: { color: '#3d7fd9', texto: 'DAILY NEWS' } }, (o) => {
  const p = new Pieza('calle1974_expendedor');
  p.caja({ tam: [0.15, 0.7, 0.15], en: [0, 0, 0], color: '#2f3340' });
  p.caja({ tam: [0.55, 0.6, 0.4], en: [0, 0.7, 0], color: o.color });
  p.caja({ tam: [0.6, 0.06, 0.45], en: [0, 1.3, 0], color: tono(o.color, 0.75), funde: true });
  p.caja({ tam: [0.42, 0.28, 0.03], en: [0, 0.98, 0.2], color: '#dff4ff' });
  p.cartel({ tam: [0.42, 0.18], texto: o.texto, fondo: '#f6f3ea', colorTexto: '#1f2a44', en: [0, 0.82, 0.215] });
  return p.fin();
});

// Carrito de perritos calientes con sombrilla
registrar('calle1974_carrito', { mundo: 'actual', desc: 'Carrito ambulante de perritos calientes de 1,4 m con sombrilla de rayas (2,4 m); el frente mira a +Z.', op: { color: '#c9ced8', toldo: '#e23b3b', texto: 'HOT DOGS' } }, (o) => {
  const p = new Pieza('calle1974_carrito');
  p.caja({ tam: [1.5, 0.75, 0.8], en: [0, 0.4, 0], color: o.color });
  p.caja({ tam: [1.56, 0.08, 0.86], en: [0, 1.15, 0], color: '#8d96a6', funde: true });
  p.caja({ tam: [0.5, 0.2, 0.5], en: [-0.4, 1.23, 0], color: '#e8e2d6' });
  p.cartel({ tam: [1.2, 0.4], texto: o.texto, fondo: '#f2c230', colorTexto: '#b3202a', en: [0, 0.62, 0.41] });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.22, alto: 0.06, gira: [90, 0, 0], centro: true, en: [s * 0.6, 0.22, 0.43], lados: 14, color: '#23232c' });
  p.cilindro({ radio: 0.03, alto: 1.4, en: [0.45, 1.2, -0.2], lados: 6, color: '#8d96a6' });
  const n = 8;
  for (let k = 0; k < n; k++) p.cilindro({ radio: 1.2, radio2: 0, alto: 0.5, en: [0.45, 2.45, -0.2], lados: 16, arco: 360 / n, gira: [0, k * 360 / n, 0], color: k % 2 ? '#f6f3ea' : o.toldo, funde: k > 0 });
  return p.fin();
});
