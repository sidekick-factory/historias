// Terminal de 1986: monitor de tubo beis sobre su caja, con texto verde de fósforo en varias líneas (la última en ámbar).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function texCRT({ texto, acento, alerta, fondo }) {
  return texturaPropia('lab-crt:' + JSON.stringify({ texto, acento, alerta, fondo }), null, [512, 384], (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, 30, w / 2, h / 2, w * 0.7);
    gr.addColorStop(0, 'rgba(80,255,150,0.16)'); gr.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const lineas = String(texto).split('\n');
    let tam = Math.floor(((h - 50) / lineas.length) * 0.8);
    g.textBaseline = 'middle'; g.textAlign = 'left';
    const mide = () => { g.font = `900 ${tam}px Nunito, sans-serif`; return Math.max(...lineas.map((l) => g.measureText(l).width)); };
    while (mide() > w - 56 && tam > 12) tam -= 2;
    lineas.forEach((l, i) => {
      const y = 25 + (i + 0.5) * ((h - 50) / lineas.length);
      const ult = i === lineas.length - 1 && lineas.length > 1;
      g.fillStyle = ult ? alerta : acento; g.fillText(l, 28, y);
      if (ult) { const m = g.measureText(l).width; g.fillRect(28 + m + 12, y - tam * 0.36, tam * 0.45, tam * 0.72); }   // cursor
    });
    g.fillStyle = 'rgba(0,0,0,0.22)'; for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2);
  });
}

registrar('laboratorio_terminal', {
  mundo: 'actual',
  desc: 'Terminal de 1986 para poner SOBRE una mesa (y = tablero): caja beis, monitor de tubo con pantalla verde (texto en varias líneas con \\n; la última en ámbar con cursor) y teclado. Mira a +Z; pantalla centrada a 0,31 m del tablero.',
  op: { texto: 'USER: ???\nTIME 0:09\n$0.75', color: '#e6dcc3', acento: '#6dff9e', alerta: '#ffc23d', fondo: '#06140c', luz: true, colorLuz: '#a8ffc8', fuerza: 1.3 },
}, (o) => {
  const p = new Pieza('laboratorio_terminal');
  const c = o.color, oscuro = tono(c, 0.72);
  // caja del ordenador
  p.caja({ tam: [0.54, 0.11, 0.42], en: [0, 0, 0], color: c });
  p.caja({ tam: [0.2, 0.018, 0.01], en: [0.12, 0.05, 0.211], color: '#2c2e3a', funde: true });   // disquetera
  p.caja({ tam: [0.2, 0.018, 0.01], en: [0.12, 0.022, 0.211], color: '#2c2e3a', funde: true });
  p.caja({ tam: [0.025, 0.012, 0.01], en: [-0.22, 0.05, 0.212], emite: '#ff4a3d', fuerza: 3, sombra: false });   // piloto
  // monitor de tubo
  p.caja({ tam: [0.5, 0.41, 0.36], en: [0, 0.11, 0.02], color: c });
  p.caja({ tam: [0.38, 0.3, 0.2], en: [0, 0.155, -0.24], color: oscuro });
  p.caja({ tam: [0.43, 0.335, 0.012], en: [0, 0.148, 0.2], color: '#3a3a44', funde: true });
  p.plano({ tam: [0.39, 0.295], en: [0, 0.315, 0.208], textura: texCRT(o), emite: true, fuerza: 1.6 });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.035, 0.018, 0.01], en: [0.16 - i * 0.045, 0.122, 0.205], color: i === 0 ? '#2f9e5a' : oscuro, funde: true });
  // teclado
  p.caja({ tam: [0.5, 0.035, 0.17], en: [0, 0, 0.32], gira: [5, 0, 0], color: c });
  for (let f = 0; f < 4; f++) p.caja({ tam: [0.44, 0.012, 0.028], en: [0, 0.034, 0.262 + f * 0.036], gira: [5, 0, 0], color: f === 3 ? '#8b8fa0' : '#f6f1e3', funde: true });
  if (o.luz) p.luz({ en: [0, 0.35, 0.6], color: o.colorLuz, fuerza: o.fuerza, alcance: 3.5 });
  return p.fin();
});
