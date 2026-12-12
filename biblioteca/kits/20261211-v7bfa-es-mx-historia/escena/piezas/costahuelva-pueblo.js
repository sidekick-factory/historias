// Pueblo costero de casas encaladas al otro lado de la bahía, con ventanas y farolas encendidas y sus reflejos en el agua. Frente a +Z; el origen es el centro del paseo marítimo (el agua queda delante, +Z).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('costahuelva_pueblo', { mundo: 'comun', desc: 'Pueblo costero lejano (largo 100 m): casas encaladas de colores con tejados de teja, ventanas y farolas que emiten, iglesia con campanario, colina detrás y estelas de luz sobre el agua (hacia +Z, hasta `reflejo` m).', op: { largo: 100, reflejo: 38, encendidas: 0.75, semilla: 3 } }, (o) => {
  const p = new Pieza('costahuelva_pueblo', { tinta: 'edificio' });
  const r = util.azar(o.semilla), L = o.largo;
  const paredes = ['#f6efdc', '#f2c98a', '#eaa497', '#f6efdc', '#9ec9e6', '#f0dd8e', '#f6efdc'];
  // colina de fondo con perfil de dunas y pinar
  const colina = [[-L / 2 - 20, 0]];
  for (let x = -L / 2 - 20; x <= L / 2 + 20; x += 8) colina.push([x, 9 + 6 * Math.sin(x * 0.045 + 1) + 3 * Math.sin(x * 0.13)]);
  colina.push([L / 2 + 20, 0]);
  p.extrusion({ forma: colina, fondo: 30, en: [0, 0, -22], color: '#355f4a', tinta: false });
  // paseo marítimo y muro
  p.caja({ tam: [L + 30, 1.6, 6], en: [0, 0, 3], color: '#b7a58d' });
  p.caja({ tam: [L + 30, 0.4, 0.5], en: [0, 1.6, 5.7], color: '#d9c8a8' });
  // casas
  let x = -L / 2;
  while (x < L / 2) {
    const w = r.entre(5, 9), h = r.entre(4.5, 9.5), col = paredes[Math.floor(r() * paredes.length)], z = r.entre(-3, 1);
    p.caja({ tam: [w, h, 6], en: [x + w / 2, 1.2, z], color: col });
    p.tejado({ tam: [w + 0.6, r.entre(1.5, 2.6), 6.4], en: [x + w / 2, 1.2 + h, z], gira: [0, 0, 0], color: r() < 0.7 ? '#c4492f' : '#a63d2a' });
    const cols = Math.max(2, Math.floor(w / 2.2)), pisos = Math.max(1, Math.floor(h / 3));
    for (let i = 0; i < cols; i++) for (let j = 0; j < pisos; j++) {
      const on = r() < o.encendidas;
      p.caja({ tam: [0.9, 1.3, 0.12], en: [x + (i + 0.5) * w / cols, 2.4 + j * 3, z + 3.02], color: on ? '#ffd877' : '#2b3a58', emite: on ? '#ffd877' : false, fuerza: 1.5, tinta: false, sombra: false });
    }
    x += w + r.entre(0, 1.2);
  }
  // iglesia con campanario
  p.caja({ tam: [7, 9, 7], en: [L * 0.18, 1.2, -6], color: '#f6efdc' });
  p.caja({ tam: [3.4, 8, 3.4], en: [L * 0.18 + 5, 1.2, -6], color: '#f2e3c0' });
  p.tejado({ tam: [4.4, 3.4, 4.4], en: [L * 0.18 + 5, 9.2, -6], color: '#c4492f' });
  p.caja({ tam: [1.1, 2, 0.1], en: [L * 0.18 + 5, 6.4, -4.28], color: '#2b3a58', emite: '#ffd877', fuerza: 1.2, tinta: false });
  // farolas del paseo con su reflejo (estelas) en el agua
  for (let i = 0; i < 26; i++) {
    const fx = -L / 2 + 2 + i * (L - 4) / 25 + r.entre(-0.8, 0.8);
    p.caja({ tam: [0.1, 2.6, 0.1], en: [fx, 1.6, 5.2], color: '#2f3340', tinta: false });
    p.esfera({ radio: 0.28, lados: 6, en: [fx, 4.4, 5.2], color: '#ffe08a', emite: '#ffe08a', fuerza: 2.6, tinta: false, sombra: false });
    // destellos de la farola en el agua: tres rayas cortas, cada vez más anchas y más cerca
    for (let k = 0; k < 3; k++) p.esfera({ radio: 1, lados: 8, en: [fx + r.entre(-0.3, 0.3), 0.07, 9 + k * o.reflejo * 0.33 + r.entre(0, 3)], escala: [0.5 + k * 0.5, 0.01, 0.9 + k * 0.7], color: '#ffe08a', emite: '#ffe08a', fuerza: 0.7, tinta: false, sombra: false });
  }
  return p.fin();
});
