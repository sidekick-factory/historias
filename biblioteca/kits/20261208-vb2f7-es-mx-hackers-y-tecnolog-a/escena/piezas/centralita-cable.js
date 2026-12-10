// Cables de la central.
//  · `centralita_cable`: cable grueso de 9 m a lo largo de X (centro en el origen, algo combado) por el que corre UN solo
//    flujo mezclado: burbujas azules con nota (la voz) y paquetes naranjas con flecha (las órdenes), de −X a +X.
//    Las partículas son partes b0..b5 (burbujas) y q0..q5 (paquetes); salen y entran de los enchufes de los extremos.
//  · `centralita_cablesdos`: dos cables verticales lado a lado (azul = voz con notas, naranja = órdenes con flechas) en
//    una canaleta, con sus rótulos. Cada uno lleva su flujo.
// Exporta nota(p, opts) y flecha(p, opts): figuras hechas de cajas/esferas para ponerlas en cualquier pieza.
import { Pieza, registrar } from '../motor/src/motor.js';

/** Corchea (♪) de pie en el plano XY; `s` la escala; el centro de la cabeza está en (0,0). */
export function nota(p, { en = [0, 0, 0], s = 1, color = '#ffffff', fuerza = 1.6, doble = false, tinta = false } = {}) {
  const [x, y, z] = en, e = { emite: color, fuerza, tinta, sombra: false };
  p.esfera({ radio: 0.2 * s, achata: 0.72, en: [x, y, z], gira: [0, 0, 20], ...e });
  if (!doble) {
    p.caja({ tam: [0.07 * s, 0.85 * s, 0.05 * s], en: [x + 0.16 * s, y + 0.02 * s, z - 0.025 * s], ...e });
    p.extrusion({ forma: [[0.12, 0.88], [0.5, 0.58], [0.58, 0.1], [0.4, 0.4], [0.12, 0.56]].map(([a, b]) => [a * s, b * s]), fondo: 0.05 * s, en: [x + 0.04 * s, y, z], ...e });
  } else {
    p.esfera({ radio: 0.2 * s, achata: 0.72, en: [x + 0.7 * s, y - 0.22 * s, z], gira: [0, 0, 20], ...e });
    p.caja({ tam: [0.07 * s, 1.0 * s, 0.05 * s], en: [x + 0.16 * s, y + 0.02 * s, z - 0.025 * s], ...e });
    p.caja({ tam: [0.07 * s, 1.22 * s, 0.05 * s], en: [x + 0.86 * s, y - 0.2 * s, z - 0.025 * s], ...e });
    p.extrusion({ forma: [[0.12, 1.02], [0.9, 1.0], [0.9, 0.74], [0.12, 0.76]].map(([a, b]) => [a * s, b * s]), fondo: 0.05 * s, en: [x + 0.04 * s, y + 0.02 * s, z], ...e });
  }
}

/** Flecha → en el plano XY (apunta a +X), centrada en (0,0), largo 0.3·s. */
export function flecha(p, { en = [0, 0, 0], s = 1, color = '#ffffff', fuerza = 1.6 } = {}) {
  const [x, y, z] = en, e = { emite: color, fuerza, tinta: false, sombra: false };
  p.caja({ tam: [0.2 * s, 0.07 * s, 0.02 * s], en: [x - 0.06 * s, y - 0.035 * s, z], ...e });
  p.extrusion({ forma: [[0.04 * s, 0.13 * s], [0.18 * s, 0], [0.04 * s, -0.13 * s]], fondo: 0.02 * s, en: [x, y, z], ...e });
}

function burbuja(parte, r) {
  parte.esfera({ radio: r, emite: '#3fa9ff', fuerza: 1.7 });
  nota(parte, { en: [-0.02, 0.0, r * 0.96], s: r * 1.15, color: '#ffffff', fuerza: 1.2 });
}
function paquete(parte, r) {
  parte.caja({ tam: [r * 2.5, r * 1.6, r * 1.5], centro: true, emite: '#ff8a1f', fuerza: 1.7 });
  flecha(parte, { en: [0, 0, r * 0.78], s: r * 3.0, color: '#ffffff', fuerza: 1.3 });
}
const suaviza = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };

registrar('centralita_cable', { mundo: 'actual', desc: 'Cable grueso de 9 m a lo largo de X con un flujo mezclado: burbujas azules de voz (notas) y paquetes naranjas de orden (flechas). Partes b0..b5, q0..q5. id recomendado: cable.', op: { largo: 9, radio: 0.13, caida: 0.2, color: '#3b4fd0', velocidad: 1.1, luz: true } }, (o) => {
  const p = new Pieza('centralita_cable');
  const L = o.largo, hl = L / 2, R = o.radio;
  const yc = (x) => -o.caida * (1 - (x / hl) * (x / hl));
  const pts = []; for (let i = 0; i <= 12; i++) { const x = -hl + 0.35 + (i / 12) * (L - 0.7); pts.push([x, yc(x), 0]); }
  p.tubo({ puntos: pts, radio: R, color: o.color, lados: 10 });
  for (let i = 1; i < 9; i++) { const x = -hl + (i / 9) * L; p.cilindro({ radio: R + 0.04, alto: 0.1, gira: [0, 0, 90], en: [x, yc(x), 0], color: i % 2 ? '#ffd23f' : '#ff8a1f', lados: 12, centro: true }); }
  for (const s of [-1, 1]) {   // enchufes de los extremos
    p.caja({ tam: [0.5, 0.62, 0.5], en: [s * (hl + 0.05), -0.31, 0], color: '#22252f' });
    p.caja({ tam: [0.12, 0.62, 0.52], en: [s * (hl - 0.22), -0.31, 0], color: '#ffd23f', funde: true });
  }
  const NB = 6, r = 0.2, N = NB * 2;
  for (let i = 0; i < NB; i++) { burbuja(p.parte('b' + i, { en: [0, 0, 0] }), r); paquete(p.parte('q' + i, { en: [0, 0, 0] }), 0.14); }
  if (o.luz) p.luz({ en: [0, 0.6, 1.8], color: '#7fbfff', fuerza: 1.4, alcance: 6 });
  p.anima((t, g) => {
    const pt = g.userData.partes, v = o.velocidad;
    for (let i = 0; i < N; i++) {
      const bur = i % 2 === 0, k = (i / 2) | 0, u = (((t * v) / L + i / N) % 1 + 1) % 1, x = -hl + 0.5 + u * (L - 1.0);
      const m = pt[(bur ? 'b' : 'q') + k]; if (!m) continue;
      const borde = Math.min(u, 1 - u) * (L - 1) / 0.7, e = 0.2 + 0.8 * suaviza(borde);
      m.position.set(x, yc(x) + R + 0.26 + 0.035 * Math.sin(t * 3 + i * 1.3), 0);
      m.scale.setScalar(e);
      if (!bur) m.rotation.z = 0.06 * Math.sin(t * 4 + i);
    }
  });
  return p.fin();
});

registrar('centralita_cablesdos', { mundo: 'actual', desc: 'Dos cables verticales lado a lado (azul = voz con notas, naranja = órdenes con flechas), 3,4 m de alto, con rótulos. Partes v0..v3 (notas) y o0..o3 (flechas). id recomendado: cablesDos.', op: { alto: 3.4, sep: 0.8, velocidad: 0.8 } }, (o) => {
  const p = new Pieza('centralita_cablesdos');
  const H = o.alto, xa = -o.sep / 2, xb = o.sep / 2, R = 0.14;
  p.caja({ tam: [o.sep + 0.9, 0.12, 0.7], color: '#22252f' });                                  // zócalo
  p.caja({ tam: [o.sep + 0.9, 0.14, 0.7], en: [0, H - 0.14, 0], color: '#22252f' });             // bandeja alta
  p.caja({ tam: [0.05, H, 0.05], en: [0, 0, -0.25], color: '#8d96a6' });
  for (const [x, c, c2] of [[xa, '#2a6cff', '#7fb8ff'], [xb, '#ff7a14', '#ffc47a']]) {
    p.cilindro({ radio: R, alto: H - 0.2, en: [x, 0.12, 0], color: c, lados: 12 });
    for (let i = 1; i < 7; i++) p.cilindro({ radio: R + 0.035, alto: 0.09, en: [x, 0.12 + (i / 7) * (H - 0.3), 0], color: c2, lados: 12 });
  }
  p.cartel({ tam: [0.72, 0.3], en: [xa, 0.5, 0.2], texto: 'VOICE', fondo: '#1c4fd1', colorTexto: '#ffffff', borde: '#0d2563' });
  p.cartel({ tam: [0.72, 0.3], en: [xb, 0.5, 0.2], texto: 'ORDERS', fondo: '#e8660c', colorTexto: '#ffffff', borde: '#6a2f06' });
  for (let i = 0; i < 4; i++) {
    burbuja(p.parte('v' + i, { en: [0, 0, 0] }), 0.2);
    const q = p.parte('o' + i, { en: [0, 0, 0] });
    q.caja({ tam: [0.36, 0.36, 0.2], centro: true, emite: '#ff8a1f', fuerza: 1.7 });
    flecha(q, { en: [0, 0, 0.11], s: 1.0, color: '#ffffff', fuerza: 1.3 });
  }
  p.anima((t, g) => {
    const pt = g.userData.partes, span = H - 0.9;
    for (let i = 0; i < 4; i++) {
      const u = (((t * o.velocidad) / span + i / 4) % 1 + 1) % 1, e = suaviza(Math.min(u, 1 - u) / 0.12);
      const y = 0.55 + u * span;
      const a = pt['v' + i]; if (a) { a.position.set(xa, y, 0.22); a.scale.setScalar(0.2 + 0.8 * e); }
      const b = pt['o' + i]; if (b) { b.position.set(xb, y, 0.22); b.rotation.z = Math.PI / 2; b.scale.setScalar(0.2 + 0.8 * e); }
    }
  });
  return p.fin();
});
