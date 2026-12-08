// Fachada parisina de dibujos (estilo Haussmann, 1925): bajo de piedra con tienda (o la comisaría), pisos de piedra crema
// con ventanas altas, balcón corrido de forja en el segundo y en el último piso, cornisa, mansarda de pizarra con buhardillas
// y chimeneas con sus tiestos de barro.
//
//   import '../piezas/calle-fachada.js';
//   ['calle_fachada', { en: [-7, 0, -6], gira: 90, ancho: 12, bajo: 'comisaria', id: 'comisaria' }]
//
// OJO: `en` es el centro de la base de la CARA DE DELANTE (la línea de fachada); el bloque crece hacia −Z (`fondo`).
// De noche (cuando las luces de las farolas cuentan enteras) se encienden solas algunas ventanas y los escaparates:
// van en la parte `noche` (partes.noche), que la pieza enseña u oculta según la luz del plano.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

const { tono, azar } = util;

/** ¿Es de noche en este fotograma? Lee cuánto cuentan las luces puntuales del plató (día 0,22; noche 1). */
export function esNoche(g) {
  let l = g.userData.calleLuzRef;
  if (l === undefined || (l && !l.parent)) {
    let r = g; while (r.parent) r = r.parent;
    l = null;
    r.traverse((o) => { if (!l && o.isPointLight && o.userData.fuerza > 0 && !o.userData.parpadea) l = o; });
    g.userData.calleLuzRef = l;
  }
  return l ? l.intensity / l.userData.fuerza > 0.5 : false;
}

/** Un vano × un piso de piedra crema con su ventana alta (balconera), marco claro, cortinas y clave en el dintel. */
function texPiso({ color, vidrio, vano, piso }) {
  return texturaPropia('calle-fachada-piso:' + JSON.stringify({ color, vidrio, vano, piso }), [vano, piso], [256, 320], (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    // juntas de la sillería
    g.fillStyle = tono(color, 0.86);
    for (const k of [0.25, 0.5, 0.75]) g.fillRect(0, h * k, w, 2);
    g.fillRect(0, h - 8, w, 8);
    // ventana: 0,42 del vano de ancho; del 18 % al 86 % del piso
    const x = w * 0.29, y = h * 0.18, ww = w * 0.42, hh = h * 0.68;
    g.fillStyle = tono(color, 1.12); g.fillRect(x - 12, y - 12, ww + 24, hh + 12);      // moldura
    g.fillStyle = tono(color, 0.7); g.fillRect(x - 12, y - 12, ww + 24, 3);
    g.fillStyle = tono(color, 1.16); g.fillRect(x + ww / 2 - 9, y - 22, 18, 16);        // clave
    g.fillStyle = '#f4f1e8'; g.fillRect(x - 4, y - 4, ww + 8, hh + 4);                  // carpintería blanca
    const gr = g.createLinearGradient(0, y, 0, y + hh); gr.addColorStop(0, tono(vidrio, 0.8)); gr.addColorStop(1, tono(vidrio, 1.15));
    g.fillStyle = gr; g.fillRect(x, y, ww, hh);
    g.fillStyle = '#f7ead0'; g.fillRect(x, y, ww * 0.16, hh); g.fillRect(x + ww * 0.84, y, ww * 0.16, hh);   // visillos
    g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(x + ww * 0.2, y + hh * 0.6); g.lineTo(x + ww * 0.55, y + hh * 0.1); g.lineTo(x + ww * 0.7, y + hh * 0.1); g.lineTo(x + ww * 0.3, y + hh * 0.6); g.fill();
    g.fillStyle = '#f4f1e8'; g.fillRect(x + ww / 2 - 3, y, 6, hh); g.fillRect(x, y + hh * 0.36, ww, 5); g.fillRect(x, y + hh * 0.68, ww, 5);
  });
}

/** Barandilla de forja (recorte por alfa): pasamanos, barrotes y una voluta cada metro. */
function texReja(color) {
  return texturaPropia('calle-fachada-reja:' + color, [1, 1], [256, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = color; g.fillStyle = color;
    g.fillRect(0, 0, w, 20); g.fillRect(0, h - 16, w, 16); g.fillRect(0, h * 0.72, w, 8);
    for (let i = 0; i < 8; i++) g.fillRect(i * (w / 8) + w / 16 - 3, 0, 7, h);
    g.lineWidth = 7;
    for (const cx of [w * 0.25, w * 0.75]) { g.beginPath(); g.arc(cx, h * 0.45, w * 0.1, 0, Math.PI * 2); g.stroke(); }
  });
}

registrar('calle_fachada', {
  mundo: 'comun',
  desc: 'Fachada parisina (Haussmann): bajo de piedra con tienda, café, portal o comisaría; pisos crema con balconeras; balcón de forja corrido en el 2.º y el último; cornisa; mansarda de pizarra con buhardillas y chimeneas. `en` = centro de la base de la cara de delante (crece hacia −Z). partes.noche = ventanas y escaparates encendidos (solos de noche); en la comisaría, partes.farol (el farol azul de la puerta) y partes.puerta.',
  op: { ancho: 12, fondo: 9, pisos: 4, altoPiso: 3, alto_bajo: 4.4, color: '#f0e1c0', vidrio: '#5a7fb8', tejado: '#5c7094', forja: '#22252f',
    bajo: 'tienda', colorTienda: '#b8323a', rotulo: 'BOULANGERIE', toldo: '#e23b3b', portal: true, encendidas: 0.4, chimeneas: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_fachada', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const n = Math.max(2, Math.round(o.ancho / 2.4)), vano = o.ancho / n, W = o.ancho, F = o.fondo;
  const B = o.alto_bajo, P = o.altoPiso, H = B + o.pisos * P;
  const noche = p.parte('noche');
  const luzVentana = { emite: '#ffd27a', fuerza: 1.25, tinta: false, sombra: false };
  const piedra = tono(o.color, 0.93);

  // ---- el bloque ----
  p.caja({ tam: [W, H, F - 0.3], en: [0, 0, -0.3 - (F - 0.3) / 2], color: tono(o.color, 0.9) });
  p.caja({ tam: [W, o.pisos * P, 0.3], en: [0, B, -0.15], textura: texPiso({ color: o.color, vidrio: o.vidrio, vano, piso: P }), funde: true });
  p.caja({ tam: [W, B, 0.3], en: [0, 0, -0.15], textura: tex.sillares({ color: piedra, junta: tono(o.color, 0.62), filas: 6, columnas: 3, metros: B, semilla: o.semilla }), funde: true });
  // impostas y cornisa
  p.caja({ tam: [W + 0.04, 0.26, 0.5], en: [0, B - 0.13, 0], color: tono(o.color, 1.06) });
  p.caja({ tam: [W + 0.1, 0.42, 0.8], en: [0, H - 0.1, 0.05], color: tono(o.color, 1.08) });
  p.caja({ tam: [W + 0.1, 0.1, 0.9], en: [0, H + 0.32, 0.05], color: tono(o.color, 0.8), funde: true });

  // ---- balcones ----
  const reja = texReja(o.forja);
  const barandilla = (x, y, z, ancho, alto) => p.plano({ tam: [ancho, alto], en: [x, y + alto / 2, z], textura: reja, alfa: 0.5, dobleCara: true, tinta: false, sombra: false });
  const corridos = new Set([1, o.pisos - 1]);
  for (let i = 0; i < o.pisos; i++) {
    const y = B + i * P;
    if (corridos.has(i)) {
      p.caja({ tam: [W - 0.3, 0.16, 0.62], en: [0, y - 0.06, 0.31], color: tono(o.color, 1.04) });
      for (let k = 0; k <= n; k++) p.caja({ tam: [0.14, 0.3, 0.5], en: [-W / 2 + 0.25 + k * ((W - 0.5) / n), y - 0.34, 0.25], color: tono(o.color, 0.95), funde: true });
      barandilla(0, y + 0.1, 0.6, W - 0.32, 0.95);
      for (const s of [-1, 1]) p.plano({ tam: [0.6, 0.95], en: [s * (W / 2 - 0.16), y + 0.575, 0.31], gira: 90, textura: reja, alfa: 0.5, dobleCara: true, tinta: false, sombra: false });
    } else {
      for (let k = 0; k < n; k++) {
        const x = -W / 2 + vano * (k + 0.5);
        p.caja({ tam: [vano * 0.42 + 0.3, 0.08, 0.2], en: [x, y + 0.08, 0.1], color: tono(o.color, 1.05) });
        barandilla(x, y + 0.16, 0.16, vano * 0.42 + 0.2, 0.7);
      }
    }
    // ventanas encendidas (de noche)
    for (let k = 0; k < n; k++) if (r() < o.encendidas) {
      const x = -W / 2 + vano * (k + 0.5);
      noche.plano({ tam: [vano * 0.42 * 0.94, P * 0.66], en: [x, y + P * (1 - 0.18 - 0.34), 0.012], ...luzVentana, fuerza: 0.9 + r() * 0.5 });
    }
  }

  // ---- mansarda de pizarra, buhardillas y chimeneas ----
  const Y0 = H + 0.42, s0 = 0.25;
  const pizarra = tex.tejas({ color: o.tejado, junta: tono(o.tejado, 0.55), filas: 8, columnas: 8, metros: 1.4, semilla: o.semilla });
  p.extrusion({ forma: [[s0, 0], [s0 + 1.1, 3.1], [s0 + 2.6, 3.8], [F - 2.6, 3.8], [F - 1.1, 3.1], [F, 0]], fondo: W - 0.05, gira: [0, 90, 0], en: [0, Y0, 0], textura: pizarra });
  p.caja({ tam: [W - 0.05, 0.12, F - 5.4], en: [0, Y0 + 3.8, -F / 2], color: '#8d97a8', funde: true });
  for (let k = 0; k < n; k++) {
    const x = -W / 2 + vano * (k + 0.5);
    p.caja({ tam: [1.0, 1.55, 1.5], en: [x, Y0 + 0.55, -1.05], color: tono(o.color, 1.04) });
    p.caja({ tam: [0.6, 0.95, 0.04], en: [x, Y0 + 0.82, -0.29], color: tono(o.vidrio, 0.75), funde: true });
    p.caja({ tam: [0.06, 0.95, 0.05], en: [x, Y0 + 0.82, -0.27], color: '#f4f1e8', funde: true });
    p.tejado({ tam: [1.3, 0.55, 1.7], en: [x, Y0 + 2.1, -1.1], color: tono(o.tejado, 0.85) });
    if (r() < o.encendidas * 0.8) noche.plano({ tam: [0.56, 0.9], en: [x, Y0 + 1.29, -0.26], ...luzVentana });
  }
  if (o.chimeneas) {
    for (const s of [-1, 1]) {
      const x = s * (W / 2 - 0.45), z = -F * (0.38 + r() * 0.2);
      p.caja({ tam: [0.75, 2.2, 1.8], en: [x, Y0 + 2.6, z], color: tono(o.color, 0.88) });
      p.caja({ tam: [0.9, 0.14, 1.95], en: [x, Y0 + 4.8, z], color: tono(o.color, 0.75), funde: true });
      for (let k = -1; k <= 1; k++) p.cilindro({ radio: 0.11, radio2: 0.08, alto: 0.42 + r() * 0.2, lados: 8, en: [x, Y0 + 4.94, z + k * 0.5], color: '#d8632f' });
    }
  }

  // ---- el bajo ----
  const zf = 0.0;
  if (o.bajo === 'comisaria') {
    const azul = '#1d3a8a';
    // puerta de dos hojas (azul) con montante, marco de piedra
    p.caja({ tam: [2.5, 2.75, 0.16], en: [0, 0, zf + 0.08], color: tono(piedra, 1.08) });
    const puerta = p.parte('puerta', { en: [0, 0, zf + 0.17] });
    puerta.caja({ tam: [2.0, 2.25, 0.08], en: [0, 0, 0], color: azul });
    for (const s of [-1, 1]) for (const yy of [0.22, 1.22]) puerta.caja({ tam: [0.72, 0.82, 0.04], en: [s * 0.48, yy, 0.05], color: tono(azul, 1.35), funde: true });
    puerta.caja({ tam: [0.04, 2.25, 0.05], en: [0, 0, 0.05], color: '#10204d', funde: true });
    for (const s of [-1, 1]) puerta.esfera({ radio: 0.05, en: [s * 0.12, 1.15, 0.1], color: '#f2c230' });
    p.caja({ tam: [2.0, 0.3, 0.06], en: [0, 2.3, zf + 0.17], color: tono(o.vidrio, 0.8) });
    // el rótulo POLICE, grande, encima de la puerta
    p.caja({ tam: [3.3, 0.86, 0.08], en: [0, 2.66, zf + 0.2], color: '#f2f2ee' });
    p.cartel({ texto: 'POLICE', tam: [3.1, 0.7], en: [0, 3.09, zf + 0.25], fondo: azul, colorTexto: '#ffffff', borde: '#f2f2ee' });
    // ventanas con reja a los lados
    for (const s of [-1, 1]) {
      const x = s * Math.min(W / 2 - 1.3, 3.4);
      p.caja({ tam: [1.5, 2.1, 0.1], en: [x, 0.9, zf + 0.05], color: tono(piedra, 1.08) });
      p.caja({ tam: [1.2, 1.8, 0.04], en: [x, 1.05, zf + 0.1], color: tono(o.vidrio, 0.9), funde: true });
      for (let k = 0; k < 6; k++) p.cilindro({ radio: 0.022, alto: 1.8, lados: 5, en: [x - 0.5 + k * 0.2, 1.05, zf + 0.16], color: o.forja });
      p.caja({ tam: [1.25, 0.05, 0.05], en: [x, 1.9, zf + 0.16], color: o.forja });
      noche.plano({ tam: [1.1, 1.7], en: [x, 1.95, zf + 0.125], emite: '#ffe1a0', fuerza: 0.85, tinta: false, sombra: false });
    }
    // tablón de avisos
    const xa = -Math.min(W / 2 - 0.5, 4.9);
    p.caja({ tam: [0.62, 0.85, 0.05], en: [xa, 1.25, zf + 0.03], color: '#6e4a2c' });
    p.caja({ tam: [0.5, 0.66, 0.02], en: [xa, 1.34, zf + 0.065], color: '#f6eedb', funde: true });
    for (let k = 0; k < 5; k++) p.caja({ tam: [0.36, 0.03, 0.01], en: [xa, 1.86 - k * 0.1, zf + 0.08], color: '#3a3d4a', funde: true });
    // banderas tricolores a los lados del rótulo (partes.bandera_izq / bandera_der)
    for (const s of [-1, 1]) {
      const asta = p.parte('bandera_' + (s < 0 ? 'izq' : 'der'), { en: [s * 2.1, 4.0, zf + 0.05], gira: [0, s < 0 ? 240 : -60, 0] });
      const ang = 30 * Math.PI / 180, L = 1.8, ux = Math.cos(ang), uy = Math.sin(ang);
      asta.tubo({ puntos: [[0, 0, 0], [ux * L, uy * L, 0]], radio: 0.03, lados: 6, curva: false, color: '#c9a640' });
      asta.esfera({ radio: 0.065, en: [ux * L, uy * L, 0], color: '#f2c230' });
      ['#2456c8', '#f8f6f0', '#e02b35'].forEach((c, i) => {
        const k0 = 0.3 + i * 0.22, k1 = k0 + 0.22;
        const a = [ux * L * k0, uy * L * k0], b = [ux * L * k1, uy * L * k1];
        asta.extrusion({ forma: [a, b, [b[0], b[1] - 0.8], [a[0], a[1] - 0.8]], fondo: 0.02, color: c, funde: i > 0 });
      });
    }
    // el farol azul de la comisaría, en la pared junto a la puerta (partes.farol)
    const farol = p.parte('farol', { en: [1.75, 2.75, zf] });
    farol.tubo({ puntos: [[0, 0.1, 0], [0, 0.32, 0.18], [0, 0.3, 0.48]], radio: 0.03, lados: 6, color: o.forja });
    farol.caja({ tam: [0.36, 0.06, 0.36], en: [0, -0.32, 0.48], color: o.forja });
    farol.caja({ tam: [0.3, 0.5, 0.3], en: [0, -0.26, 0.48], color: '#7fb2ff' });
    farol.cilindro({ radio: 0.26, radio2: 0.05, alto: 0.2, lados: 4, en: [0, 0.24, 0.48], gira: [0, 45, 0], color: o.forja });
    farol.cartel({ texto: 'POLICE', tam: [0.29, 0.12], en: [0, -0.06, 0.635], fondo: '#1d3a8a', colorTexto: '#ffffff', borde: '#1d3a8a' });
    const brillo = farol.parte('brillo', { en: [0, 0, 0] });
    brillo.caja({ tam: [0.31, 0.44, 0.31], en: [0, -0.23, 0.48], emite: '#6fa4ff', fuerza: 2.6, tinta: false, sombra: false });
    farol.luz({ en: [0, -0.2, 0.75], color: '#7fa8ff', fuerza: 2.4, alcance: 7 });
  } else if (o.bajo === 'tienda' || o.bajo === 'cafe') {
    const ct = o.colorTienda, x0 = -W / 2 + 0.6, x1 = o.portal ? W / 2 - 2.7 : W / 2 - 0.6, sw = x1 - x0, xc = (x0 + x1) / 2;
    p.caja({ tam: [sw, 3.7, 0.14], en: [xc, 0, zf + 0.07], color: ct });
    p.caja({ tam: [sw + 0.12, 0.14, 0.24], en: [xc, 3.7, zf + 0.08], color: tono(ct, 0.7), funde: true });
    // escaparates y puerta
    const nv = Math.max(2, Math.round(sw / 1.9)), pv = sw / nv, iPuerta = Math.floor(nv / 2);
    for (let k = 0; k < nv; k++) {
      const x = x0 + pv * (k + 0.5);
      if (k === iPuerta) {
        p.caja({ tam: [pv * 0.7, 2.55, 0.05], en: [x, 0, zf + 0.15], color: tono(ct, 0.55) });
        p.caja({ tam: [pv * 0.5, 1.5, 0.03], en: [x, 0.9, zf + 0.18], color: tono(o.vidrio, 1.05), funde: true });
        noche.plano({ tam: [pv * 0.48, 1.45], en: [x, 1.65, zf + 0.2], emite: '#ffd890', fuerza: 0.9, tinta: false, sombra: false });
      } else {
        p.caja({ tam: [pv * 0.82, 0.65, 0.1], en: [x, 0, zf + 0.15], color: tono(ct, 0.8) });
        p.caja({ tam: [pv * 0.82, 2.1, 0.04], en: [x, 0.65, zf + 0.15], color: tono(o.vidrio, 1.12), funde: true });
        p.caja({ tam: [0.05, 2.1, 0.05], en: [x, 0.65, zf + 0.18], color: tono(ct, 0.7), funde: true });
        // género en el escaparate
        for (let j = 0; j < 3; j++) p.esfera({ radio: 0.13, achata: 0.7, en: [x - pv * 0.25 + j * pv * 0.25, 0.82, zf + 0.2], color: o.bajo === 'cafe' ? '#f4f1e8' : ['#e0a04a', '#c97a2e', '#f2c26a'][j], sombra: false });
        noche.plano({ tam: [pv * 0.8, 2.05], en: [x, 1.69, zf + 0.175], emite: '#ffd890', fuerza: 1.0, tinta: false, sombra: false });
      }
    }
    // rótulo y toldo
    p.cartel({ texto: o.rotulo, tam: [Math.min(sw - 0.4, o.rotulo.length * 0.42 + 0.6), 0.6], en: [xc, 3.25, zf + 0.15], fondo: tono(ct, 0.6), colorTexto: '#ffe9a8', borde: '#f2c230' });
    if (o.toldo) p.caja({ tam: [sw + 0.1, 0.05, 1.5], en: [xc, 2.72, zf + 0.85], gira: [20, 0, 0], textura: tex.tela({ color: o.toldo, rayas: 3, metros: 0.9 }) });
    if (o.toldo) for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.03, 1.4], en: [xc + s * (sw / 2), 2.75, zf + 0.75], gira: [20, 0, 0], color: o.forja, funde: true });
  }
  // portal de vecinos (porte-cochère) a la derecha
  if (o.portal && o.bajo !== 'comisaria') {
    const x = W / 2 - 1.5;
    p.caja({ tam: [2.2, 3.5, 0.12], en: [x, 0, zf + 0.06], color: tono(piedra, 1.08) });
    p.caja({ tam: [1.8, 3.2, 0.06], en: [x, 0, zf + 0.13], color: '#2f5a4a', funde: true });
    for (const s of [-1, 1]) p.caja({ tam: [0.7, 1.2, 0.03], en: [x + s * 0.44, 1.5, zf + 0.17], color: '#3d7560', funde: true });
    p.caja({ tam: [0.05, 3.2, 0.04], en: [x, 0, zf + 0.17], color: '#1d3a30', funde: true });
    p.esfera({ radio: 0.07, en: [x, 1.3, zf + 0.2], color: '#f2c230' });
  }
  p.anima((t, g) => { const nn = g.userData.partes && g.userData.partes.noche; if (nn) nn.visible = esNoche(g); const b = g.userData.partes && g.userData.partes.brillo; if (b) b.visible = esNoche(g); });
  return p.fin();
});
