// Plató «laboratorio»: terminal de los ochenta (monitor de tubo beis con su teclado), con la pantalla de fósforo
// que dice lo que cuenta la historia. Va SOBRE una mesa (y = tablero). La pantalla mira a +Z.
// `texto` admite saltos de línea ('\n'); `titulo` es la línea pequeña de arriba. partes.cursor parpadea solo.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';
import { tono } from '../motor/src/util.js';

function texTerminal(texto, titulo, acento, fondo) {
  return texturaPropia(`laboratorio-terminal:${texto}:${titulo}:${acento}:${fondo}`, null, [512, 384], (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    // halo del tubo: más claro en el centro
    const rad = g.createRadialGradient(w / 2, h / 2, 30, w / 2, h / 2, w * 0.62);
    rad.addColorStop(0, 'rgba(255,255,255,0.10)'); rad.addColorStop(1, 'rgba(0,0,0,0.35)');
    g.fillStyle = rad; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (titulo) {
      g.font = `900 34px ${FUENTE}, monospace`; g.fillStyle = acento; g.globalAlpha = 0.75;
      g.fillText(titulo, w / 2, 40); g.globalAlpha = 1;
      g.fillRect(40, 64, w - 80, 4);
    }
    const lineas = String(texto || '').split('\n');
    const zona = titulo ? [84, h - 30] : [30, h - 30];
    let tam = Math.min(150, ((zona[1] - zona[0]) / lineas.length) * 0.82);
    const ancho = () => Math.max(...lineas.map((l) => g.measureText(l).width));
    g.font = `900 ${tam}px ${FUENTE}, monospace`;
    while (ancho() > w - 48 && tam > 18) { tam -= 4; g.font = `900 ${tam}px ${FUENTE}, monospace`; }
    const paso = tam * 1.12, y0 = (zona[0] + zona[1]) / 2 - ((lineas.length - 1) * paso) / 2;
    g.shadowColor = acento; g.shadowBlur = 14; g.fillStyle = acento;
    lineas.forEach((l, i) => g.fillText(l, w / 2, y0 + i * paso));
    g.shadowBlur = 0;
    // líneas de barrido
    g.fillStyle = 'rgba(0,0,0,0.22)';
    for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
    // brillo del cristal
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.18, h); g.lineTo(0, h); g.fill();
  });
}

registrar('laboratorio_terminal', {
  mundo: 'actual',
  desc: 'Terminal de tubo de los ochenta (0,52 m de ancho, 0,5 de alto) con teclado, para poner sobre una mesa. Pantalla de fósforo con `texto` (admite \\n) y `titulo` pequeño; partes.cursor parpadea. Mira a +Z.',
  op: { texto: 'READY', titulo: '', acento: '#5dff8f', fondo: '#03200f', color: '#ddd3b6', luz: false, colorLuz: null, fuerza: 1.2, alcance: 3.2, teclado: true },
}, (o) => {
  const p = new Pieza('laboratorio_terminal');
  const c = o.color, W = 0.52, H = 0.44, D = 0.4, y0 = 0.05;
  p.caja({ tam: [0.36, y0, 0.3], en: [0, 0, -0.04], color: tono(c, 0.8) });                    // peana
  p.caja({ tam: [W, H, D], en: [0, y0, 0], color: c });                                          // caja del tubo
  p.caja({ tam: [W * 0.72, H * 0.74, 0.24], en: [0, y0 + 0.05, -D / 2 - 0.11], color: tono(c, 0.9) });   // culo del tubo
  p.caja({ tam: [W - 0.06, H - 0.07, 0.02], en: [0, y0 + 0.045, D / 2], color: '#2a2b33', funde: true }); // marco oscuro
  const sw = W - 0.1, sh = H - 0.13;
  p.plano({ tam: [sw, sh], en: [0, y0 + 0.045 + 0.035 + sh / 2, D / 2 + 0.012], textura: texTerminal(o.texto, o.titulo, o.acento, o.fondo), emite: true, fuerza: 1.7, sombra: false });
  // cursor que parpadea, en la esquina de abajo
  const cur = p.parte('cursor', { en: [sw / 2 - 0.05, y0 + 0.1, D / 2 + 0.016] });
  cur.caja({ tam: [0.03, 0.012, 0.004], emite: o.acento, fuerza: 2.4, sombra: false, tinta: false });
  p.anima((t, g) => { const k = g.userData.partes.cursor; if (k) k.visible = Math.floor(t * 2.2) % 2 === 0; });
  // rejilla de ventilación y piloto
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.012, 0.16, 0.03], en: [W / 2 + 0.002, y0 + 0.16, -0.12 + i * 0.07], color: tono(c, 0.7), funde: true });
  p.caja({ tam: [0.025, 0.025, 0.01], en: [W / 2 - 0.05, y0 + 0.012, D / 2 + 0.005], emite: '#ff4040', fuerza: 3, sombra: false, funde: true });
  if (o.teclado) {
    p.caja({ tam: [0.5, 0.045, 0.19], en: [0, 0, D / 2 + 0.16], gira: [5, 0, 0], color: c });
    for (let f = 0; f < 4; f++) p.caja({ tam: [0.44, 0.012, 0.03], en: [0, 0.045, D / 2 + 0.09 + f * 0.04], gira: [5, 0, 0], color: f === 3 ? '#8a8f9c' : '#5b5f6b', funde: true });
  }
  if (o.luz) p.luz({ en: [0, y0 + 0.3, D / 2 + 0.45], color: o.colorLuz || o.acento, fuerza: o.fuerza, alcance: o.alcance });
  return p.fin();
});
