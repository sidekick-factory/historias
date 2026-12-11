// La gran valla publicitaria de la avenida: marco de acero, pasarela con barandilla, focos y un cartel de 6 x 5 m
// (fondo claro, silueta negra de un smartphone sin logos y el lema). Origen = centro del cartel; mira a +Z.
// partes.cartel (la cara con el texto: el plató la expone también como id `cartel_valla`), partes.focos.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 6, H = 5;

function texCartel() {
  return texturaPropia('valla_apple:cartel', null, [1536, 1280], (g, w, h) => {
    // fondo casi blanco con un degradado muy suave
    const f = g.createLinearGradient(0, 0, 0, h);
    f.addColorStop(0, '#fbfaf6'); f.addColorStop(1, '#ece9e1');
    g.fillStyle = f; g.fillRect(0, 0, w, h);
    // silueta del teléfono: cuerpo negro, pantalla apenas más clara, isla de cámara, botones
    const cx = w / 2, top = 50, alto = 440, ancho = 222, r = 50;
    const rr = (x, y, a, b, rad) => { g.beginPath(); g.moveTo(x + rad, y); g.arcTo(x + a, y, x + a, y + b, rad); g.arcTo(x + a, y + b, x, y + b, rad); g.arcTo(x, y + b, x, y, rad); g.arcTo(x, y, x + a, y, rad); g.closePath(); };
    g.fillStyle = '#7d7f88'; rr(cx - ancho / 2 - 7, top + 100, 7, 50, 3); g.fill(); rr(cx - ancho / 2 - 7, top + 170, 7, 50, 3); g.fill(); rr(cx + ancho / 2, top + 130, 7, 80, 3); g.fill();
    g.fillStyle = '#0a0a0e'; rr(cx - ancho / 2, top, ancho, alto, r); g.fill();
    const p = g.createLinearGradient(cx - ancho / 2, top, cx + ancho / 2, top + alto);
    p.addColorStop(0, '#1f2538'); p.addColorStop(0.55, '#10131f'); p.addColorStop(1, '#171b2b');
    g.fillStyle = p; rr(cx - ancho / 2 + 14, top + 14, ancho - 28, alto - 28, r - 14); g.fill();
    g.fillStyle = '#0a0a0e'; rr(cx - 46, top + 24, 92, 28, 14); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(cx - ancho / 2 + 30, top + 290); g.lineTo(cx + ancho / 2 - 30, top + 120); g.lineTo(cx + ancho / 2 - 30, top + 200); g.lineTo(cx - ancho / 2 + 30, top + 370); g.closePath(); g.fill();
    // el lema
    const lineas = ['WHAT HAPPENS', 'ON YOUR iPHONE,', 'STAYS ON', 'YOUR iPHONE.'];
    let tam = 148;
    g.font = `900 ${tam}px Nunito, sans-serif`;
    while (Math.max(...lineas.map((l) => g.measureText(l).width)) > w - 150 && tam > 40) { tam -= 4; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const y0 = top + alto + 44 + tam * 0.85, paso = tam * 1.0;
    lineas.forEach((l, i) => { g.fillStyle = i < 2 ? '#0d0d12' : '#0d0d12'; g.fillText(l, cx, y0 + i * paso); });
  });
}

registrar('valla_apple', { mundo: 'actual', desc: 'Gran valla publicitaria de 6 x 5 m sobre su marco de acero, con pasarela y focos; silueta de smartphone negra y el lema «WHAT HAPPENS ON YOUR iPHONE, STAYS ON YOUR iPHONE.». Origen = centro del cartel. partes.cartel, partes.focos.',
  op: { emite: 1.15, acero: '#3a3f4d', luz: true } }, (o) => {
  const p = new Pieza('valla_apple');
  const acero = tex.chapa({ color: o.acero });
  // cuerpo del marco y reborde
  p.caja({ tam: [W + 0.5, H + 0.5, 0.32], centro: true, en: [0, 0, 0], color: '#2c303c' });
  const gris = '#c9ced8';
  p.caja({ tam: [W + 0.7, 0.28, 0.46], centro: true, en: [0, H / 2 + 0.2, 0.06], color: gris });
  p.caja({ tam: [W + 0.7, 0.28, 0.46], centro: true, en: [0, -H / 2 - 0.2, 0.06], color: gris });
  for (const s of [-1, 1]) p.caja({ tam: [0.28, H + 0.5, 0.46], centro: true, en: [s * (W / 2 + 0.2), 0, 0.06], color: gris });
  // patas y arriostrado hasta la azotea (y = -4 respecto al centro)
  for (const x of [-2.4, 2.4]) {
    p.caja({ tam: [0.34, 1.2, 0.34], en: [x, -H / 2 - 1.2, -0.05], textura: acero });
    p.caja({ tam: [1.0, 0.1, 0.1], centro: true, en: [x, -H / 2 - 0.6, -0.05], gira: [0, 0, 35], color: o.acero });
  }
  p.caja({ tam: [W * 0.8, 0.14, 0.2], centro: true, en: [0, -H / 2 - 0.45, -0.05], color: o.acero });
  // pasarela con barandilla
  p.caja({ tam: [W + 0.5, 0.08, 0.95], en: [0, -H / 2 - 0.5, 0.75], textura: acero });
  p.caja({ tam: [W + 0.5, 0.05, 0.05], centro: true, en: [0, -H / 2 + 0.02, 1.2], color: '#e9b723' });
  p.caja({ tam: [W + 0.5, 0.05, 0.05], centro: true, en: [0, -H / 2 - 0.25, 1.2], color: '#e9b723' });
  for (let i = 0; i <= 6; i++) p.caja({ tam: [0.05, 0.55, 0.05], en: [-W / 2 - 0.25 + i * ((W + 0.5) / 6), -H / 2 - 0.5, 1.2], color: '#e9b723' });
  // brazos con focos
  const focos = p.parte('focos', { en: [0, 0, 0] });
  for (const x of [-2.4, -0.8, 0.8, 2.4]) {
    focos.caja({ tam: [0.07, 0.07, 1.5], centro: true, en: [x, H / 2 + 0.45, 0.8], color: '#2c303c' });
    focos.caja({ tam: [0.07, 0.4, 0.07], centro: true, en: [x, H / 2 + 0.3, 0.06], color: '#2c303c' });
    focos.caja({ tam: [0.5, 0.24, 0.36], centro: true, en: [x, H / 2 + 0.4, 1.55], gira: [24, 0, 0], color: '#454b5d' });
    focos.caja({ tam: [0.42, 0.04, 0.3], centro: true, en: [x, H / 2 + 0.27, 1.62], gira: [24, 0, 0], color: '#fff3c9', emite: '#fff3c9', fuerza: 2.4, tinta: false });
  }
  // la cara: no recibe luz del todo y emite un poco para leerse de noche
  const cara = p.parte('cartel', { en: [0, 0, 0.275] });
  cara.plano({ tam: [W, H], textura: texCartel(), emite: true, fuerza: o.emite, sombra: false, en: [0, 0, 0] });
  if (o.luz) p.luz({ en: [0, H / 2 + 0.6, 2.3], color: '#fff0d0', fuerza: 1.4, alcance: 9 });
  return p.fin();
});
