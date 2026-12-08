// Inmueble de avenida de París (1890): piedra crema, bajos con tiendas y toldos de rayas, balcones corridos de hierro en
// el 2.º y el 5.º piso, mansarda de pizarra azul con buhardillas y chimeneas en los muros medianeros. La fachada mira a +Z.
//   ['calle-inmueble', { en, gira, ancho: 15, fondo: 10, pisos: 5, color: '#efd9ad', tiendas: ['CAFÉ', 'MODES'], toldos: [...] }]
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono, azar } = util;

export function texRayas(c1, c2, metros = 1) {
  return texturaPropia(`calle-rayas:${c1}:${c2}:${metros}`, metros, 256, (g, w, h) => {
    const n = 6, s = w / n;
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect(i * s, 0, s, h); }
  });
}

registrar('calle-inmueble', {
  mundo: 'comun',
  desc: 'Inmueble parisino de 1890: piedra crema, tiendas con toldo en los bajos, balcones de hierro y mansarda de pizarra azul. Mira a +Z.',
  op: { ancho: 15, fondo: 10, pisos: 5, altoPiso: 3.1, color: '#efd9ad', pizarra: '#4f6fb3', encendidas: 0.25, tiendas: ['CAFÉ'], toldos: ['#d23b3b'], semilla: 1 },
}, (o) => {
  const p = new Pieza('calle-inmueble', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, D = o.fondo, hb = 4.4, hp = o.altoPiso, n = o.pisos, zf = D / 2;
  const bahias = Math.max(3, Math.round(W / 3)), vano = W / bahias;
  const H = hb + n * hp;
  const piedra = tex.sillares({ color: o.color, junta: tono(o.color, 0.8), filas: 5, columnas: 2, metros: 3, semilla: o.semilla });
  const bajos = tex.sillares({ color: tono(o.color, 0.95), junta: tono(o.color, 0.62), filas: 4, columnas: 1, metros: 2.2, semilla: o.semilla + 3 });
  // cuerpo
  p.caja({ tam: [W, hb, D], textura: bajos });
  p.caja({ tam: [W, n * hp, D], en: [0, hb, 0], textura: piedra });
  // cornisas
  p.caja({ tam: [W + 0.2, 0.3, D + 0.2], en: [0, hb - 0.15, 0], color: tono(o.color, 1.06) });
  p.caja({ tam: [W + 0.5, 0.45, D + 0.5], en: [0, H, 0], color: tono(o.color, 1.08) });
  // ventanas de los pisos
  const cristal = '#3f63ad', luz = '#ffd27a';
  for (let f = 0; f < n; f++) {
    const y0 = hb + f * hp + 0.55, alto = f === 0 ? 2.25 : f === n - 1 ? 1.75 : 2.05;
    for (let i = 0; i < bahias; i++) {
      const x = -W / 2 + (i + 0.5) * vano;
      p.caja({ tam: [1.3, alto + 0.24, 0.1], en: [x, y0 - 0.12, zf + 0.03], color: tono(o.color, 1.1) });
      const enc = r() < o.encendidas;
      p.caja({ tam: [1.0, alto, 0.1], en: [x, y0, zf + 0.06], color: enc ? '#f2b84a' : cristal, emite: enc ? luz : undefined, fuerza: 0.9 });
      p.caja({ tam: [0.06, alto, 0.04], en: [x, y0, zf + 0.12], color: '#f4efe4', funde: true });
      if (f === 0) p.tejado({ tam: [1.5, 0.4, 0.22], en: [x, y0 + alto + 0.15, zf + 0.09], color: tono(o.color, 1.1) });
    }
  }
  // balcones corridos de hierro (2.º y último piso)
  for (const f of [1, n - 1]) {
    const y = hb + f * hp;
    p.caja({ tam: [W - 0.2, 0.16, 0.7], en: [0, y, zf + 0.35], color: tono(o.color, 1.04) });
    p.caja({ tam: [W - 0.2, 0.05, 0.05], en: [0, y + 1.0, zf + 0.66], color: '#26283a' });
    const nb = Math.round((W - 0.2) / 0.28);
    for (let k = 0; k <= nb; k++) p.caja({ tam: [0.035, 0.84, 0.035], en: [-(W - 0.2) / 2 + k * ((W - 0.2) / nb), y + 0.16, zf + 0.66], color: '#26283a', funde: true });
  }
  // bajos: tiendas con escaparate encendido, rótulo y toldo, y un portal
  const ancho = W / 2 - 1.9;
  o.tiendas.slice(0, 2).forEach((texto, t) => {
    const x = (t ? 1 : -1) * (1.3 + ancho / 2);
    const tc = o.toldos[t % o.toldos.length];
    p.caja({ tam: [ancho + 0.3, 3.0, 0.14], en: [x, 0, zf + 0.04], color: tono(tc, 0.55) });
    p.caja({ tam: [ancho - 0.3, 2.3, 0.1], en: [x, 0.5, zf + 0.1], color: '#f5c56a', emite: '#ffcf7a', fuerza: 0.75 });
    for (let k = 1; k < 3; k++) p.caja({ tam: [0.07, 2.3, 0.05], en: [x - (ancho - 0.3) / 2 + (k * (ancho - 0.3)) / 3, 0.5, zf + 0.16], color: '#3a2a2a', funde: true });
    if (texto) p.cartel({ texto, tam: [Math.min(ancho - 0.2, 0.9 + texto.length * 0.5), 0.55], en: [x, 3.35, zf + 0.12], fondo: '#203a5c', colorTexto: '#f6d36b' });
    // toldo inclinado de rayas con faldón
    p.caja({ tam: [ancho + 0.2, 0.06, 1.7], en: [x, 3.0, zf + 0.78], gira: [24, 0, 0], textura: texRayas(tc, '#fbf3e2', 1.2) });
    p.caja({ tam: [ancho + 0.2, 0.3, 0.04], en: [x, 2.33, zf + 1.56], textura: texRayas(tc, '#fbf3e2', 1.2), funde: true });
  });
  // portal de madera en el centro
  p.caja({ tam: [1.9, 3.5, 0.14], en: [0, 0, zf + 0.04], color: tono(o.color, 0.8) });
  p.caja({ tam: [1.5, 3.1, 0.1], en: [0, 0, zf + 0.1], color: '#2c5a4a' });
  // mansarda (pendiente delantera y trasera; los costados son muros medianeros)
  const hm = 3.4;
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [D / 2 - 0.9, 2.5], [D / 2 - 2.6, hm], [-D / 2 + 2.6, hm], [-D / 2 + 0.9, 2.5]], fondo: W, en: [0, H + 0.45, 0], gira: [0, 90, 0], textura: tex.tejas({ color: o.pizarra, junta: tono(o.pizarra, 0.5), metros: 1.2 }) });
  p.caja({ tam: [W, 0.2, 0.3], en: [0, H + 0.45 + hm, 0], color: '#8a98b4' });
  // buhardillas
  for (let i = 0; i < bahias; i++) {
    const x = -W / 2 + (i + 0.5) * vano;
    p.caja({ tam: [1.1, 1.5, 1.0], en: [x, H + 0.6, zf - 0.75], color: tono(o.color, 1.08) });
    p.caja({ tam: [0.7, 1.0, 0.1], en: [x, H + 0.8, zf - 0.22], color: r() < o.encendidas ? '#f2b84a' : cristal });
    p.tejado({ tam: [1.35, 0.6, 1.2], en: [x, H + 2.1, zf - 0.75], color: tono(o.pizarra, 0.9) });
  }
  // chimeneas en los medianeros
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.9, 5.2, 2.2], en: [s * (W / 2 - 0.45), H, 0], color: tono(o.color, 0.92) });
    for (let k = 0; k < 3; k++) p.cilindro({ radio: 0.13, alto: 0.6, lados: 8, en: [s * (W / 2 - 0.45), H + 5.2, -0.6 + k * 0.6], color: '#c8603a' });
  }
  return p.fin();
});
