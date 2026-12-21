// Estadio de beisbol/futbol visto desde fuera: óvalo de gradas con fachada rosa, banda de ventanales encendidos, anillo azul
// de gradas, corona blanca con focos, banderines y cuatro torres de luz. Mira a +Z (el frente grande, con portal y rótulo).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('estacionamiento_estadio', {
  mundo: 'actual',
  desc: 'Estadio iluminado: óvalo de 64 × 20 m y ~16 m de alto (torres de luz a 25 m), con portal central, rótulo, ventanales encendidos, focos y banderines. Frente a +Z; su centro es el origen.',
  op: { semiX: 32, semiZ: 10, texto: 'COLISEUM', base: '#ee4a96', base2: '#d4337e', gradas: '#3f72ea', gradas2: '#2c52c6', corona: '#fff0d4', banda: '#ff9a2e' },
}, (o) => {
  const p = new Pieza('estacionamiento_estadio', { tinta: 'edificio' });
  const A = o.semiX, B = o.semiZ, N = 52;
  const deg = (r) => (r * 180) / Math.PI;
  const P = (i, k) => { const t = (2 * Math.PI * i) / N; return [Math.cos(t) * A * k, Math.sin(t) * B * k]; };
  // un tramo recto del óvalo: devuelve centro, largo, giro y normal exterior
  const tramo = (i, k) => {
    const [x0, z0] = P(i, k), [x1, z1] = P(i + 1, k);
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, len, phi: deg(Math.atan2(-dz, dx)), nx: dz / len, nz: -dx / len };
  };
  const visible = (i) => { const t = (2 * Math.PI * (i + 0.5)) / N; return Math.sin(t) > -0.55; };
  const anillo = (k, y0, y1, grosor, colores, extra = {}) => {
    for (let i = 0; i < N; i++) {
      if (!visible(i)) continue;
      const s = tramo(i, k);
      p.caja({ tam: [s.len + 0.1, y1 - y0, grosor], en: [s.cx, y0, s.cz], gira: s.phi, color: colores[i % colores.length], ...extra });
    }
  };
  const deco = (k, y0, y1, grosor, off, color, cada = 1, anchoK = 1, extra = {}) => {
    for (let i = 0; i < N; i += cada) {
      if (!visible(i)) continue;
      const s = tramo(i, k), d = off;
      p.caja({ tam: [s.len * anchoK, y1 - y0, grosor], en: [s.cx + s.nx * d, y0, s.cz + s.nz * d], gira: s.phi, color, ...extra });
    }
  };

  // zócalo oscuro y fachada rosa en dos tonos
  anillo(1.02, 0, 0.5, 1.4, ['#4a2f8f']);
  anillo(1.0, 0.5, 4.8, 1.6, [o.base, o.base2]);
  // pilastras blancas y ventanas encendidas de la planta baja
  deco(1.0, 0.5, 4.8, 0.5, 0.95, '#ffe9f3', 2, 0.12);
  deco(1.0, 1.0, 3.5, 0.3, 0.88, '#ffd98a', 1, 0.5, { emite: '#ffd98a', fuerza: 1.5, sombra: false });
  // banda de ventanales continua, muy luminosa
  anillo(1.01, 4.8, 6.5, 1.5, ['#2b2478']);
  deco(1.01, 5.1, 6.2, 0.3, 0.8, '#ffe49a', 1, 0.86, { emite: '#ffe49a', fuerza: 1.9, sombra: false });
  // anillo azul de gradas con friso naranja
  anillo(1.03, 6.5, 11.6, 1.8, [o.gradas, o.gradas2]);
  deco(1.03, 8.3, 9.0, 0.5, 1.05, o.banda, 1, 1.0);
  deco(1.03, 10.6, 10.9, 0.4, 1.05, '#ffffff', 1, 1.0);
  deco(1.03, 6.5, 11.6, 0.4, 1.0, '#9ec0ff', 2, 0.1);
  // corona blanca y fila de focos
  anillo(1.06, 11.6, 12.5, 1.8, [o.corona]);
  deco(1.06, 12.5, 12.9, 0.5, 0.9, '#fff7cf', 1, 0.92, { emite: '#fff3b8', fuerza: 3.0, sombra: false });
  anillo(0.9, 12.5, 16.2, 1.4, ['#f6f0ff', '#dcd2ff']);
  deco(0.9, 15.4, 16.2, 0.5, 0.9, '#ff4f8a', 1, 1.0);
  // banderines sobre la corona
  const cols = ['#ff4f8a', '#ffd23a', '#2f9bff', '#ffffff', '#ff8a2a'];
  for (let i = 0; i < N; i += 2) {
    if (!visible(i)) continue;
    const s = tramo(i, 1.05), c = cols[(i / 2) % cols.length];
    p.caja({ tam: [0.08, 3.0, 0.08], en: [s.cx, 12.5, s.cz], color: '#f3f1ea' });
    p.extrusion({ forma: [[0, 0], [1.3, 0.3], [0, 0.6]], fondo: 0.04, color: c, en: [s.cx, 14.7, s.cz + 0.06], tinta: false });
  }
  // portal central y rótulo
  p.caja({ tam: [9.6, 5.6, 0.8], en: [0, 0, B + 0.6], color: '#fff2dc' });
  p.caja({ tam: [8.4, 4.8, 0.3], en: [0, 0, B + 1.08], color: '#9a2a7e' });
  p.caja({ tam: [7.8, 4.3, 0.3], en: [0, 0, B + 1.22], emite: '#ffcf70', fuerza: 1.9, sombra: false });
  for (let k = -3; k <= 3; k++) p.caja({ tam: [0.14, 4.3, 0.1], en: [k * 1.1, 0, B + 1.4], color: '#a8307d', sombra: false });
  p.caja({ tam: [11.4, 3.0, 0.9], en: [0, 5.7, B + 0.6], color: '#16124d' });
  p.cartel({ texto: o.texto, tam: [10.6, 2.4], en: [0, 6.0, B + 1.07], fondo: '#16124d', colorTexto: '#ffe84a', borde: '#ff4f8a' });
  // torres de luz
  const torre = (x, z, alto, tilt) => {
    p.caja({ tam: [0.8, alto, 0.8], en: [x, 0, z], color: '#d7dbf5' });
    p.caja({ tam: [5.6, 3.0, 0.5], en: [x, alto - 0.5, z + 0.5], gira: [-tilt, 0, 0], color: '#2a2250' });
    for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) {
      p.caja({ tam: [0.9, 0.7, 0.12], en: [x - 2.2 + a * 1.1, alto + 0.1 + b * 0.85, z + 0.95 + b * 0.3], gira: [-tilt, 0, 0], emite: '#fffbe0', fuerza: 3.4, sombra: false });
    }
  };
  torre(-A - 3.5, 4.5, 24, 12);
  torre(A + 3.5, 4.5, 24, 12);
  torre(-A + 2.5, -7, 24, 12);
  torre(A - 2.5, -7, 24, 12);
  // foco grande de ambiente (da el charco cálido sobre el aparcamiento)
  p.luz({ en: [0, 9, B + 8], color: '#ffe2a0', fuerza: 2.4, alcance: 36 });
  return p.fin();
});
