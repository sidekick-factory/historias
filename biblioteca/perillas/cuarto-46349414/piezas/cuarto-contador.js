// El televisor-contador de la pared del cuarto de Samy: pantalla de 1,7 m con el número enorme y su rótulo debajo.
// Tres copias idénticas en el mismo sitio (tv_millon, tv_200, tv_400); solo se ve una cada vez.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

function pantallaContador({ numero, rotulo, acento, fondo }) {
  return texturaPropia('cuarto_contador:' + JSON.stringify({ numero, rotulo, acento, fondo }), null, [1024, 592], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, fondo); gr.addColorStop(1, '#050818');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // cuadrícula tenue y barras de «actividad» al fondo
    g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2;
    for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, (i * h) / 6); g.lineTo(w, (i * h) / 6); g.stroke(); }
    for (let i = 0; i < 24; i++) { const bh = 40 + ((i * 53) % 130) + i * 4; g.fillStyle = 'rgba(92,242,194,0.13)'; g.fillRect(24 + i * 41, h - bh - 8, 30, bh); }
    // franja superior con piloto «en directo»
    g.fillStyle = 'rgba(255,255,255,0.1)'; g.fillRect(0, 0, w, 62);
    g.fillStyle = '#ff3b30'; g.beginPath(); g.arc(48, 31, 14, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.font = '900 34px Nunito, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('LIVE', 76, 33);
    // número
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let tam = 330; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(numero).width > w - 70 && tam > 40) { tam -= 6; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillText(numero, w / 2 + 6, 266 + 8);
    g.fillStyle = acento; g.fillText(numero, w / 2, 266);
    // rótulo
    let t2 = 92; g.font = `900 ${t2}px Nunito, sans-serif`;
    while (g.measureText(rotulo).width > w - 90 && t2 > 24) { t2 -= 4; g.font = `900 ${t2}px Nunito, sans-serif`; }
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillText(rotulo, w / 2 + 4, 488 + 5);
    g.fillStyle = '#ffffff'; g.fillText(rotulo, w / 2, 488);
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.18, h); g.lineTo(0, h); g.fill();
  });
}

registrar('cuarto_contador', { mundo: 'actual', desc: 'Televisor de pared (espalda en z = 0, base en y = 0) con un contador gigante: `numero` y `rotulo` debajo. Emite y da su charco de luz.',
  op: { ancho: 1.7, numero: '1,000,000', rotulo: 'SOLICITUDES DE AMISTAD', acento: '#ffe14a', fondo: '#10205e', color: '#16171f', luz: true, colorLuz: '#a9c8ff', fuerza: 1.7 } }, (o) => {
  const p = new Pieza('cuarto_contador');
  const w = o.ancho, h = w * 0.58;
  p.caja({ tam: [w, h, 0.05], en: [0, 0, 0.035], color: o.color });
  p.plano({ tam: [w - 0.06, h - 0.06], en: [0, h / 2, 0.063], textura: pantallaContador(o), emite: true, fuerza: 1.55 });
  p.caja({ tam: [0.05, 0.012, 0.01], en: [w / 2 - 0.08, 0.012, 0.062], color: '#ff3b30', emite: '#ff3b30', fuerza: 3, tinta: false });
  if (o.luz) p.luz({ en: [0, h / 2, 0.9], color: o.colorLuz, fuerza: o.fuerza, alcance: 5.5 });
  return p.fin();
});
