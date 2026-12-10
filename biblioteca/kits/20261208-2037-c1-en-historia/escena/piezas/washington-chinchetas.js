// Gran mapa de pared del Pacífico con chinchetas rojas (plató washington): marco de nogal, mapa pintado (Asia a la izquierda,
// América del Norte a la derecha) y chinchetas grandes en Hawái, California y Alaska (+ Midway, oculta salvo `midway: true`).
// Trasera en z = 0, origen en el centro del mapa, mira a +Z. 2,6 × 1,8 m por defecto.
// partes: chin_hawai, chin_california, chin_alaska, chin_midway (grupos con su pivote en la cabeza; `visible` se puede cambiar).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

// fracciones (u a la derecha, v hacia abajo) de cada sitio en el mapa
export const PUNTOS = { hawai: [0.30, 0.64], california: [0.715, 0.47], alaska: [0.66, 0.12], midway: [0.155, 0.52] };

function poligono(g, pts, w, h) {
  g.beginPath();
  pts.forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](u * w, v * h));
  g.closePath(); g.fill(); g.stroke();
}

function texMapa() {
  return texturaPropia('washington:mapa-pacifico', null, [1300, 900], (g, w, h, r) => {
    // mar
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3c92d6'); gr.addColorStop(1, '#2468b4');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // olas / paralelos y meridianos
    g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 2;
    for (let i = 1; i < 10; i++) { g.beginPath(); g.moveTo(0, h * i / 10); g.lineTo(w, h * i / 10); g.stroke(); }
    for (let i = 1; i < 14; i++) { g.beginPath(); g.moveTo(w * i / 14, 0); g.lineTo(w * i / 14, h); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 3;
    for (let i = 0; i < 26; i++) {
      const x = r.entre(60, w - 60), y = r.entre(60, h - 60);
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 10, x + 28, y); g.quadraticCurveTo(x + 42, y + 10, x + 56, y); g.stroke();
    }
    // tierra
    g.lineWidth = 5; g.strokeStyle = '#6a4a22';
    g.fillStyle = '#e8d089';
    // América del Norte (derecha)
    poligono(g, [[1, 0], [0.60, 0], [0.54, 0.06], [0.58, 0.11], [0.52, 0.16], [0.61, 0.15], [0.65, 0.21], [0.67, 0.28], [0.69, 0.35],
      [0.70, 0.42], [0.69, 0.48], [0.71, 0.56], [0.75, 0.64], [0.82, 0.73], [0.90, 0.81], [1, 0.88]], w, h);
    g.fillStyle = '#9fc464';
    poligono(g, [[1, 0.1], [0.80, 0.12], [0.78, 0.30], [0.80, 0.52], [0.88, 0.70], [1, 0.80]], w, h);
    g.fillStyle = '#e8d089';
    g.beginPath(); g.moveTo(0.70 * w, 0.5 * h); g.lineTo(0.755 * w, 0.64 * h); g.lineTo(0.73 * w, 0.65 * h); g.closePath(); g.fill();
    // Asia (izquierda) y Japón
    poligono(g, [[0, 0], [0.13, 0], [0.17, 0.05], [0.12, 0.10], [0.08, 0.18], [0.05, 0.27], [0, 0.32]], w, h);
    g.fillStyle = '#e8d089';
    poligono(g, [[0.075, 0.30], [0.105, 0.30], [0.12, 0.38], [0.095, 0.47], [0.065, 0.50], [0.07, 0.40]], w, h);
    // Filipinas y Australia (abajo izquierda)
    poligono(g, [[0, 0.80], [0.13, 0.76], [0.22, 0.83], [0.18, 0.93], [0.08, 1], [0, 1]], w, h);
    // islas del Pacífico
    g.fillStyle = '#e8d089';
    const islas = [[0.30, 0.64, 22, 12], [0.325, 0.665, 16, 10], [0.275, 0.62, 12, 8], [0.155, 0.52, 12, 9], [0.36, 0.78, 9, 7], [0.46, 0.70, 10, 7], [0.53, 0.58, 10, 7],
      [0.42, 0.40, 8, 6], [0.20, 0.66, 9, 6], [0.58, 0.86, 10, 7], [0.40, 0.90, 9, 6]];
    for (const [u, v, rx, ry] of islas) { g.beginPath(); g.ellipse(u * w, v * h, rx, ry, 0.3, 0, 7); g.fill(); g.stroke(); }
    // ruta de barcos (discontinua)
    g.strokeStyle = '#ffe9a0'; g.lineWidth = 6; g.setLineDash([22, 16]);
    g.beginPath(); g.moveTo(0.11 * w, 0.40 * h); g.quadraticCurveTo(0.2 * w, 0.44 * h, 0.285 * w, 0.62 * h); g.stroke();
    g.beginPath(); g.moveTo(0.33 * w, 0.64 * h); g.quadraticCurveTo(0.5 * w, 0.6 * h, 0.69 * w, 0.50 * h); g.stroke();
    g.setLineDash([]);
    // círculos rojos de aviso alrededor de los tres sitios
    g.strokeStyle = '#ff2a2a'; g.lineWidth = 7;
    for (const k of ['hawai', 'california', 'alaska']) {
      const [u, v] = PUNTOS[k]; g.beginPath(); g.arc(u * w, v * h, 62, 0, 7); g.stroke();
    }
    // rótulos
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(255,255,255,0.85)'; g.font = 'italic 700 84px Georgia, serif'; g.fillText('PACIFIC  OCEAN', w * 0.43, h * 0.30);
    g.font = '700 38px Georgia, serif';
    g.fillStyle = '#4a2f12';
    g.fillText('ALASKA', w * 0.70, h * 0.045); g.fillText('JAPAN', w * 0.075, h * 0.56); g.fillText('U.S.A.', w * 0.88, h * 0.40);
    g.fillStyle = '#ffffff'; g.font = '700 40px Georgia, serif';
    g.fillText('HAWAII', w * 0.30, h * 0.755); g.fillText('MIDWAY', w * 0.155, h * 0.60); g.fillText('CALIF.', w * 0.64, h * 0.575);
    // rosa de los vientos
    g.save(); g.translate(w * 0.9, h * 0.92); g.fillStyle = '#fff6dc'; g.strokeStyle = '#6a4a22'; g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#c9202f'; g.beginPath(); g.moveTo(0, -46); g.lineTo(12, 0); g.lineTo(-12, 0); g.closePath(); g.fill();
    g.fillStyle = '#1b3b9a'; g.beginPath(); g.moveTo(0, 46); g.lineTo(12, 0); g.lineTo(-12, 0); g.closePath(); g.fill();
    g.restore();
    // borde de cartografía
    g.strokeStyle = '#f6e9c4'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  });
}

registrar('washington_chinchetas', {
  mundo: 'comun',
  desc: 'Gran mapa de pared del Pacífico (2,6×1,8 m) con marco de nogal y tres chinchetas rojas enormes en Hawái, California y Alaska (midway: true añade una cuarta en Midway). Trasera en z=0, origen en el centro. partes.chin_hawai / chin_california / chin_alaska / chin_midway.',
  op: { ancho: 2.6, alto: 1.8, marco: '#6b3a1c', midway: false, chinchetas: true },
}, (o) => {
  const p = new Pieza('washington_chinchetas');
  const W = o.ancho, H = o.alto, g = 0.09;
  p.caja({ tam: [W + g * 2, H + g * 2, 0.06], en: [0, 0, 0.03], centro: true, color: o.marco });
  p.caja({ tam: [W + g * 0.7, H + g * 0.7, 0.03], en: [0, 0, 0.065], centro: true, color: tono(o.marco, 0.68), funde: true });
  p.plano({ tam: [W, H], en: [0, 0, 0.083], textura: texMapa(), funde: true });
  // placa de latón y listón superior
  p.caja({ tam: [0.5, 0.07, 0.05], en: [0, H / 2 + g + 0.03, 0.03], centro: true, color: '#d9a92f' });
  const pon = (nombre, [u, v]) => {
    const x = (u - 0.5) * W, y = (0.5 - v) * H;
    const c = p.parte(nombre, { en: [x, y, 0.09] });
    c.cilindro({ radio: 0.012, alto: 0.07, lados: 6, gira: [90, 0, 0], en: [0, 0, 0], color: '#9a9aa8', tinta: false });
    c.cilindro({ radio: 0.05, radio2: 0.032, alto: 0.04, lados: 14, gira: [90, 0, 0], en: [0, 0, 0.07], color: '#d4141f' });
    c.esfera({ radio: 0.082, en: [0, 0, 0.125], lados: 14, color: '#e8101c', emite: '#ff2a30', fuerza: 0.55 });
    c.esfera({ radio: 0.026, en: [-0.028, 0.032, 0.195], lados: 8, color: '#ffd5d5', emite: '#ffffff', fuerza: 0.8, tinta: false });
    return c;
  };
  if (o.chinchetas) {
    pon('chin_hawai', PUNTOS.hawai); pon('chin_california', PUNTOS.california); pon('chin_alaska', PUNTOS.alaska);
  }
  pon('chin_midway', PUNTOS.midway);
  const grupo = p.fin();
  grupo.userData.partes.chin_midway.visible = !!o.midway;
  return grupo;
});
