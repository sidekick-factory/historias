// Piezas del plató «aula»: la pizarra con la tabla de multiplicar 9×9 (cinco huecos) y la bola amarilla.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

// ---- geometría de la tabla (metros, locales a la pieza; el origen es el CENTRO de la pizarra, z = 0 es la pared) ----
export const TABLA = {
  ancho: 4.0, alto: 2.6,           // marco exterior
  panoW: 3.84, panoH: 2.44,        // la pizarra pintada (dentro del marco)
  x0: -1.8, yTop: 0.95,            // esquina superior izquierda de la rejilla
  celdaW: 0.36, celdaH: 0.21,      // 10 columnas × 10 filas (la 0 es la cabecera 1..9)
  zFrente: 0.1,                    // la cara pintada, en metros delante de la pared
  // (fila, columna) del producto 1..9 que se queda en blanco: cinco en quincunce, lejos de las esquinas
  huecos: [[3, 3], [3, 7], [5, 5], [7, 3], [7, 7]],
};
/** Centro local de la celda (fila i, columna j; 0 = cabecera). */
export const centroCelda = (i, j) => [TABLA.x0 + (j + 0.5) * TABLA.celdaW, TABLA.yTop - (i + 0.5) * TABLA.celdaH];

function texTabla() {
  const T = TABLA, pxm = 533;
  const W = Math.round(T.panoW * pxm), H = Math.round(T.panoH * pxm);
  return texturaPropia('aula_tabla_9x9', null, [W, H], (g, w, h, r) => {
    // pizarra verde-azulada oscura con polvo de tiza
    const fondo = g.createLinearGradient(0, 0, w, h);
    fondo.addColorStop(0, '#2f7a58'); fondo.addColorStop(1, '#23624a');
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 90; k++) {
      g.fillStyle = `rgba(210,235,235,${0.015 + r() * 0.03})`;
      g.beginPath(); g.ellipse(r() * w, r() * h, 60 + r() * 220, 14 + r() * 40, (r() - 0.5) * 0.8, 0, 7); g.fill();
    }
    const px = (x, y) => [(x - (-T.panoW / 2)) * pxm, (T.panoH / 2 - y) * pxm];
    const tiza = (txt, cx, cy, tam, color) => {
      g.font = `800 ${tam}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillText(txt, cx + 3, cy + 3);
      g.fillStyle = color; g.fillText(txt, cx, cy);
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillText(txt, cx + (r() - 0.5) * 3, cy + (r() - 0.5) * 3);
    };
    // título
    const [tx, ty] = px(0, 1.085);
    tiza('TIMES TABLE', tx, ty, 78, '#ffe98a');
    // rejilla (líneas de tiza algo temblorosas)
    g.strokeStyle = 'rgba(235,245,245,0.8)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let i = 0; i <= 10; i++) {
      const [ax, ay] = px(T.x0, T.yTop - i * T.celdaH), [bx, by] = px(T.x0 + 10 * T.celdaW, T.yTop - i * T.celdaH);
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by + (r() - 0.5) * 3); g.stroke();
    }
    for (let j = 0; j <= 10; j++) {
      const [ax, ay] = px(T.x0 + j * T.celdaW, T.yTop), [bx, by] = px(T.x0 + j * T.celdaW, T.yTop - 10 * T.celdaH);
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx + (r() - 0.5) * 3, by); g.stroke();
    }
    // cabecera (amarilla) y productos (blancos)
    const [cx0, cy0] = (() => { const [x, y] = centroCelda(0, 0); return px(x, y); })();
    tiza('×', cx0, cy0, 70, '#ff9a7a');
    for (let k = 1; k <= 9; k++) {
      const [x1, y1] = px(...centroCelda(0, k)); tiza(String(k), x1, y1, 74, '#ffe98a');
      const [x2, y2] = px(...centroCelda(k, 0)); tiza(String(k), x2, y2, 74, '#ffe98a');
    }
    const hueco = (i, j) => T.huecos.some(([a, b]) => a === i && b === j);
    for (let i = 1; i <= 9; i++) for (let j = 1; j <= 9; j++) {
      const [x, y] = px(...centroCelda(i, j));
      if (hueco(i, j)) {
        // casilla en blanco con un borde rojo apagado
        g.strokeStyle = 'rgba(190,70,70,0.85)'; g.lineWidth = 7;
        g.strokeRect(x - T.celdaW * pxm / 2 + 8, y - T.celdaH * pxm / 2 + 8, T.celdaW * pxm - 16, T.celdaH * pxm - 16);
        continue;
      }
      tiza(String(i * j), x, y, 70, '#f4fbfb');
    }
  });
}

registrar('aula_tabla', {
  mundo: 'actual',
  desc: 'Pizarra de pared de 4 × 2,6 m (origen en su CENTRO, espalda en z = 0, mira a +Z) con la tabla de multiplicar 9×9 a tiza y cinco casillas en blanco con borde rojo apagado. partes.halo0..halo4 (ocultas): marco y relleno rojo brillante sobre cada hueco, `visible = true` las enciende. partes.resultado (oculta): cartel rojo «1.33373» torcido. Las celdas de los huecos son (fila, columna) [3,3] [3,7] [5,5] [7,3] [7,7].',
  op: { resultado: '1.33373', marco: '#8a5a33' },
}, (o) => {
  const T = TABLA, p = new Pieza('aula_tabla');
  const z = T.zFrente;
  // marco de madera, bandeja con tizas y borrador
  p.caja({ tam: [T.ancho, T.alto, 0.08], en: [0, 0, 0.04], centro: true, color: o.marco });
  p.plano({ tam: [T.panoW, T.panoH], en: [0, 0, z - 0.005], textura: texTabla(), emite: true, fuerza: 0.95, sombra: false });
  p.caja({ tam: [T.ancho * 0.96, 0.05, 0.16], en: [0, -T.alto / 2 - 0.02, 0.1], centro: true, color: '#6e4524' });
  [['#fff6e0', -1.3], ['#ffe98a', -1.15], ['#ff9a7a', -0.98], ['#9ad7ff', -0.85]].forEach(([c, x], k) =>
    p.cilindro({ radio: 0.011, alto: 0.1, lados: 6, en: [x, -T.alto / 2 + 0.0, 0.14], gira: [0, 90 + k * 12, 90], centro: true, color: c, sombra: false }));
  p.caja({ tam: [0.2, 0.05, 0.07], en: [1.15, -T.alto / 2 + 0.035, 0.12], centro: true, color: '#b8a58a' });
  p.caja({ tam: [0.2, 0.02, 0.07], en: [1.15, -T.alto / 2 + 0.07, 0.12], centro: true, color: '#3a3a44', funde: true });
  // un charco de luz fría sobre la pizarra (sin él, de noche queda plana)
  p.luz({ en: [0, -0.2, 1.4], color: '#cfe6ff', fuerza: 1.1, alcance: 5 });

  // halos de los cinco huecos: relleno rojo que emite + marco más claro
  T.huecos.forEach(([i, j], k) => {
    const [cx, cy] = centroCelda(i, j);
    const h = p.parte('halo' + k, { en: [cx, cy, z] });
    const w = T.celdaW - 0.03, a = T.celdaH - 0.03, e = 0.022;
    h.plano({ tam: [w, a], en: [0, 0, 0.004], color: '#ff2a2a', emite: '#ff2a2a', fuerza: 1.5, sombra: false });
    h.caja({ tam: [w + 0.02, e, 0.016], en: [0, a / 2, 0.012], centro: true, color: '#ff6f5e', emite: '#ff4a3a', fuerza: 3, sombra: false });
    h.caja({ tam: [w + 0.02, e, 0.016], en: [0, -a / 2, 0.012], centro: true, color: '#ff6f5e', emite: '#ff4a3a', fuerza: 3, sombra: false });
    h.caja({ tam: [e, a, 0.016], en: [-w / 2, 0, 0.012], centro: true, color: '#ff6f5e', emite: '#ff4a3a', fuerza: 3, sombra: false });
    h.caja({ tam: [e, a, 0.016], en: [w / 2, 0, 0.012], centro: true, color: '#ff6f5e', emite: '#ff4a3a', fuerza: 3, sombra: false });
  });
  // el resultado torcido, en rojo, grande, sobre el centro de la rejilla
  const res = p.parte('resultado', { en: [0.0, -0.05, z + 0.03], gira: [0, 0, -6] });
  const texRes = texturaPropia('aula_resultado:' + o.resultado, null, [640, 200], (g, w, h) => {
    g.fillStyle = '#2a0509'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ff3b30'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
    g.font = '900 128px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ff3b30'; g.fillText(o.resultado, w / 2, h / 2 + 6);
  });
  res.plano({ tam: [2.0, 0.625], en: [0, 0, 0], textura: texRes, emite: true, fuerza: 1.25, sombra: false });
  const g = p.fin();
  for (let k = 0; k < 5; k++) g.userData.partes['halo' + k].visible = false;
  g.userData.partes.resultado.visible = false;
  return g;
});

registrar('aula_bola', {
  mundo: 'actual',
  desc: 'Bola/pastilla amarilla brillante de 0,22 m (origen en su CENTRO). Oculta de entrada: el plano la mueve y la enciende con visible = true.',
  op: { radio: 0.11, color: '#ffd21f', oculta: true },
}, (o) => {
  const p = new Pieza('aula_bola');
  p.esfera({ radio: o.radio, en: [0, 0, 0], color: o.color, emite: '#ffc400', fuerza: 2.2, lados: 18 });
  p.esfera({ radio: o.radio * 0.34, en: [-o.radio * 0.35, o.radio * 0.4, o.radio * 0.7], color: '#fffbe0', emite: '#fffbe0', fuerza: 2.4, lados: 8, sombra: false });
  const g = p.fin();
  if (o.oculta) g.visible = false;
  return g;
});
