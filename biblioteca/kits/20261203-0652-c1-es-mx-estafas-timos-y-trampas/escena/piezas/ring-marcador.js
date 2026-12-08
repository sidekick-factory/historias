// Marcador gigante: caja oscura de 4,8 x 2,5 m con bombillas en el borde y pantalla LED (origen en el CENTRO, mira a +Z,
// cuelga de dos cables). `ring_cifra` es la cifra que se enciende ENCIMA de la pantalla (mismo tamaño y sitio: se pone
// en el mismo punto que el marcador, con z + 0,3).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';
import { FUENTE } from '../motor/src/pintura.js';
import { tono } from '../motor/src/util.js';

const W = 4.3, H = 1.9;
function texPantalla(texto, color) {
  return texturaPropia(`ring-pantalla:${texto}:${color}`, null, [1032, 456], (g, w, h) => {
    g.fillStyle = texto ? '#12091f' : '#0d0a1c'; g.fillRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = texto ? '#ff9a2a' : '#5b4a86'; g.font = `900 64px ${FUENTE}, sans-serif`; g.fillText('S U B A S T A', w / 2, 62);
    g.fillRect(w * 0.14, 108, w * 0.72, 6);
    let tam = 330; const t = texto || '$ ---';
    g.font = `900 ${tam}px ${FUENTE}, sans-serif`;
    if (texto) {
      g.shadowColor = color; g.shadowBlur = 50; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = tono(color, 0.5); g.strokeText(t, w / 2, h * 0.64);
      g.fillStyle = color; g.fillText(t, w / 2, h * 0.64); g.shadowBlur = 0; g.fillStyle = '#ffffff'; g.globalAlpha = 0.25; g.fillText(t, w / 2, h * 0.64 - 6); g.globalAlpha = 1;
    } else { g.fillStyle = '#3a2f66'; g.font = `900 250px ${FUENTE}, sans-serif`; g.fillText(t, w / 2, h * 0.64); }
    g.fillStyle = 'rgba(0,0,0,0.3)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
  });
}

registrar('ring_marcador', { mundo: 'comun', desc: 'Marcador gigante colgado (4,8x2,5), pantalla apagada con «$ ---». Origen en el centro.', op: { luz: true } }, (o) => {
  const p = new Pieza('ring_marcador');
  p.caja({ tam: [W + 0.5, H + 0.6, 0.5], en: [0, 0, 0], centro: true, color: '#1a1830' });
  p.caja({ tam: [W + 0.62, 0.12, 0.62], en: [0, (H + 0.6) / 2, 0], centro: true, color: '#c1272d' });
  p.caja({ tam: [W + 0.62, 0.12, 0.62], en: [0, -(H + 0.6) / 2, 0], centro: true, color: '#c1272d' });
  p.plano({ tam: [W, H], en: [0, 0, 0.255], textura: texPantalla('', ''), emite: true, fuerza: 0.9 });
  const n = 15;
  for (let i = 0; i < n; i++) {
    const x = -W / 2 - 0.1 + (i / (n - 1)) * (W + 0.2);
    p.esfera({ radio: 0.07, en: [x, H / 2 + 0.13, 0.3], color: '#fff2b0', emite: '#ffd23f', fuerza: 2.2 });
    p.esfera({ radio: 0.07, en: [x, -H / 2 - 0.13, 0.3], color: '#fff2b0', emite: '#ffd23f', fuerza: 2.2 });
  }
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 1.9, (H + 0.6) / 2, 0], [s * 1.9, 4.4, 0]], radio: 0.04, lados: 5, curva: false, color: '#15172a' });
  if (o.luz) p.luz({ en: [0, 0, 1.6], color: '#ffb35a', fuerza: 1.2, alcance: 6 });
  return p.fin();
});

registrar('ring_cifra', { mundo: 'comun', desc: 'Cifra encendida del marcador (4,3x1,9 m), emite. Se coloca sobre la pantalla (z + 0,3).', op: { texto: '$50', color: '#ffd23f', oculta: true } }, (o) => {
  const p = new Pieza('ring_cifra');
  p.plano({ tam: [W, H], en: [0, 0, 0], textura: texPantalla(o.texto, o.color), emite: true, fuerza: 2.1, sombra: false, tinta: false });
  p.luz({ en: [0, 0, 1.2], color: o.color, fuerza: 1.3, alcance: 7 });
  const g = p.fin();
  g.visible = !o.oculta;   // oculta en reposo: el plano la enciende con piezas.r50.visible = true
  return g;
});
