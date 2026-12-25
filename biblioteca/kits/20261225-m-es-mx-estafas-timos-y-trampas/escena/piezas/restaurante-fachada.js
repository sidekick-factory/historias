// Fachada de un restaurante de Nueva York hacia 1900, de noche: planta baja de madera verde con puerta lateral encendida y
// toldo de rayas bajo el rótulo «RESTAURANT», ventanales con comensales a la derecha y, a la izquierda, un hueco de cocina
// abierto (la cocina va detrás: `rest_cocina`). Dos pisos de ladrillo con ventanas encendidas y cornisa.
// La cara delantera está en z = 0 (el cuerpo va hacia −Z). Muro de la planta baja: 0,12 m (cocinero a z = −0,2 queda tras él).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const ORO = '#f2b83a', BOMBILLA = '#fff1b8', VERDE = '#1f7a58', OSCURO = '#241a2e';

registrar('rest_fachada', {
  mundo: 'comun',
  desc: 'Fachada de restaurante de 1900 de noche (frente en z = 0): puerta en x = 0 con toldo de rayas y rótulo, cocina abierta en x = −4,5, ventanales con comensales a la derecha.',
  op: { ancho: 17, fondo: 9, bajo: 4.1, pisos: 2, altoPiso: 3.1, ladrillo: '#b8643a', verde: VERDE, texto: 'RESTAURANT', toldo: '#d6322e', colorLuz: '#ffd27a',
    cocinaX: -4.5, semilla: 3 },
}, (o) => {
  const p = new Pieza('rest_fachada', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, B = o.bajo, P = o.altoPiso, H = B + o.pisos * P, F = o.fondo, E = 0.12;
  const ladrillo = tex.ladrillo({ color: o.ladrillo, junta: tono(o.ladrillo, 0.6), metros: 1.4, semilla: o.semilla });
  const madera = tex.tablones({ color: o.verde, metros: 1.2, semilla: 2 });

  // --- planta baja: muro fino de tablones verdes con huecos ---
  const cx = o.cocinaX;
  const huecos = [
    { x: 0, y: 0, ancho: 1.7, alto: 2.75 },                          // puerta
    { x: cx, y: 0.85, ancho: 1.8, alto: 1.5 },                        // ventana de la cocina
    { x: -2.3, y: 0.85, ancho: 1.3, alto: 1.7 },                     // ventanita junto a la puerta
    { x: 3.0, y: 0.8, ancho: 2.5, alto: 2.0 },                       // ventanales del comedor
    { x: 6.1, y: 0.8, ancho: 2.5, alto: 2.0 },
  ];
  p.muro({ tam: [W, B, E], en: [0, 0, -E / 2], huecos, textura: madera });
  // zócalo de piedra
  p.caja({ tam: [W + 0.1, 0.55, 0.2], en: [0, 0, 0.04], color: '#6e6a7a', funde: false });
  // marcos y dinteles dorados
  for (const h of huecos) {
    const y0 = h.y, y1 = h.y + h.alto;
    p.caja({ tam: [h.ancho + 0.3, 0.14, 0.22], en: [h.x, y1, 0.05], color: ORO });
    if (y0 > 0) p.caja({ tam: [h.ancho + 0.34, 0.12, 0.3], en: [h.x, y0 - 0.12, 0.1], color: tono(ORO, 0.8) });
    for (const s of [-1, 1]) p.caja({ tam: [0.1, h.alto, 0.18], en: [h.x + s * (h.ancho / 2 + 0.05), y0, 0.04], color: ORO, funde: true });
  }

  // --- comedor: ventanales encendidos con comensales de silueta ---
  for (const vx of [3.0, 6.1]) {
    p.plano({ tam: [2.5, 2.0], en: [vx, 1.8, -E - 0.02], emite: o.colorLuz, fuerza: 1.5, sombra: false, tinta: false });
    p.plano({ tam: [2.5, 0.5], en: [vx, 2.55, -E - 0.03], emite: '#ffe9b0', fuerza: 1.8, sombra: false, tinta: false });   // lámpara que clarea arriba
    const trajes = ['#3a2a6a', '#6a2a3e', '#2a4a6a'];
    for (const [k, dx] of [[0, -0.8], [1, 0.0], [2, 0.8]]) {
      const px = vx + dx, c = trajes[k], z = -E - 0.12 - k * 0.02;
      p.caja({ tam: [0.5, 0.65, 0.3], en: [px, 1.25, z], color: c, sombra: false });                                                   // torso
      p.esfera({ radio: 0.2, en: [px, 2.05, z], color: c, sombra: false });                                                             // cabeza
      if (k !== 1) {
        p.cilindro({ radio: 0.29, alto: 0.03, en: [px, 2.2, z], color: '#14102a', sombra: false, lados: 12 });                        // ala
        p.cilindro({ radio: 0.17, alto: 0.2, en: [px, 2.22, z], color: '#14102a', sombra: false, lados: 10 });                         // copa
      } else p.cilindro({ radio: 0.2, alto: 0.06, en: [px, 2.23, z], color: '#d94a3c', sombra: false, lados: 10 });                    // pamela
    }
    p.cilindro({ radio: 0.5, alto: 0.06, en: [vx, 1.2, -E - 0.25], color: '#f3ead7', sombra: false, lados: 14 });                    // mesa
    p.cilindro({ radio: 0.05, alto: 0.4, en: [vx, 0.6, -E - 0.25], color: '#6b4a3a', sombra: false, lados: 6 });
    // cortina de café a media altura y rejilla de cristal
    p.caja({ tam: [2.5, 0.5, 0.05], en: [vx, 0.8, 0.02], color: '#9b1f2e', sombra: false });
    p.caja({ tam: [0.06, 2.0, 0.08], en: [vx, 0.8, 0.0], color: ORO, sombra: false });
    p.caja({ tam: [2.5, 0.06, 0.08], en: [vx, 1.55, 0.0], color: ORO, sombra: false });
    p.cartel({ texto: 'LUNCH 25¢', tam: [1.5, 0.34], en: [vx, 0.8, 0.07], fondo: '#fff4d6', colorTexto: '#7a1f28', borde: ORO });
  }
  // ventanita de junto a la puerta
  p.plano({ tam: [1.3, 1.7], en: [-2.3, 1.7, -E - 0.02], emite: o.colorLuz, fuerza: 1.4, sombra: false, tinta: false });
  p.caja({ tam: [1.3, 0.45, 0.05], en: [-2.3, 0.85, 0.02], color: '#9b1f2e', sombra: false });
  p.caja({ tam: [0.06, 1.7, 0.08], en: [-2.3, 0.85, 0.0], color: ORO, sombra: false });

  // --- puerta: hoja abierta, luz cálida y vestíbulo ---
  p.plano({ tam: [1.7, 2.75], en: [0, 1.375, -E - 0.04], emite: '#ffcf70', fuerza: 1.6, sombra: false, tinta: false });
  p.caja({ tam: [0.55, 1.45, 0.3], en: [0.3, 0, -0.35], color: '#2a1a3e', sombra: false });          // maître de silueta con chistera
  p.esfera({ radio: 0.19, en: [0.3, 1.7, -0.35], color: '#2a1a3e', sombra: false });
  p.cilindro({ radio: 0.17, alto: 0.3, en: [0.3, 1.82, -0.35], color: '#14102a', sombra: false, lados: 10 });
  p.cilindro({ radio: 0.26, alto: 0.03, en: [0.3, 1.84, -0.35], color: '#14102a', sombra: false, lados: 12 });
  p.caja({ tam: [1.9, 0.12, 0.22], en: [0, 2.75, 0.05], color: ORO });
  p.caja({ tam: [1.7, 0.1, 0.34], en: [0, 0, 0.15], color: '#8a8798' });                             // umbral
  p.caja({ tam: [2.3, 0.2, 0.7], en: [0, 0, 0.45], color: '#7e7a8d' });                              // escalón
  p.caja({ tam: [1.2, 0.08, 0.1], en: [-0.2, 1.4, 0.0], color: ORO, sombra: false });
  p.caja({ tam: [0.1, 1.9, 0.1], en: [-0.85, 0.5, 0.06], color: tono('#6b4226', 1.1), sombra: false });

  // --- toldo de rayas con volante y varillas ---
  const tw = 3.2, td = 1.5;
  p.caja({ tam: [tw, 0.07, td], en: [0, 3.2, td / 2], gira: [14, 0, 0], textura: tex.tela({ color: o.toldo, color2: '#fff1d6', rayas: 6, metros: 1.2 }) });
  p.caja({ tam: [tw, 0.3, 0.06], en: [0, 2.72, td + 0.02], textura: tex.tela({ color: o.toldo, color2: '#fff1d6', rayas: 6, metros: 1.2 }) });
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.04, alto: 2.9, en: [s * (tw / 2 - 0.1), 0, td + 0.15], color: '#3b3a4c', lados: 6 });
    p.tubo({ puntos: [[s * (tw / 2 - 0.1), 2.9, td + 0.1], [s * (tw / 2 - 0.1), 3.3, 0.1]], radio: 0.03, lados: 5, curva: false, color: '#3b3a4c' });
  }

  // --- rótulo grande sobre el toldo (cartel enmarcado con bombillas) ---
  const sy = 4.45, sw = 5.2, sh = 1.15;
  p.caja({ tam: [sw + 0.3, sh + 0.3, 0.24], en: [0, sy - 0.15, 0.0], color: '#241a2e' });
  p.cartel({ texto: o.texto, tam: [sw, sh], en: [0, sy + sh / 2 - 0.15, 0.13], fondo: '#7a1f28', colorTexto: '#ffe9a8', borde: ORO });
  const nb = 18;
  for (let i = 0; i <= nb; i++) for (const yy of [sy - 0.12, sy + sh + 0.02 - 0.3 + 0.3]) p.esfera({ radio: 0.055, lados: 8, en: [-sw / 2 - 0.06 + i * (sw + 0.12) / nb, yy, 0.17], emite: BOMBILLA, fuerza: 2.6, sombra: false, tinta: false });
  for (let k = 1; k < 4; k++) for (const s of [-1, 1]) p.esfera({ radio: 0.055, lados: 8, en: [s * (sw / 2 + 0.06), sy - 0.12 + k * (sh + 0.14) / 4, 0.17], emite: BOMBILLA, fuerza: 2.6, sombra: false, tinta: false });

  // --- pisos de ladrillo ---
  p.caja({ tam: [W, H - B, F], en: [0, B, -F / 2 - 0.1], textura: ladrillo });
  p.caja({ tam: [W + 0.4, 0.3, 0.5], en: [0, B - 0.02, 0.0], color: tono(o.verde, 0.8) });                     // imposta
  p.caja({ tam: [W + 0.6, 0.5, 0.8], en: [0, H, -0.2], color: '#d9c6a0' });                                    // cornisa
  p.caja({ tam: [W + 0.2, 0.55, 0.3], en: [0, H + 0.5, -0.4], textura: ladrillo });                            // pretil
  const n = 5, vano = (W - 1.6) / n, vw = 1.05, vh = 1.7;
  for (let f = 0; f < o.pisos; f++) for (let c = 0; c < n; c++) {
    const x = -W / 2 + 0.8 + (c + 0.5) * vano, y = B + f * P + 0.7;
    p.caja({ tam: [vw + 0.3, 0.14, 0.2], en: [x, y - 0.14, 0.02], color: '#d9c6a0' });
    p.caja({ tam: [vw + 0.3, 0.2, 0.14], en: [x, y + vh, 0.02], color: '#d9c6a0' });
    if (r() < 0.65) {
      p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], emite: o.colorLuz, fuerza: 1.2 + r() * 0.4, sombra: false, tinta: false });
      if (r() < 0.6) p.plano({ tam: [vw, vh * 0.45], en: [x, y + vh * 0.78, 0.025], color: r() < 0.5 ? '#c2453a' : '#ecdcae', sombra: false, tinta: false });
    } else {
      p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.02], color: '#1c2a5e', sombra: false, tinta: false });
      p.plano({ tam: [vw * 0.3, vh * 0.5], en: [x - 0.25, y + vh * 0.62, 0.022], gira: [0, 0, -12], color: '#4a62b8', sombra: false, tinta: false });
    }
    p.caja({ tam: [vw, 0.06, 0.05], en: [x, y + vh / 2 - 0.03, 0.03], color: '#f3ead7', sombra: false });
    p.caja({ tam: [0.06, vh, 0.05], en: [x, y, 0.03], color: '#f3ead7', sombra: false });
    for (const s of [-1, 1]) p.caja({ tam: [0.36, vh, 0.07], en: [x + s * (vw / 2 + 0.2), y, 0.05], color: '#2a6b4f', sombra: false });   // contraventanas
  }
  // chimenea de la cocina (sobre el ala izquierda)
  p.caja({ tam: [0.9, 2.6, 0.9], en: [cx - 1.2, H, -1.6], textura: ladrillo });
  p.caja({ tam: [1.1, 0.2, 1.1], en: [cx - 1.2, H + 2.6, -1.6], color: '#d9c6a0' });
  // cartel, farol de pared, bajante y ristras sobre la cocina
  p.cartel({ texto: 'KITCHEN', tam: [1.5, 0.36], en: [cx, 2.7, 0.06], fondo: '#fff4d6', colorTexto: '#7a1f28', borde: ORO });
  p.caja({ tam: [0.1, B - 0.3, 0.1], en: [cx + 1.55, 0.1, 0.12], color: '#3b3a4c' });                                   // bajante
  p.caja({ tam: [0.2, 0.06, 0.2], en: [cx + 1.55, 2.5, 0.12], color: '#3b3a4c' });
  p.caja({ tam: [0.05, 0.05, 0.45], en: [cx - 1.45, 2.3, 0.22], color: '#3b3a4c' });                                  // brazo del farol
  p.caja({ tam: [0.26, 0.38, 0.26], en: [cx - 1.45, 1.92, 0.43], emite: '#ffd27a', fuerza: 2.2, sombra: false });
  p.cilindro({ radio: 0.18, radio2: 0.02, alto: 0.12, en: [cx - 1.45, 2.3, 0.43], color: '#2b2735', lados: 6 });
  for (let i = 0; i < 5; i++) { p.esfera({ radio: 0.085, en: [cx + 1.3, 2.2 - i * 0.17, 0.1], color: i % 2 ? '#e8b24a' : '#f2d8a0', sombra: false, lados: 8 }); }   // ristra de cebollas
  p.tubo({ puntos: [[cx + 1.3, 2.4, 0.08], [cx + 1.3, 1.3, 0.1]], radio: 0.012, lados: 4, curva: false, color: '#6a4a28' });
  // antepecho exterior de la cocina con dos ollas, y luces del frente
  p.caja({ tam: [2.1, 0.08, 0.4], en: [cx, 0.83, 0.17], color: '#c79a66' });
  for (const s of [-1, 1]) p.tubo({ puntos: [[cx + s * 0.85, 0.83, 0.2], [cx + s * 0.85, 0.45, 0.02]], radio: 0.03, lados: 5, curva: false, color: ORO });
  p.cilindro({ radio: 0.2, alto: 0.3, en: [cx - 0.55, 0.91, 0.2], color: '#c9ced8', lados: 12 });
  p.cilindro({ radio: 0.16, alto: 0.22, en: [cx + 0.5, 0.91, 0.2], color: '#d6322e', lados: 12 });
  p.luz({ en: [cx, 1.5, 1.4], color: '#ffb25a', fuerza: 1.8, alcance: 5.5 });
  p.luz({ en: [0, 2.0, 1.2], color: '#ffcf86', fuerza: 1.8, alcance: 9 });
  p.luz({ en: [4.6, 1.8, 0.9], color: '#ffd27a', fuerza: 1.4, alcance: 7 });
  for (let i = 0; i < 4; i++) {
    const h = p.parte('s' + i, { en: [cx + (i % 2 ? 0.5 : -0.55), 1.25, 0.2] });
    h.esfera({ radio: 0.2, color: '#f4f6ff', cristal: 0.4, lados: 12 });
  }
  // humo de la chimenea
  const hx = cx - 1.2, hy = H + 2.8;
  for (let i = 0; i < 6; i++) {
    const h = p.parte('h' + i, { en: [hx, hy, -1.6] });
    h.esfera({ radio: 0.4, color: '#c9cde8', cristal: 0.4, lados: 12 });
  }
  p.anima((t, g) => {
    for (let i = 0; i < 4; i++) {
      const k = (t * 0.3 + i / 4) % 1, v = g.userData.partes['s' + i];
      v.position.set(cx + (i % 2 ? 0.5 : -0.55) + Math.sin(t * 1.4 + i * 2) * 0.1 * k, 1.25 + k * 1.1, 0.2 + k * 0.2);
      v.scale.setScalar(0.5 + k * 1.2);
    }
    for (let i = 0; i < 6; i++) {
      const k = (t * 0.18 + i / 6) % 1, v = g.userData.partes['h' + i];
      v.position.set(hx + k * 1.6 + Math.sin(t + i) * 0.1, hy + k * 3.2, -1.6 + k * 0.6);
      v.scale.setScalar(0.5 + k * 1.6);
    }
  });
  return p.fin();
});
