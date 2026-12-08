// Plató «dique» · torre de asedio de madera forrada de pieles, sobre ruedas (~16 m, 4 pisos). Mira a +Z.
// partes.llamas: fuego por toda la torre con su luz (oculto; el montador lo enseña: partes.llamas.visible = true).
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono, rgba } = util;
const MADERA = '#8a5a33', OSCURA = '#5a3920', HIERRO = '#4a4a60';

/** Pieles cosidas: parches marrones de varios tonos con puntadas. */
function pieles(color) {
  return texturaPropia(`dique-pieles:${color}`, 2.6, 512, (g, w, h, r) => {
    g.fillStyle = tono(color, 0.8); g.fillRect(0, 0, w, h);
    const cols = [color, tono(color, 1.14), tono(color, 0.9), tono(color, 1.25), '#c49a62'];
    const filas = 3, colsN = 3;
    for (let i = 0; i < filas; i++) for (let j = 0; j < colsN; j++) {
      const x0 = (j / colsN) * w + (i % 2) * (w / colsN / 2), y0 = (i / filas) * h, pw = w / colsN, ph = h / filas;
      g.fillStyle = cols[Math.floor(r() * cols.length)];
      g.beginPath();
      const pts = [[x0 + 6, y0 + 6 + r() * 8], [x0 + pw * 0.5, y0 + 2], [x0 + pw - 6, y0 + 8 + r() * 6], [x0 + pw - 2 - r() * 8, y0 + ph * 0.5], [x0 + pw - 8, y0 + ph - 6], [x0 + pw * 0.5, y0 + ph - 2 - r() * 6], [x0 + 8, y0 + ph - 8], [x0 + 2 + r() * 8, y0 + ph * 0.5]];
      for (const [X, Y] of pts) g.lineTo(X, Y);
      g.closePath(); g.fill();
      for (const dx of [-w, w]) { g.save(); g.translate(dx, 0); g.fill(); g.restore(); }
      g.strokeStyle = rgba('#3a2414', 0.85); g.lineWidth = 3; g.setLineDash([7, 7]); g.stroke(); g.setLineDash([]);
      // pelo: trazos cortos más claros
      g.strokeStyle = rgba(tono(color, 1.35), 0.35); g.lineWidth = 2;
      for (let k = 0; k < 14; k++) { const x = x0 + r() * pw, y = y0 + r() * ph; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y + 10); g.stroke(); }
    }
  });
}

/** Rueda maciza de tablas con el eje en Z (se ve redonda desde +Z), centro en `en`. */
function rueda(p, en, radio) {
  p.cilindro({ radio, alto: 0.32, centro: true, en, gira: [90, 0, 0], lados: 16, textura: tex.tablones({ color: '#9a6535', tablas: 3, metros: 1.2 }) });
  p.cilindro({ radio: radio * 0.25, alto: 0.42, centro: true, en, gira: [90, 0, 0], lados: 10, color: HIERRO, funde: true });
  p.cilindro({ radio: radio * 1.02, alto: 0.12, centro: true, en: [en[0], en[1], en[2] + 0.12 * Math.sign(en[2] || 1)], gira: [90, 0, 0], lados: 16, abierto: true, color: HIERRO, funde: true });
}

registrar('dique_torre_asedio', {
  mundo: 'medieval',
  desc: 'Torre de asedio de madera (4 pisos, ~16 m) forrada de pieles, sobre seis ruedas, con troneras y parapeto arriba. Planta de `ancho` m (se estrecha hacia arriba). Mira a +Z. partes.llamas: fuego con luz, oculto.',
  op: { alto: 16, ancho: 5.6, pisos: 4, piel: '#a8683a', color: MADERA, semilla: 1 },
}, (o) => {
  const p = new Pieza('dique_torre_asedio');
  const A = o.ancho, H = o.alto, yb = 1.15, arriba = A * 0.74, hc = H - yb - 1.4;
  const lado = (y) => A + (arriba - A) * ((y - yb) / hc);   // ancho del cuerpo a la altura y
  // chasis y ruedas
  p.caja({ tam: [A + 0.5, 0.55, A + 0.5], en: [0, 0.62, 0], textura: tex.tablones({ color: OSCURA, tablas: 6, vertical: false, metros: 1.4 }) });
  for (const z of [-1, 1]) for (const x of [-A * 0.34, 0, A * 0.34]) rueda(p, [x, 0.62, z * (A / 2 + 0.42)], 0.62);
  // cuerpo de pieles (tronco de pirámide)
  p.cilindro({ radio: A / Math.SQRT2, radio2: arriba / Math.SQRT2, alto: hc, lados: 4, en: [0, yb, 0], gira: 45, plana: true, textura: pieles(o.piel) });
  // postes de las esquinas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.tubo({ puntos: [[sx * (A / 2 + 0.05), yb - 0.1, sz * (A / 2 + 0.05)], [sx * (arriba / 2 + 0.05), yb + hc + 0.05, sz * (arriba / 2 + 0.05)]], radio: 0.2, lados: 6, curva: false, color: o.color });
  // vigas de cada piso y troneras al frente (+Z) y a los lados
  const tablon = tex.tablones({ color: o.color, tablas: 2, vertical: false, metros: 0.8 });
  for (let i = 0; i <= o.pisos; i++) {
    const y = yb + (hc * i) / o.pisos, l = lado(y) + 0.22;
    p.caja({ tam: [l, 0.32, l], centro: true, en: [0, y, 0], textura: tablon });
  }
  for (let i = 0; i < o.pisos; i++) {
    const y = yb + (hc * (i + 0.55)) / o.pisos, l = lado(y), inc = Math.atan(((A - arriba) / 2) / hc) * 180 / Math.PI;
    for (const dx of i === 0 ? [0] : [-l * 0.24, l * 0.24]) {
      p.caja({ tam: [0.7, 0.9, 0.12], centro: true, en: [dx, y, l / 2 + 0.04], gira: [-inc, 0, 0], color: '#2a1a14' });
      p.caja({ tam: [0.9, 0.12, 0.2], centro: true, en: [dx, y + 0.5, l / 2 + 0.1], gira: [-inc, 0, 0], color: o.color, funde: true });
    }
    for (const sx of [-1, 1]) p.caja({ tam: [0.12, 0.8, 0.6], centro: true, en: [sx * (l / 2 + 0.04), y, 0], gira: [0, 0, sx * inc], color: '#2a1a14' });
  }
  // puente levadizo plegado en el último piso (tablas al frente) y cuerdas
  const ypu = yb + hc * 0.62, lpu = lado(ypu);
  p.caja({ tam: [1.6, 2.6, 0.18], centro: true, en: [0, ypu + 1.2, lpu / 2 + 0.25], gira: [-6, 0, 0], textura: tex.tablones({ color: '#b07a45', tablas: 4, metros: 1.6 }) });
  for (const sx of [-1, 1]) p.tubo({ puntos: [[sx * 0.7, ypu + 2.4, lpu / 2 + 0.35], [sx * 0.9, yb + hc + 0.4, arriba / 2 - 0.1]], radio: 0.035, lados: 5, curva: false, color: '#d9c9a0' });
  // plataforma de arriba con parapeto almenado de mimbre y un tejadillo
  const yt = yb + hc, at = arriba + 0.4;
  p.caja({ tam: [at, 0.25, at], en: [0, yt, 0], color: OSCURA });
  for (const s of [-1, 1]) {
    p.caja({ tam: [at, 0.8, 0.14], en: [0, yt + 0.25, s * at / 2], textura: tex.paja({ color: '#c99a55', metros: 1.2 }) });
    p.caja({ tam: [0.14, 0.8, at], en: [s * at / 2, yt + 0.25, 0], textura: tex.paja({ color: '#c99a55', metros: 1.2 }) });
    for (let k = -1; k <= 1; k++) {
      p.caja({ tam: [0.7, 0.5, 0.16], en: [k * at * 0.33, yt + 1.05, s * at / 2], textura: tex.paja({ color: '#c99a55', metros: 1.2 }) });
      p.caja({ tam: [0.16, 0.5, 0.7], en: [s * at / 2, yt + 1.05, k * at * 0.33], textura: tex.paja({ color: '#c99a55', metros: 1.2 }) });
    }
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.cilindro({ radio: 0.09, alto: 1.4, en: [sx * (at / 2 - 0.2), yt + 0.25, sz * (at / 2 - 0.2)], lados: 6, color: o.color });
  p.cilindro({ radio: at / Math.SQRT2 + 0.3, radio2: 0.25, alto: 1.1, lados: 4, en: [0, yt + 1.6, 0], gira: 45, plana: true, color: tono(o.piel, 0.85) });
  // fuego (oculto): lenguas en las caras y arriba, con su luz
  const f = p.parte('llamas', { en: [0, 0, 0] });
  const lengua = (x, y, z, k) => {
    const perfil = (s) => [[0, 0], [0.45 * s, 0.3 * s], [0.38 * s, 0.8 * s], [0.14 * s, 1.55 * s], [0, 2.5 * s]];
    f.torno({ perfil: perfil(k), lados: 8, en: [x, y, z], emite: '#ff6a1f', fuerza: 1.9, tinta: false, sombra: false });
    f.torno({ perfil: perfil(k * 0.6), lados: 7, en: [x + 0.2 * k, y, z + 0.15 * k], emite: '#ffb430', fuerza: 2.5, tinta: false, sombra: false });
  };
  const sem = util.azar(o.semilla + 7);
  for (let i = 0; i < 12; i++) {
    const y = yb + 0.5 + sem() * hc * 0.9, l = lado(y) / 2 + 0.3, cara = Math.floor(sem() * 3);
    const u = sem.entre(-0.8, 0.8) * l;
    lengua(cara === 0 ? u : (cara === 1 ? -l : l), y, cara === 0 ? l : u, sem.entre(0.8, 1.5));
  }
  lengua(0, yt + 1.5, 0, 2.2); lengua(-at * 0.3, yt + 1.0, at * 0.2, 1.6); lengua(at * 0.3, yt + 1.0, -at * 0.1, 1.7);
  f.luz({ en: [0, H * 0.55, A * 0.9], color: '#ff9a3c', fuerza: 3.2, alcance: 22, parpadea: 0.35 });
  p.anima((t, g) => {
    const l = g.userData.partes.llamas; if (!l || !l.visible) return;
    l.scale.set(1 + 0.03 * Math.sin(t * 13), 1 + 0.05 * Math.sin(t * 9 + 1), 1 + 0.03 * Math.sin(t * 11));
  });
  const g = p.fin();
  g.userData.partes.llamas.visible = false;
  return g;
});
