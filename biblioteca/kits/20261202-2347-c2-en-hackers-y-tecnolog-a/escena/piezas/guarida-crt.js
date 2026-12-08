// Ordenador de los 80 para la guarida: caja de sobremesa beige con disqueteras, monitor de tubo encima con la pantalla
// de fósforo (texto que emite), teclado delante. Mira a +Z; se apoya en el tablero (y = 0 de la pieza).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('guarida_crt', {
  mundo: 'actual',
  desc: 'Ordenador de 1986: caja beige con disqueteras, monitor de tubo (pantalla de 0,46 × 0,34 m con `texto` que emite) y teclado. Mira a +Z; se pone SOBRE una mesa. partes.pantalla (el cristal), partes.piloto.',
  op: { texto: 'NUCLEAR?', acento: '#4dff7a', fondo: '#04210f', tipo: 'texto', color: '#d6d4cc', caja: true, teclado: true, luz: true, colorLuz: '#5dff9a', fuerza: 1.6, alcance: 3.2, semilla: 1 },
}, (o) => {
  const p = new Pieza('guarida_crt');
  const c = o.color, osc = tono(c, 0.72);
  let y0 = 0;
  if (o.caja) {
    // caja de sobremesa (el monitor va encima)
    p.caja({ tam: [0.6, 0.15, 0.46], en: [0, 0, -0.04], color: c });
    for (const x of [-0.14, 0.1]) {
      p.caja({ tam: [0.19, 0.06, 0.012], en: [x, 0.045, 0.19], color: osc, funde: true });
      p.caja({ tam: [0.13, 0.012, 0.004], en: [x, 0.07, 0.197], color: '#2a2630', tinta: false });
    }
    p.esfera({ radio: 0.012, en: [0.25, 0.1, 0.19], lados: 8, emite: '#ff3b4a', fuerza: 2.4, tinta: false, sombra: false });
    y0 = 0.15;
  }
  // monitor de tubo: peana, cuerpo trasero (el tubo) y frente con el marco
  p.cilindro({ radio: 0.14, radio2: 0.1, alto: 0.035, lados: 14, en: [0, y0, -0.02], color: osc });
  const ym = y0 + 0.035;
  p.caja({ tam: [0.42, 0.36, 0.32], en: [0, ym + 0.04, -0.17], color: tono(c, 0.92) });
  p.caja({ tam: [0.6, 0.5, 0.16], en: [0, ym, 0.02], color: c });
  p.caja({ tam: [0.5, 0.38, 0.02], en: [0, ym + 0.07, 0.095], color: '#1c1a24', funde: true });
  // la pantalla (parte suelta, por si el montador quiere hacerla latir o cambiarla de sitio)
  const pan = p.parte('pantalla', { en: [0, ym + 0.26, 0.107] });
  pan.pantalla({ tam: [0.46, 0.34], en: [0, 0, 0], tipo: o.tipo, texto: o.texto, acento: o.acento, fondo: o.fondo, semilla: o.semilla, fuerza: 1.9 });
  // botones del frente
  p.caja({ tam: [0.16, 0.03, 0.01], en: [0.16, ym + 0.022, 0.1], color: osc, funde: true });
  const pil = p.parte('piloto', { en: [-0.22, ym + 0.036, 0.104] });
  pil.esfera({ radio: 0.011, en: [0, 0, 0], lados: 8, emite: '#49ffa1', fuerza: 2.6, tinta: false, sombra: false });
  // rejilla del tubo
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.3, 0.012, 0.012], en: [0, ym + 0.33, -0.08 - i * 0.05], color: osc, tinta: false });
  if (o.teclado) {
    p.caja({ tam: [0.52, 0.035, 0.2], en: [0, 0, 0.36], gira: [5, 0, 0], color: c });
    for (let f = 0; f < 4; f++) p.caja({ tam: [0.46, 0.014, 0.032], en: [0, 0.034, 0.3 + f * 0.04], gira: [5, 0, 0], color: tono(c, 1.12), funde: true });
    // cable rizado del teclado
    p.tubo({ puntos: [[0.2, 0.02, 0.27], [0.24, 0.01, 0.2], [0.27, 0.01, 0.15]], radio: 0.008, lados: 5, color: '#2a2630', tinta: false });
  }
  if (o.luz) p.luz({ en: [0, ym + 0.3, 0.55], color: o.colorLuz, fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.04 });
  p.anima((t, g) => { g.userData.partes.piloto.visible = Math.floor(t * 3.1) % 3 !== 0; });
  return p.fin();
});
