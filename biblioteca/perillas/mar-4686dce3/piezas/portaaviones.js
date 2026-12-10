// Pieza compartida (la usa el plató `mar` en seis planos): portaaviones de dibujo, proa a +X, visto de costado desde +Z.
// nacion: 'jp' (casco gris, cubierta con círculo rojo, bandera del sol) | 'us' (casco azul acero, cubierta con estrella blanca).
// partes: llama (visible solo si `fuego: true`), aviones. Largo 14 m por defecto; calado 0,5 m bajo y = 0.
// v2 (constructor de `mar`): casco más alto y en dos tonos, hangares en el costado, torre más alta con ventanas, espuma al pie,
// aviones con cola, fuego con llamas irregulares y columna de humo escalonada.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('portaaviones', { mundo: 'comun', desc: 'Portaaviones de dibujo (14 m, proa a +X): casco, cubierta plana con insignia, torre, aviones y bandera. nacion jp|us; fuego: true le pone llamas y humo.', op: { largo: 14, nacion: 'jp', fuego: false } }, (o) => {
  const p = new Pieza('portaaviones');
  const L = o.largo, B = L * 0.2, y0 = -0.5;
  const jp = o.nacion !== 'us';
  const casco = jp ? '#9aa4bb' : '#3f6fc4';
  const bajos = jp ? '#8a2b36' : '#1d3a7a';
  const cubierta = jp ? '#7f8a58' : '#8a9099';
  const insignia = jp ? '#e11d2e' : '#f6f6f6';
  const planta = [[-L / 2, -B / 2 * 0.8], [-L / 2 * 0.8, -B / 2], [L / 2 * 0.55, -B / 2], [L / 2, 0], [L / 2 * 0.55, B / 2], [-L / 2 * 0.8, B / 2], [-L / 2, B / 2 * 0.8]];
  const ancha = (k, kz) => planta.map(([x, z]) => [x * k, z * kz]);
  // espuma al pie (plana, sin tinta)
  p.plano({ tam: [L * 1.12, B * 1.7], suelo: true, en: [0, 0.05, 0], color: '#eaf6ff', tinta: false, sombra: false });
  // casco: bajos oscuros + costado claro
  p.extrusion({ forma: ancha(1.01, 1.01), fondo: 0.95, en: [0, y0, 0], gira: [-90, 0, 0], color: bajos });
  p.extrusion({ forma: planta, fondo: 1.55, en: [0, y0 + 0.95, 0], gira: [-90, 0, 0], color: casco });
  const yd = y0 + 2.5;   // cara superior del casco
  p.extrusion({ forma: ancha(1.03, 1.1), fondo: 0.16, en: [0, yd, 0], gira: [-90, 0, 0], color: cubierta });
  const yc = yd + 0.16;
  // hangares y portillos en el costado visible (+Z)
  for (let i = 0; i < 5; i++) p.caja({ tam: [L * 0.085, 0.55, 0.05], en: [-L * 0.3 + i * L * 0.12, y0 + 1.25, B / 2 + 0.01], color: '#232a3c' });
  p.caja({ tam: [L * 0.8, 0.07, 0.04], en: [-L * 0.05, y0 + 0.95, B / 2 + 0.03], color: '#f6f0dc' });   // línea de flotación clara
  // pista: eje, borde e insignia
  p.caja({ tam: [L * 0.88, 0.02, 0.16], en: [0, yc, 0], color: '#f6f0dc' });
  for (let i = 0; i < 6; i++) p.caja({ tam: [0.6, 0.02, 0.1], en: [L * 0.05 + i * 1.1, yc, B * 0.28], color: '#f6f0dc' });
  p.cilindro({ radio: 0.95, alto: 0.03, en: [L * 0.3, yc, 0], lados: 20, color: insignia });
  p.cilindro({ radio: 0.45, alto: 0.04, en: [L * 0.3, yc + 0.01, 0], lados: 20, color: jp ? '#f6f6f6' : '#3f6fc4' });
  // torre de mando (alta, con ventanas hacia +Z)
  const tx = -L * 0.06, tz = -B * 0.3;
  p.caja({ tam: [L * 0.11, 2.2, B * 0.24], en: [tx, yc, tz], color: tono(casco, 1.12) });
  p.caja({ tam: [L * 0.085, 0.8, B * 0.3], en: [tx, yc + 2.2, tz], color: tono(casco, 0.9) });
  p.caja({ tam: [L * 0.075, 0.26, 0.04], en: [tx, yc + 2.45, tz + B * 0.15 + 0.02], color: '#232a3c' });   // ventanas del puente
  p.caja({ tam: [L * 0.1, 0.1, B * 0.34], en: [tx, yc + 3.0, tz], color: '#2b2f3c' });                       // techo
  p.cilindro({ radio: 0.05, alto: 1.6, en: [tx, yc + 3.1, tz], lados: 6, color: '#2b2f3c' });
  p.caja({ tam: [0.04, 0.04, 1.0], en: [tx, yc + 4.2, tz], color: '#2b2f3c' });
  // chimenea inclinada
  p.cilindro({ radio: 0.34, radio2: 0.28, alto: 1.6, en: [-L * 0.19, yc, -B * 0.34], lados: 10, color: '#2b2f3c' });
  p.cilindro({ radio: 0.3, alto: 0.1, en: [-L * 0.19, yc + 1.6, -B * 0.34], lados: 10, color: '#cf3b2a' });
  // aviones (tres) en la popa, con cola
  const av = p.parte('aviones', { en: [0, yc, 0] });
  for (let i = 0; i < 3; i++) {
    const x = -L * 0.38 + i * 1.5, z = (i - 1) * 0.6;
    av.caja({ tam: [0.95, 0.2, 0.2], en: [x, 0.0, z], color: '#d6d8de' });
    av.caja({ tam: [0.3, 0.04, 1.4], en: [x + 0.05, 0.1, z], color: jp ? '#e4e6ec' : '#f2c230' });
    av.caja({ tam: [0.2, 0.34, 0.04], en: [x - 0.45, 0.15, z], color: jp ? '#e11d2e' : '#2456c8' });
    av.cilindro({ radio: 0.1, alto: 0.06, en: [x + 0.5, 0.1, z], gira: [0, 0, 90], centro: true, lados: 8, color: '#2b2f3c' });
  }
  // bandera en asta de popa
  p.cilindro({ radio: 0.04, alto: 2.8, en: [-L * 0.47, yc, 0], lados: 6, color: '#444' });
  const bx = -L * 0.47 + 0.7, by = yc + 2.1;
  if (jp) {
    p.caja({ tam: [1.3, 0.85, 0.03], en: [bx, by, 0], color: '#f6f6f6' });
    p.cilindro({ radio: 0.22, alto: 0.04, en: [bx, by + 0.42, 0.02], gira: [90, 0, 0], centro: true, lados: 16, color: '#e11d2e' });
  } else {
    p.caja({ tam: [1.3, 0.85, 0.03], en: [bx, by, 0], color: '#f6f6f6' });
    p.caja({ tam: [0.58, 0.46, 0.04], en: [bx - 0.36, by + 0.39, 0.02], color: '#2456c8' });
    for (let i = 0; i < 3; i++) p.caja({ tam: [1.3, 0.1, 0.04], en: [bx, by + 0.05 + i * 0.22, 0.02], color: '#d0021b' });
  }
  if (o.fuego) {
    const f = p.parte('llama', { en: [L * 0.1, yc, 0] });
    const lenguas = [[-2.6, 1.7, 0.9], [-1.4, 2.6, 1.0], [-0.2, 3.2, 1.1], [1.0, 2.3, 0.9], [2.2, 1.6, 0.8], [3.3, 2.0, 0.7], [-3.5, 1.2, 0.7]];
    lenguas.forEach(([x, h, r], i) => {
      f.cilindro({ radio: r, radio2: 0.01, alto: h, en: [x, 0, (i % 3 - 1) * 0.3], lados: 5, color: '#ff5722', emite: '#ff5a1f', fuerza: 1.6 });
      f.cilindro({ radio: r * 0.55, radio2: 0.01, alto: h * 0.7, en: [x, 0, (i % 3 - 1) * 0.3 + 0.05], lados: 5, color: '#ffd23f', emite: '#ffb347', fuerza: 1.8 });
    });
    // columna de humo escalonada que se ensancha y se desvía
    [[-1.0, 4.2, 0.8, '#6e6a80'], [-0.5, 5.6, 1.0, '#5f5b72'], [0.3, 7.2, 1.25, '#524e66'], [1.4, 9.0, 1.5, '#47435a']].forEach(([x, y, r, c]) => f.esfera({ radio: r, en: [x, y, 0], color: c, plana: true }));
    p.anima((t, g) => { const k = 1 + Math.sin(t * 9) * 0.07; g.userData.partes.llama.scale.set(1, k, 1); });
  }
  return p.fin();
});
