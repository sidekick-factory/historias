// Fachada de ladrillo de Chicago, años veinte: planta baja de piedra con escaparates encendidos y pisos de ventanas de
// guillotina. La cara delantera está en z = 0 (el cuerpo va hacia −Z); se planta con su frente en la línea de fachadas.
//   tipo 'hotel': puerta de dos hojas encendida, marquesina con bombillas y rótulo, y bandera vertical «HOTEL».
//   tipo 'tienda': escaparate encendido, toldo de rayas y rótulo `texto`; `escalera: true` le pone escalera de incendios.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const PIEDRA = '#e6d2a8', HIERRO = '#262b3a', LATON = '#f2b83a', BOMBILLA = '#fff1b8';

registrar('chicago_fachada', {
  mundo: 'comun',
  desc: 'Fachada de ladrillo de Chicago (años veinte) con frente en z = 0: hotel con marquesina y rótulo, o tienda con escaparate y toldo.',
  op: { tipo: 'tienda', ancho: 9, pisos: 3, altoPiso: 3.2, bajo: 4.2, fondo: 6, color: '#b5482f', ventana: '#24366e', colorLuz: '#ffc35a',
    encendidas: 0.45, base: '#e6d2a8', texto: 'DINER', rotulo: '#1f6f8b', colorTexto: '#fff3cf', toldo: '#2a9d8f', vitrina: '#ffcf7a', escalera: false,
    luz: true, fuerza: 1.6, semilla: 1, nombre: 'CHICAGO HOTEL', bandera: 'HOTEL', vestibulo: 'LOBBY' },
}, (o) => {
  const p = new Pieza('chicago_fachada', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, B = o.bajo, P = o.altoPiso, H = B + o.pisos * P, F = o.fondo;
  const ladrillo = tex.ladrillo({ color: o.color, junta: tono(o.color, 0.55), metros: 1.4, semilla: o.semilla });
  const sillar = tex.sillares({ color: o.base, junta: tono(o.base, 0.55), filas: 3, columnas: 2, metros: 1.6, semilla: o.semilla });

  // cuerpo y cornisa
  p.caja({ tam: [W, H - B, F], en: [0, B, -F / 2], textura: ladrillo });
  p.caja({ tam: [W, B, F], en: [0, 0, -F / 2], textura: sillar, funde: true });
  p.caja({ tam: [W + 0.3, 0.35, 0.45], en: [0, B - 0.05, 0.05], color: PIEDRA });                 // imposta
  p.caja({ tam: [W + 0.5, 0.55, 0.7], en: [0, H, 0.1 - 0.35], color: tono(PIEDRA, 0.92) });         // cornisa
  p.caja({ tam: [W + 0.2, 0.7, 0.3], en: [0, H + 0.55, -0.15], textura: ladrillo });               // pretil
  for (const s of [-1, 1]) p.caja({ tam: [0.55, H - B, 0.16], en: [s * (W / 2 - 0.28), B, 0.06], color: tono(PIEDRA, 0.95) });   // pilastras

  // pisos: ventanas de guillotina con su marco de piedra
  const n = Math.max(2, Math.round(W / 2.1)), vano = (W - 1.2) / n, vw = Math.min(1.15, vano * 0.6), vh = P * 0.58;
  for (let f = 0; f < o.pisos; f++) for (let c = 0; c < n; c++) {
    const x = -W / 2 + 0.6 + (c + 0.5) * vano, y = B + f * P + P * 0.22;
    p.caja({ tam: [vw + 0.22, 0.12, 0.2], en: [x, y - 0.12, 0.02], color: PIEDRA });               // alféizar
    p.caja({ tam: [vw + 0.3, 0.2, 0.12], en: [x, y + vh, 0.02], color: PIEDRA });                  // dintel
    const encendida = r() < o.encendidas;
    if (encendida) {
      p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], emite: o.colorLuz, fuerza: 1.3 + r() * 0.5, sombra: false, tinta: false });
      if (r() < 0.6) p.plano({ tam: [vw, vh * 0.32], en: [x, y + vh * 0.84, 0.025], color: r() < 0.5 ? '#c2453a' : '#e9d9a8', sombra: false, tinta: false });   // persiana
    } else {
      p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], color: o.ventana, sombra: false, tinta: false });
      p.plano({ tam: [vw * 0.3, vh * 0.5], en: [x - vw * 0.22, y + vh * 0.62, 0.022], gira: [0, 0, -12], color: tono(o.ventana, 1.7), sombra: false, tinta: false });
    }
    p.caja({ tam: [vw, 0.06, 0.05], en: [x, y + vh / 2 - 0.03, 0.03], color: '#f3ead7', sombra: false });   // travesaño
  }

  if (o.tipo === 'hotel') {
    // planta baja: puerta central y dos ventanales del vestíbulo, encendidos
    const huecos = [{ x: 0, y: 0, ancho: 2.6, alto: 3.1 }];
    const xs = [-W / 2 + 2.0, W / 2 - 2.0];
    for (const x of xs) huecos.push({ x, y: 0.7, ancho: 2.2, alto: 2.3 });
    p.muro({ tam: [W, B - 0.05, 0.3], en: [0, 0, 0.15], huecos, textura: sillar });
    p.plano({ tam: [2.6, 3.1], en: [0, 1.55, 0.02], emite: o.vitrina, fuerza: 1.45, sombra: false, tinta: false });
    for (const s of [-1, 1]) {   // dos hojas de cristal con marco de latón
      p.caja({ tam: [0.1, 2.7, 0.08], en: [s * 1.2, 0, 0.1], color: LATON });
      p.caja({ tam: [0.08, 2.7, 0.08], en: [s * 0.04, 0, 0.1], color: LATON, funde: true });
      p.caja({ tam: [1.15, 0.1, 0.08], en: [s * 0.62, 2.65, 0.1], color: LATON, funde: true });
      p.caja({ tam: [1.15, 0.4, 0.08], en: [s * 0.62, 0, 0.1], color: tono(LATON, 0.8), funde: true });
      p.caja({ tam: [0.06, 0.5, 0.06], en: [s * 0.22, 1.0, 0.16], color: LATON });                 // tiradores
    }
    p.caja({ tam: [2.6, 0.35, 0.1], en: [0, 2.75, 0.1], color: '#7a1f28' });                       // montante
    p.cartel({ texto: o.vestibulo, tam: [1.4, 0.26], en: [0, 2.92, 0.16], fondo: '#7a1f28', colorTexto: LATON });
    for (const x of xs) {
      p.plano({ tam: [2.2, 2.3], en: [x, 0.7 + 1.15, 0.02], emite: o.vitrina, fuerza: 1.3, sombra: false, tinta: false });
      for (const s of [-1, 1]) p.caja({ tam: [0.5, 2.2, 0.08], en: [x + s * 0.85, 0.75, 0.08], color: '#9b1f2e', sombra: false });   // cortinas
      p.caja({ tam: [2.3, 0.12, 0.3], en: [x, 0.62, 0.15], color: PIEDRA });
      p.esfera({ radio: 0.22, en: [x - 0.1, 1.25, 0.06], color: '#2e8b57', sombra: false });       // planta del vestíbulo
      p.caja({ tam: [0.14, 0.45, 0.14], en: [x - 0.1, 0.72, 0.06], color: '#8a4a2a', sombra: false });
    }
    // marquesina con bombillas, colgada con tirantes
    const mW = 4.8, mD = 2.6, mY = 3.35;
    p.caja({ tam: [mW, 0.38, mD], en: [0, mY, mD / 2], color: '#7a1f28' });
    p.caja({ tam: [mW + 0.08, 0.1, mD + 0.04], en: [0, mY + 0.38, mD / 2], color: LATON, funde: true });
    for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) p.esfera({ radio: 0.07, lados: 8, en: [-1.6 + i * 1.07, mY - 0.03, 0.8 + k * 1.1], emite: BOMBILLA, fuerza: 2.4, sombra: false, tinta: false });   // plafones bajo la marquesina
    for (let i = 0; i <= 14; i++) p.esfera({ radio: 0.055, lados: 8, en: [-mW / 2 + 0.1 + i * (mW - 0.2) / 14, mY + 0.19, mD + 0.03], emite: BOMBILLA, fuerza: 2.6, sombra: false, tinta: false });
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) p.esfera({ radio: 0.055, lados: 8, en: [s * (mW / 2 + 0.03), mY + 0.19, 0.25 + i * (mD - 0.4) / 7], emite: BOMBILLA, fuerza: 2.6, sombra: false, tinta: false });
    for (const s of [-1, 1]) p.tubo({ puntos: [[s * (mW / 2 - 0.2), mY + 0.38, mD - 0.15], [s * (mW / 2 - 0.4), mY + 2.6, 0.05]], radio: 0.03, lados: 5, curva: false, color: HIERRO });
    // rótulo sobre la marquesina
    p.caja({ tam: [3.5, 0.95, 0.12], en: [0, mY + 0.48, mD - 0.25], color: '#7a1f28' });
    p.cartel({ texto: o.nombre, tam: [4.4, 0.8], en: [0, mY + 0.955, mD - 0.18], fondo: '#b3202c', colorTexto: '#ffe9a8', borde: LATON });
    for (let i = 0; i <= 10; i++) for (const yy of [mY + 0.5, mY + 1.41]) p.esfera({ radio: 0.045, lados: 8, en: [-1.7 + i * 0.34, yy, mD - 0.17], emite: BOMBILLA, fuerza: 2.4, sombra: false, tinta: false });
    if (o.luz) p.luz({ en: [0, mY - 0.5, mD * 0.6], color: '#ffcf86', fuerza: o.fuerza, alcance: 8 });
    // bandera vertical «HOTEL» en la esquina, de cara a la calle
    const bx = W / 2 - 1.1, by = B + 0.7, bh = Math.min(6, o.pisos * P - 1.2);
    p.caja({ tam: [1.15, bh, 0.22], en: [bx, by, 0.3], color: '#b3202c' });
    p.caja({ tam: [0.12, 0.12, 0.4], en: [bx, by + bh - 0.6, 0.05], color: HIERRO });
    p.caja({ tam: [0.12, 0.12, 0.4], en: [bx, by + 0.4, 0.05], color: HIERRO });
    const letras = o.bandera.split(''), paso = (bh - 0.4) / letras.length;
    letras.forEach((l, i) => p.cartel({ texto: l, tam: [0.85, paso * 0.9], en: [bx, by + bh - 0.2 - (i + 0.5) * paso, 0.415], fondo: '#b3202c', colorTexto: '#fff3cf', borde: '#b3202c' }));
    const nb = Math.round(bh / 0.32);
    for (let i = 0; i <= nb; i++) for (const s of [-1, 1]) p.esfera({ radio: 0.045, lados: 8, en: [bx + s * 0.5, by + 0.05 + i * (bh - 0.1) / nb, 0.43], emite: BOMBILLA, fuerza: 2.4, sombra: false, tinta: false });
  } else {
    // tienda: escaparate grande, puerta lateral, toldo y rótulo
    const vx = 0.7, vAncho = W - 3.4, pX = -W / 2 + 1.25;
    p.muro({ tam: [W, B - 0.05, 0.3], en: [0, 0, 0.15], huecos: [{ x: pX, y: 0, ancho: 1.2, alto: 2.6 }, { x: vx, y: 0.55, ancho: vAncho, alto: 2.3 }], textura: sillar });
    p.plano({ tam: [vAncho, 2.3], en: [vx, 0.55 + 1.15, 0.02], emite: o.vitrina, fuerza: 1.35, sombra: false, tinta: false });
    const nm = Math.max(2, Math.round(vAncho / 1.6));
    for (let i = 1; i < nm; i++) p.caja({ tam: [0.07, 2.3, 0.06], en: [vx - vAncho / 2 + i * vAncho / nm, 0.55, 0.06], color: HIERRO, sombra: false });
    p.caja({ tam: [vAncho, 0.07, 0.06], en: [vx, 1.95, 0.06], color: HIERRO, sombra: false });
    const colores = ['#e23b3b', '#2e7fd9', '#f2b632', '#3fae6a', '#f08a3c'];
    for (let i = 0; i < Math.round(vAncho / 0.7); i++) p.caja({ tam: [0.35, 0.3 + r() * 0.35, 0.25], en: [vx - vAncho / 2 + 0.4 + i * 0.7, 0.58, 0.1], color: colores[i % 5], sombra: false });   // género en el escaparate
    p.plano({ tam: [1.2, 2.6], en: [pX, 1.3, 0.02], color: '#5a3424', sombra: false, tinta: false });
    p.plano({ tam: [0.8, 1.0], en: [pX, 1.75, 0.025], emite: o.vitrina, fuerza: 1.2, sombra: false, tinta: false });
    p.caja({ tam: [vAncho + 0.4, 0.06, 1.3], en: [vx, 3.0, 0.62], gira: [20, 0, 0], textura: tex.tela({ color: o.toldo, rayas: 3, metros: 0.9 }) });
    p.cartel({ texto: o.texto, tam: [Math.min(W - 1.4, 1.0 + o.texto.length * 0.42), 0.7], en: [0.3, 3.65, 0.33], fondo: o.rotulo, colorTexto: o.colorTexto, borde: tono(o.rotulo, 0.55) });
    if (o.luz) p.luz({ en: [vx, 1.8, 1.4], color: o.vitrina, fuerza: o.fuerza, alcance: 6 });
  }

  if (o.escalera) {   // escalera de incendios de hierro sobre los pisos
    const ex = -W / 2 + 2.6, ew = 3.0;
    for (let f = 0; f < o.pisos; f++) {
      const y = B + f * P + 0.1;
      p.caja({ tam: [ew, 0.07, 1.0], en: [ex, y, 0.5], color: HIERRO });
      p.tubo({ puntos: [[ex - ew / 2, y + 0.95, 1.0], [ex + ew / 2, y + 0.95, 1.0]], radio: 0.025, lados: 5, curva: false, color: HIERRO });
      for (let k = 0; k <= 6; k++) p.caja({ tam: [0.03, 0.95, 0.03], en: [ex - ew / 2 + k * ew / 6, y, 0.99], color: HIERRO, sombra: false });
      for (const s of [-1, 1]) p.tubo({ puntos: [[ex + s * ew / 2, y + 0.95, 0.02], [ex + s * ew / 2, y + 0.95, 1.0]], radio: 0.025, lados: 5, curva: false, color: HIERRO });
      if (f < o.pisos - 1) {
        const s = f % 2 ? -1 : 1;
        for (const dz of [0.2, 0.8]) p.tubo({ puntos: [[ex - s * ew * 0.4, y + 0.07, dz], [ex + s * ew * 0.35, y + P, dz]], radio: 0.025, lados: 5, curva: false, color: HIERRO });
      }
    }
  }
  return p.fin();
});
