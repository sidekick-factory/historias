// Pantallas de la guarida: el monitor grande de pared con el mapa militar y el monitor de la búsqueda «NUCLEAR».
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito, sans-serif';

// continentes toscos en coordenadas 0..1 del mapa
const TIERRAS = [
  [[0.06, 0.2], [0.2, 0.14], [0.3, 0.2], [0.32, 0.34], [0.26, 0.46], [0.2, 0.5], [0.12, 0.38], [0.05, 0.3]],
  [[0.24, 0.55], [0.32, 0.54], [0.36, 0.7], [0.3, 0.9], [0.26, 0.8]],
  [[0.44, 0.18], [0.56, 0.16], [0.6, 0.26], [0.54, 0.34], [0.46, 0.32]],
  [[0.46, 0.38], [0.58, 0.38], [0.62, 0.55], [0.54, 0.78], [0.48, 0.6]],
  [[0.6, 0.16], [0.82, 0.14], [0.94, 0.26], [0.86, 0.42], [0.74, 0.4], [0.66, 0.3]],
  [[0.8, 0.62], [0.92, 0.62], [0.9, 0.76], [0.8, 0.74]],
];

function texMapa(semilla) {
  return texturaPropia('guarida:mapa:' + semilla, null, [640, 360], (g, w, h, r) => {
    g.fillStyle = '#04122c'; g.fillRect(0, 0, w, h);
    // cabecera roja
    g.fillStyle = '#d3122b'; g.fillRect(0, 0, w, 52);
    g.fillStyle = '#ffffff'; g.font = `900 34px ${F}`; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText('ACCESO MILITAR', 18, 28);
    g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(w - 40, 10); g.lineTo(w - 18, 42); g.lineTo(w - 62, 42); g.closePath(); g.fill();
    g.fillStyle = '#d3122b'; g.fillRect(w - 42, 20, 5, 12); g.fillRect(w - 42, 35, 5, 4);
    // mapa
    const mx = 14, my = 66, mw = 410, mh = 280;
    g.fillStyle = '#071e44'; g.fillRect(mx, my, mw, mh);
    g.strokeStyle = 'rgba(80,220,255,0.28)'; g.lineWidth = 1.5;
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(mx + (i * mw) / 8, my); g.lineTo(mx + (i * mw) / 8, my + mh); g.stroke(); }
    for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(mx, my + (i * mh) / 5); g.lineTo(mx + mw, my + (i * mh) / 5); g.stroke(); }
    g.fillStyle = '#1fa3d8'; g.strokeStyle = '#7fe8ff'; g.lineWidth = 2.5;
    for (const t of TIERRAS) { g.beginPath(); t.forEach(([x, y], i) => (i ? g.lineTo(mx + x * mw, my + y * mh) : g.moveTo(mx + x * mw, my + y * mh))); g.closePath(); g.fill(); g.stroke(); }
    // bases: puntos rojos con anillos
    for (let i = 0; i < 9; i++) {
      const t = TIERRAS[Math.floor(r() * TIERRAS.length)], p = t[Math.floor(r() * t.length)];
      const x = mx + (p[0] * 0.8 + 0.1 * 0.5) * mw + r.entre(-8, 8), y = my + p[1] * mh + r.entre(-6, 6);
      g.strokeStyle = '#ff4b5c'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 13, 0, 7); g.stroke();
      g.fillStyle = '#ff4b5c'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
    }
    // trayectoria de misil
    g.strokeStyle = '#ffe14d'; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(mx + 70, my + 80); g.quadraticCurveTo(mx + 200, my - 10, mx + 330, my + 90); g.stroke(); g.setLineDash([]);
    // columna derecha: siglas
    const sig = ['NORAD', 'USAF', 'CENTCOM', 'NAVY', 'PENTAGON', 'SAC', 'NATO'];
    sig.forEach((s, i) => {
      const y = 70 + i * 40;
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(440, y, 186, 34);
      g.fillStyle = i % 3 === 1 ? '#ff6b7a' : '#5cffa3'; g.font = `900 22px ${F}`; g.textAlign = 'left'; g.fillText(s, 450, y + 18);
      g.fillStyle = i % 3 === 1 ? '#ff6b7a' : '#5cffa3'; g.fillRect(560, y + 12, r.entre(24, 56), 10);
    });
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  }, semilla);
}

registrar('guarida_monitor_mil', { mundo: 'actual', desc: 'Monitor grande de pared con mapa y siglas militares («ACCESO MILITAR»). Espalda en z = 0, base en y = 0 (súbela con en). Emite.', op: { ancho: 2.6, color: '#16171f', luz: true, colorLuz: '#6fd6ff', fuerza: 2.0, semilla: 3 } }, (o) => {
  const w = o.ancho, h = w * 360 / 640 ;
  const p = new Pieza('guarida_monitor_mil');
  p.caja({ tam: [w + 0.16, h + 0.16, 0.06], en: [0, 0, 0.03], color: o.color });
  p.plano({ tam: [w, h], en: [0, h / 2 + 0.08, 0.07], textura: texMapa(o.semilla), emite: true, fuerza: 1.7 });
  // el marco y la pantalla: la caja va centrada en su base, así que la subimos
  if (o.luz) p.luz({ en: [0, h / 2, 1.3], color: o.colorLuz, fuerza: o.fuerza, alcance: 6 });
  return p.fin();
});

// ---------------------------------------------------------------------------------------------------------------------
const texBusca = (cursor) => texturaPropia('guarida:busca:' + (cursor ? 1 : 0), null, [512, 320], (g, w, h, r) => {
  g.fillStyle = '#031a14'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#0b3a2c'; g.fillRect(0, 0, w, 36);
  g.fillStyle = '#7dffb0'; g.font = `900 20px ${F}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('> BASE DE DATOS  //  CONEXIÓN SEGURA', 14, 19);
  // barra de búsqueda
  g.fillStyle = '#052b21'; g.fillRect(16, 60, w - 32, 96);
  g.strokeStyle = '#59ffa0'; g.lineWidth = 4; g.strokeRect(16, 60, w - 32, 96);
  g.fillStyle = '#c8ffe0'; g.font = `900 44px ${F}`; g.fillText('BUSCAR: NUCLEAR' + (cursor ? '_' : ''), 34, 110);
  // resultados
  for (let i = 0; i < 5; i++) {
    const y = 176 + i * 28;
    g.fillStyle = 'rgba(90,255,160,0.35)'; g.fillRect(20, y, 18, 14);
    g.fillStyle = i === 0 ? '#ffffff' : '#5cd69a'; g.fillRect(50, y + 2, r.entre(150, 330), 10);
  }
  g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.55, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
}, 1);

registrar('guarida_monitor_busca', { mundo: 'actual', desc: 'Monitor de sobremesa grande con la búsqueda «BUSCAR: NUCLEAR_» y cursor que parpadea. Sobre una mesa (y = tablero). Pantalla a +Z.', op: { ancho: 0.95, color: '#23252f', luz: true, colorLuz: '#7dffb0', fuerza: 2.2 } }, (o) => {
  const w = o.ancho, h = w * 320 / 512 ;
  const p = new Pieza('guarida_monitor_busca');
  p.cilindro({ radio: 0.14, alto: 0.02, lados: 14, color: o.color });
  p.caja({ tam: [0.07, 0.2, 0.04], en: [0, 0.02, -0.03], color: '#3a3d4a' });
  p.caja({ tam: [w + 0.06, h + 0.06, 0.05], en: [0, 0.2, 0], color: o.color });
  p.plano({ tam: [w, h], en: [0, 0.2 + (h + 0.06) / 2, 0.027], textura: texBusca(false), emite: true, fuerza: 1.9 });
  const c = p.parte('cursor', { en: [0, 0, 0] });
  c.plano({ tam: [w, h], en: [0, 0.2 + (h + 0.06) / 2, 0.03], textura: texBusca(true), emite: true, fuerza: 1.9, funde: true });
  p.anima((t, g) => { const k = g.userData.partes.cursor; if (k) k.visible = Math.floor(t * 2.4) % 2 === 0; });
  if (o.luz) p.luz({ en: [0, 0.5, 0.7], color: o.colorLuz, fuerza: o.fuerza, alcance: 4 });
  return p.fin();
});
