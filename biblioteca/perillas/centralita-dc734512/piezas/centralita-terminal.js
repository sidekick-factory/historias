// Terminal de texto de los 80 (monitor de fósforo verde con teclado) para poner SOBRE una mesa.
// Origen = centro de la base sobre el tablero, la pantalla mira a +Z. ~0,46 m de ancho.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texPantalla(texto, acento, fondo) {
  return texturaPropia('centralita_term:' + texto + acento + fondo, null, [512, 384], (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.05)';
    for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
    const lineas = String(texto).split('\n');
    const tam = Math.min(70, Math.floor((h - 70) / Math.max(3, lineas.length)));
    g.fillStyle = acento; g.textBaseline = 'top'; g.textAlign = 'left';
    g.font = `900 ${tam}px Nunito, sans-serif`;
    lineas.forEach((l, i) => g.fillText(l, 34, 34 + i * tam * 1.12));
    g.fillRect(34, h - 78, 30, 12);       // cursor
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  });
}

registrar('centralita_terminal', {
  mundo: 'actual',
  desc: 'Terminal de fósforo verde con teclado, para una mesa: `texto` (varias líneas con \\n) sale en la pantalla; `luz` da charco verde.',
  op: { texto: 'TRACE:\nLINE 7 >>', acento: '#5cffa0', fondo: '#06241a', color: '#f0e2bd', luz: false, fuerza: 0.9 },
}, (o) => {
  const p = new Pieza('centralita_terminal');
  // peana y carcasa
  p.caja({ tam: [0.3, 0.035, 0.26], en: [0, 0, -0.04], color: '#d3c196' });
  p.caja({ tam: [0.44, 0.36, 0.34], en: [0, 0.035, -0.04], color: o.color });
  p.caja({ tam: [0.32, 0.26, 0.16], en: [0, 0.07, -0.26], color: o.color, funde: true });
  p.caja({ tam: [0.46, 0.03, 0.02], en: [0, 0.25, 0.13], color: '#e8742c', funde: true, tinta: false });   // franja naranja
  // bisel y pantalla
  p.caja({ tam: [0.38, 0.30, 0.02], en: [0, 0.065, 0.13], color: '#2b2f40' });
  p.plano({ tam: [0.33, 0.25], en: [0, 0.215, 0.1425], textura: texPantalla(o.texto, o.acento, o.fondo), emite: true, fuerza: 1.5, sombra: false });
  p.esfera({ radio: 0.012, en: [0.18, 0.078, 0.145], color: '#ff4d5e', emite: '#ff4d5e', fuerza: 2, tinta: false, lados: 8 });
  // teclado
  p.caja({ tam: [0.44, 0.03, 0.15], en: [0, 0, 0.27], gira: [6, 0, 0], color: '#d9cfae' });
  for (let f = 0; f < 3; f++) for (let c = 0; c < 10; c++) {
    p.caja({ tam: [0.032, 0.012, 0.026], en: [-0.18 + c * 0.04, 0.03 + f * 0.004, 0.235 + f * 0.034], gira: [6, 0, 0], color: (c + f) % 7 === 0 ? '#e8742c' : '#fff8e6', tinta: false });
  }
  if (o.luz) p.luz({ en: [0, 0.3, 0.6], color: '#7dffb8', fuerza: o.fuerza, alcance: 3.2 });
  return p.fin();
});
