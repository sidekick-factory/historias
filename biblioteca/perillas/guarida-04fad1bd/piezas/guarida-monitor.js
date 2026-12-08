// Monitor de sobremesa grande para la guarida: se lee de frente. Dos pantallas intercambiables (partes):
//   partes.ejercito  «U.S. ARMY» (visible en reposo)     partes.nuclear  búsqueda «NUCLEAR» con cursor (oculta en reposo)
// El plano 13 hace: partes.ejercito.visible = false; partes.nuclear.visible = true.
// El teclado y el ratón son otra pieza (guarida_teclado) para que encuadrar `pantalla_hess` encuadre solo el monitor.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito';
const texEjercito = (texto, sub) => texturaPropia('guarida-ej:' + texto + sub, null, [512, 320], (g, w, h, r) => {
  g.fillStyle = '#04140c'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#0a2c1a'; g.fillRect(0, 0, w, 34);
  g.fillStyle = '#6dffa8'; g.font = `900 22px ${F}, sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText('MILNET > LOGIN OK', 14, 18);
  g.textAlign = 'center';
  let tam = 96; g.font = `900 ${tam}px ${F}, sans-serif`;
  while (g.measureText(texto).width > w - 40) { tam -= 4; g.font = `900 ${tam}px ${F}, sans-serif`; }
  g.fillStyle = '#0d5a33'; g.fillText(texto, w / 2 + 4, 140 + 5);
  g.fillStyle = '#8dffb8'; g.fillText(texto, w / 2, 140);
  g.fillStyle = '#4fd88a'; g.font = `900 26px ${F}, sans-serif`; g.fillText(sub, w / 2, 214);
  g.textAlign = 'left'; g.fillStyle = '#3bbf74';
  for (let i = 0; i < 3; i++) g.fillRect(22, 250 + i * 18, 80 + r() * 300, 8);
});
const texNuclear = () => texturaPropia('guarida-nuc', null, [512, 320], (g, w, h) => {
  g.fillStyle = '#10051a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a0f45'; g.fillRect(0, 0, w, 34);
  g.fillStyle = '#d9a8ff'; g.font = `900 22px ${F}, sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText('SEARCH > keyword', 14, 18);
  g.fillStyle = '#ffe14d'; g.fillRect(24, 76, w - 48, 118);
  g.fillStyle = '#c0172b'; g.textAlign = 'center'; g.font = `900 92px ${F}, sans-serif`;
  g.fillText('NUCLEAR', w / 2, 138);
  g.fillStyle = '#ff6b6b'; g.font = `900 24px ${F}, sans-serif`; g.fillText('3 FILES MATCH', w / 2, 232);
  g.fillStyle = '#9b6bd1'; for (let i = 0; i < 2; i++) g.fillRect(40, 262 + i * 20, 200 + i * 120, 8);
});

registrar('guarida_monitor', {
  mundo: 'actual',
  desc: 'Monitor grande de la guarida con dos pantallas (partes.ejercito / partes.nuclear).',
  op: { ancho: 0.95, ejercito: 'U.S. ARMY', sub: 'ACCESS GRANTED', color: '#2a2d3c', luz: true, fuerza: 3, colorLuz: '#7fffc0' },
}, (o) => {
  const p = new Pieza('guarida_monitor');
  const w = o.ancho, h = w * 0.64;
  p.cilindro({ radio: 0.16, alto: 0.025, lados: 14, color: o.color });
  p.caja({ tam: [0.08, 0.2, 0.05], en: [0, 0.025, -0.03], color: '#4a4e63' });
  p.caja({ tam: [w, h, 0.09], en: [0, 0.2, -0.02], color: o.color });          // carcasa CRT con fondo
  p.caja({ tam: [w * 0.7, h * 0.7, 0.14], en: [0, 0.2 + h * 0.15, -0.14], color: '#232635', funde: true });
  const ej = p.parte('ejercito', { en: [0, 0, 0] });
  ej.plano({ tam: [w - 0.08, h - 0.08], en: [0, 0.2 + h / 2, 0.0285], textura: texEjercito(o.ejercito, o.sub), emite: true, fuerza: 2 });
  const nu = p.parte('nuclear', { en: [0, 0, 0] });
  nu.plano({ tam: [w - 0.08, h - 0.08], en: [0, 0.2 + h / 2, 0.031], textura: texNuclear(), emite: true, fuerza: 2 });
  p.caja({ tam: [0.06, 0.012, 0.012], en: [w / 2 - 0.1, 0.215, 0.027], emite: '#ff3b30', fuerza: 3, funde: true, sombra: false });
  if (o.luz) p.luz({ en: [0, 0.2 + h * 0.5, 0.7], color: o.colorLuz, fuerza: o.fuerza, alcance: 5.5 });
  const g = p.fin();
  g.userData.partes.nuclear.visible = false;   // en reposo se ve «U.S. ARMY»
  return g;
});

registrar('guarida_teclado', { mundo: 'actual', desc: 'Teclado y ratón sobre alfombrilla para la mesa de la guarida (el teclado queda a la izquierda).', op: {} }, (o) => {
  const p = new Pieza('guarida_teclado');
  // teclado a la izquierda
  p.caja({ tam: [0.5, 0.03, 0.17], en: [-0.0, 0, 0.3], gira: [0, -6, 0], color: '#d9dce4' });
  for (let f = 0; f < 4; f++) p.caja({ tam: [0.46, 0.01, 0.028], en: [-0.0, 0.03, 0.24 + f * 0.035], gira: [0, -6, 0], color: f % 2 ? '#8e94a8' : '#f2f2f6', funde: true });
  // ratón y alfombrilla
  p.caja({ tam: [0.22, 0.006, 0.19], en: [0.82, 0, 0.3], color: '#7a2fbf' });
  p.esfera({ radio: 0.035, achata: 0.55, lados: 10, en: [0.82, 0.02, 0.3], escala: [0.8, 1, 1.3], color: '#f0f0f4' });
  return p.fin();
});
