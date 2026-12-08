// Terminal de laboratorio de los años ochenta: monitor beige de tubo con pantalla que emite, teclado delante.
// Se pone SOBRE una mesa (y = tablero). Mira a +Z. Opciones: titulo, texto, traza (línea de rastreo), acento, fondo.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono, rgba } = util;

function texPantalla(o) {
  return texturaPropia('lab_term:' + JSON.stringify(o), null, [512, 384], (g, w, h, r) => {
    g.fillStyle = o.fondo; g.fillRect(0, 0, w, h);
    // barra de título
    g.fillStyle = o.acento; g.fillRect(0, 0, w, 50);
    g.fillStyle = o.fondo; g.textAlign = 'left'; g.textBaseline = 'middle';
    let tam = 34; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(o.titulo).width > w - 40 && tam > 14) { tam -= 2; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillText(o.titulo, 20, 27);
    if (o.traza) {
      // rejilla y línea verde que avanza y se corta
      g.strokeStyle = rgba(o.acento, 0.22); g.lineWidth = 2;
      for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(24, 70 + i * 36); g.lineTo(w - 24, 70 + i * 36); g.stroke(); }
      for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(24 + i * 58, 70); g.lineTo(24 + i * 58, 286); g.stroke(); }
      g.strokeStyle = o.acento; g.lineWidth = 8; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
      let y = 250; g.moveTo(30, y);
      for (let x = 30; x <= 410; x += 26) { y = Math.max(96, Math.min(262, y - 8 + r.entre(-22, 14))); g.lineTo(x, y); }
      g.stroke();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(410, y, 11, 0, 7); g.fill();
      g.fillStyle = o.acento; g.textAlign = 'center'; g.font = `900 46px Nunito, sans-serif`;
      g.fillText(o.texto, w / 2, 336);
    } else {
      g.fillStyle = o.acento; g.textAlign = 'center'; g.textBaseline = 'middle';
      let t2 = 112; g.font = `900 ${t2}px Nunito, sans-serif`;
      while (g.measureText(o.texto).width > w - 50 && t2 > 20) { t2 -= 4; g.font = `900 ${t2}px Nunito, sans-serif`; }
      g.fillText(o.texto, w / 2, 170);
      // renglones de datos
      for (let i = 0; i < 4; i++) {
        let x = 30; const y = 250 + i * 30;
        while (x < 30 + r.entre(200, 440)) { const l = r.entre(20, 80); g.fillStyle = rgba(o.acento, r() < 0.3 ? 1 : 0.55); g.fillRect(x, y, l, 11); x += l + 12; }
      }
    }
    // líneas de barrido
    g.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  }, o.semilla);
}

registrar('lab_terminal', {
  mundo: 'actual',
  desc: 'Terminal de laboratorio de los 80: monitor beige de tubo con pantalla que emite (titulo, texto, traza: línea verde de rastreo) y teclado. Sobre una mesa.',
  op: { titulo: 'TERMINAL', texto: 'READY', traza: false, acento: '#49ffa1', fondo: '#04170f', carcasa: '#e9dfc4', luz: false, fuerza: 1.2, colorLuz: null, semilla: 1 },
}, (o) => {
  const p = new Pieza('lab_terminal');
  const c = o.carcasa;
  p.cilindro({ radio: 0.13, alto: 0.03, lados: 16, color: tono(c, 0.8) });
  p.caja({ tam: [0.46, 0.38, 0.30], en: [0, 0.05, 0], color: c });
  p.caja({ tam: [0.34, 0.28, 0.22], en: [0, 0.10, -0.24], color: tono(c, 0.92) });
  p.caja({ tam: [0.40, 0.32, 0.02], en: [0, 0.08, 0.15], color: tono(c, 0.6), funde: false });
  p.plano({ tam: [0.37, 0.28], en: [0, 0.05 + 0.19, 0.162], textura: texPantalla({ titulo: o.titulo, texto: o.texto, traza: o.traza, acento: o.acento, fondo: o.fondo, semilla: o.semilla }), emite: true, fuerza: 1.9 });
  p.cilindro({ radio: 0.008, alto: 0.01, centro: true, gira: [90, 0, 0], lados: 8, en: [0.19, 0.075, 0.158], emite: '#ff5a5a', fuerza: 2.6, sombra: false });
  // teclado
  p.caja({ tam: [0.44, 0.025, 0.15], en: [0, 0, 0.30], gira: [6, 0, 0], color: tono(c, 0.95) });
  for (let f = 0; f < 3; f++) p.caja({ tam: [0.40, 0.012, 0.028], en: [0, 0.028 + f * 0.003, 0.26 + f * 0.04], gira: [6, 0, 0], color: f === 1 ? '#c3b99a' : '#f7f1de', funde: true });
  if (o.luz) p.luz({ en: [0, 0.4, 0.6], color: o.colorLuz || o.acento, fuerza: o.fuerza, alcance: 4.2 });
  return p.fin();
});
