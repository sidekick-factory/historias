// vecino_altavoz — columna de sonido enorme (la del vecino del piso de la pared fina, Ciudad de México, actualidad).
// 0,9 m de ancho × 1,9 de alto × 0,7 de fondo, apoyada en y = 0, el frente a +Z. Dos conos grandes y una trompeta que
// laten con `anima` (partes.cono_alto, partes.cono_bajo, partes.agudos). `bpm`: el compás; `fuerza`: cuánto laten.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('vecino_altavoz', {
  mundo: 'comun',
  desc: 'Altavoz columna enorme (0,9 × 1,9 × 0,7 m): caja negra, dos conos grandes con aro luminoso y trompeta; los conos laten con el compás (`bpm`, `fuerza`). partes.cono_alto, cono_bajo, agudos.',
  op: { color: '#1d1b26', acento: '#ff3da6', led: '#35f2e8', bpm: 126, fuerza: 1, luz: true },
}, (o) => {
  const p = new Pieza('vecino_altavoz');
  const NE = o.color, AC = o.acento, GR = '#8e8d9a';
  p.caja({ tam: [0.96, 0.07, 0.76], en: [0, 0, 0], color: '#0d0c12' });
  p.caja({ tam: [0.9, 1.84, 0.7], en: [0, 0.07, 0], color: NE });
  for (const s of [-1, 1]) p.caja({ tam: [0.045, 1.84, 0.045], en: [s * 0.4425, 0.07, 0.3275], color: GR });
  p.caja({ tam: [0.82, 1.7, 0.03], en: [0, 0.12, 0.35], color: '#2a2833' });
  for (const s of [-1, 1]) p.caja({ tam: [0.018, 1.5, 0.012], en: [s * 0.385, 0.2, 0.372], emite: o.led, fuerza: 1.8, sombra: false, tinta: false });
  p.cartel({ tam: [0.44, 0.13], en: [0, 0.22, 0.368], texto: 'BASS', fondo: AC, colorTexto: '#fff6dc' });
  // asa de transporte arriba y rejilla de la trompeta
  p.caja({ tam: [0.34, 0.035, 0.05], en: [0, 1.91, 0], color: GR });
  const cono = (nombre, y, r) => {
    const k = p.parte(nombre, { en: [0, y, 0.365] });
    k.cilindro({ radio: r + 0.035, alto: 0.03, lados: 22, centro: true, gira: [90, 0, 0], en: [0, 0, 0], color: '#0d0c12' });
    k.cilindro({ radio: r + 0.005, alto: 0.02, lados: 22, centro: true, gira: [90, 0, 0], en: [0, 0, 0.02], emite: AC, fuerza: 1.7, sombra: false });
    k.cilindro({ radio: r - 0.03, alto: 0.02, lados: 22, centro: true, gira: [90, 0, 0], en: [0, 0, 0.032], color: '#14131a' });
    k.cilindro({ radio: r * 0.3, radio2: r - 0.045, alto: 0.1, lados: 22, centro: true, gira: [90, 0, 0], en: [0, 0, 0.012], color: '#5a586a' });
    k.cilindro({ radio: r * 0.62, radio2: r * 0.66, alto: 0.012, lados: 22, centro: true, gira: [90, 0, 0], en: [0, 0, 0.06], color: '#3a3946', funde: true });
    k.esfera({ radio: r * 0.3, media: true, gira: [90, 0, 0], en: [0, 0, 0.06], achata: 0.7, color: '#e6e1ee' });
    return k;
  };
  cono('cono_alto', 1.2, 0.29);
  cono('cono_bajo', 0.64, 0.29);
  const ag = p.parte('agudos', { en: [0, 1.7, 0.365] });
  ag.cilindro({ radio: 0.13, alto: 0.03, lados: 16, centro: true, gira: [90, 0, 0], en: [0, 0, 0], color: '#0d0c12' });
  ag.cilindro({ radio: 0.05, radio2: 0.115, alto: 0.1, lados: 16, centro: true, gira: [90, 0, 0], en: [0, 0, 0.05], emite: o.led, fuerza: 1.2, sombra: false });
  ag.cilindro({ radio: 0.04, alto: 0.02, lados: 12, centro: true, gira: [90, 0, 0], en: [0, 0, 0.1], color: '#14131a' });
  if (o.luz) p.luz({ en: [0, 1.2, 1.1], color: AC, fuerza: 1.1, alcance: 3.6 });
  p.anima((t, g) => {
    const f = o.bpm / 60, f1 = Math.sin(t * Math.PI * 2 * f), pu = Math.pow(Math.max(0, f1), 3) * o.fuerza;
    const pu2 = Math.pow(Math.max(0, Math.sin(t * Math.PI * 4 * f + 0.6)), 2) * o.fuerza;
    const P = g.userData.partes;
    for (const [n, k] of [['cono_alto', pu * 0.75 + pu2 * 0.25], ['cono_bajo', pu]]) {
      P[n].scale.setScalar(1 + 0.09 * k);
      P[n].position.z = 0.365 + 0.035 * k;
    }
    P.agudos.scale.setScalar(1 + 0.12 * pu2);
  });
  return p.fin();
});
