// Piezas propias del plató «calle»: la casa de cartón de decorado (con puerta de verdad y timbre) y un par de detalles.
import { Pieza, tex, texturaPropia, registrar, hacer, util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;
const METAL = '#9aa3b8';

/**
 * Fachada de una casa pintada (cartón y contrachapado), plana, que mira a +Z.
 *  - Origen: x = 0 es el centro de la puerta + 0,2 m (la puerta ocupa x de −0,62 a 0,22; el pulsador del timbre está en x = 0,4, y = 1,3);
 *    y = 0 en el suelo; la cara pintada está en z = 0,10; el contrachapado, de −0,04 a 0,04.
 *  - partes.hoja: la puerta (bisagra a la izquierda; abre hacia +Z con rotation.y negativa; opción `abierta` en grados).
 *  - partes.pulsador: el botón del timbre (position.z −0,02 = pulsado).
 *  - partes.haz: el charco de luz amarilla que sale por la puerta abierta (visible = false en reposo salvo con `abierta` > 0).
 */
registrar('calle_fachada', {
  mundo: 'actual',
  desc: 'Fachada de cartón de una casa (3,2 × 4,4 m + tejado; `ancho: 1.6` para la de fila): puerta que abre (partes.hoja, bisagra izquierda, hacia +Z, `abierta` en grados), timbre luminoso con pulsador (partes.pulsador), ventanas pintadas, y por detrás contrachapado y puntales de madera. partes.haz = charco de luz de la puerta abierta. Puerta en x −0,62..0,22, pulsador en x 0,4 y 1,3; cara pintada en z 0,10.',
  op: { ancho: 3.2, alto: 4.4, color: '#ffd36b', tejado: '#7a3fc4', puerta: '#d6334c', marco: '#fff3df', zocalo: '#4a3a8f', cortinas: '#e8478b', interior: '#ffb84a', numero: '12', abierta: 0, puntales: true, utileria: false, luz: false, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_fachada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, cx = -0.2, x0 = cx - W / 2, x1 = cx + W / 2;
  const PX0 = -0.62, PX1 = 0.22, PH = 2.08, PISO = 2.55, ZF = 0.10;
  const ply = '#caa06a', madera = '#9a6a3a', maderaO = '#7a4f2c';

  const yeso = tex.enlucido({ color: o.color, metros: 2.4, semilla: o.semilla });
  const ladr = tex.ladrillo({ color: mezclaColor(o.color, '#c4573b', 0.6), junta: tono(o.color, 0.5), filas: 9, columnas: 5, metros: 1.5, semilla: o.semilla });
  const tejas = tex.tejas({ color: o.tejado, junta: tono(o.tejado, 0.45), filas: 5, columnas: 6, metros: 1.4, semilla: o.semilla });

  // ---- el muro: dos capas (contrachapado atrás, pintura delante), con el hueco de la puerta de verdad ----
  const muro = (xa, xb, ya, yb, t) => {
    const w = xb - xa, h = yb - ya;
    if (w < 0.01 || h < 0.01) return;
    p.caja({ tam: [w, h, 0.08], en: [(xa + xb) / 2, ya, 0], color: ply });
    p.caja({ tam: [w, h, 0.06], en: [(xa + xb) / 2, ya, 0.07], textura: t });
  };
  muro(x0, PX0, 0, PISO, ladr); muro(PX1, x1, 0, PISO, ladr); muro(PX0, PX1, PH, PISO, ladr);
  muro(x0, x1, PISO, H, yeso);

  // ---- zócalo, cornisas, tejado y chimenea ----
  for (const [a, b] of [[x0, PX0 - 0.08], [PX1 + 0.08, x1]]) p.caja({ tam: [b - a, 0.3, 0.05], en: [(a + b) / 2, 0, ZF + 0.02], color: o.zocalo });
  p.caja({ tam: [W + 0.1, 0.1, 0.2], en: [cx, PISO - 0.05, 0.1], color: o.marco });
  p.caja({ tam: [W + 0.22, 0.14, 0.26], en: [cx, H - 0.06, 0.12], color: o.marco });
  const gh = Math.min(1.5, 0.45 + W * 0.28), hw = W / 2 + 0.2, yb = H + 0.08;
  p.extrusion({ forma: [[x0 - 0.2, 0], [x1 + 0.2, 0], [cx, gh]], fondo: 0.1, en: [0, yb, 0.06], textura: tejas });
  const ang = Math.atan2(gh, hw), L = Math.hypot(gh, hw);
  for (const s of [-1, 1]) p.caja({ tam: [L + 0.1, 0.1, 0.17], centro: true, en: [cx + s * hw / 2, yb + gh / 2 + 0.04, 0.1], gira: [0, 0, -s * ang * 180 / Math.PI], color: o.marco });
  { // chimenea
    const xc = cx + W * 0.26, techo = yb + gh * (1 - Math.abs(xc - cx) / hw), alto = techo + 0.5 - yb;
    p.caja({ tam: [0.44, alto, 0.1], en: [xc, yb, 0.03], textura: ladr });
    p.caja({ tam: [0.56, 0.12, 0.16], en: [xc, yb + alto, 0.03], color: tono(o.zocalo, 1.1) });
  }
  // canalón
  p.cilindro({ radio: 0.035, alto: H - 0.1, lados: 8, en: [x1 - 0.1, 0, ZF + 0.07], color: '#59607f' });
  p.cilindro({ radio: 0.045, alto: 0.12, lados: 8, en: [x1 - 0.1, 0.5, ZF + 0.07], color: '#59607f', funde: true });

  // ---- ventanas pintadas ----
  const ventana = (x, y, w, h, encendida, flores) => {
    p.caja({ tam: [w + 0.2, h + 0.2, 0.05], en: [x, y - 0.1, ZF - 0.005], color: o.marco });
    if (encendida) p.plano({ tam: [w, h], en: [x, y + h / 2, ZF + 0.048], emite: '#ffc45a', fuerza: 1.55, sombra: false, tinta: false });
    else {
      p.plano({ tam: [w, h], en: [x, y + h / 2, ZF + 0.048], color: '#3f8fe0', sombra: false, tinta: false });
      p.plano({ tam: [w * 0.18, h * 0.8], en: [x - w * 0.22, y + h / 2, ZF + 0.05], gira: [0, 0, 22], color: '#bfe3ff', sombra: false, tinta: false, funde: true });
    }
    p.caja({ tam: [0.045, h, 0.02], en: [x, y, ZF + 0.05], color: o.marco, funde: true });
    p.caja({ tam: [w, 0.045, 0.02], en: [x, y + h / 2 - 0.02, ZF + 0.05], color: o.marco, funde: true });
    if (encendida) for (const s of [-1, 1]) p.caja({ tam: [w * 0.26, h * 0.95, 0.016], en: [x + s * w * 0.37, y, ZF + 0.058], color: o.cortinas });
    p.caja({ tam: [w + 0.36, 0.07, 0.2], en: [x, y - 0.17, ZF + 0.0], color: o.marco });
    if (flores) {
      p.caja({ tam: [w + 0.1, 0.16, 0.14], en: [x, y - 0.33, ZF + 0.1], color: '#8a5a33' });
      const col = ['#ff4f7a', '#ffd23f', '#ff8a3d', '#ffffff', '#b06cff'];
      for (let i = 0; i < 5; i++) p.esfera({ radio: 0.07, lados: 8, en: [x - w / 2 + 0.08 + i * ((w - 0.16) / 4), y - 0.12, ZF + 0.12], color: col[i % 5] });
      p.caja({ tam: [w, 0.1, 0.1], en: [x, y - 0.2, ZF + 0.1], color: '#2fa05a', funde: true });
    }
  };
  if (W >= 2.4) {
    ventana(x0 + 0.58, 1.0, 0.62, 0.9, false, true);
    ventana(x1 - 0.5, 1.0, 0.6, 0.9, false, true);
    ventana(cx - W * 0.27, 3.0, 0.62, 0.95, true, false);
    ventana(cx + W * 0.27, 3.0, 0.62, 0.95, true, false);
    ventana(cx, 3.0, 0.5, 0.95, false, false);
  } else {
    ventana(cx, 3.0, 0.62, 0.95, true, false);
  }

  // ---- la puerta de verdad ----
  const cd = (PX0 + PX1) / 2;
  for (const s of [-1, 1]) p.caja({ tam: [0.09, PH + 0.06, 0.17], en: [s < 0 ? PX0 - 0.045 : PX1 + 0.045, 0, 0.085], color: o.marco, funde: s > 0 });
  p.caja({ tam: [PX1 - PX0 + 0.26, 0.13, 0.2], en: [cd, PH, 0.1], color: o.marco, funde: true });
  const interior = texturaPropia('calle_interior:' + o.interior, null, [128, 256], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, tono(o.interior, 0.78)); gr.addColorStop(0.55, o.interior); gr.addColorStop(1, tono(o.interior, 0.62));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(122,63,196,0.32)'; g.fillRect(0, h * 0.8, w, h * 0.2);                // zócalo del pasillo
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(w * 0.18, h * 0.22, w * 0.3, h * 0.2);  // un cuadro pintado
    g.fillStyle = 'rgba(80,30,120,0.35)'; g.fillRect(w * 0.7, h * 0.3, w * 0.07, h * 0.5);     // perchero
  });
  p.plano({ tam: [PX1 - PX0, PH], en: [cd, PH / 2, -0.03], textura: interior, emite: true, fuerza: 1.45, sombra: false });
  const hoja = p.parte('hoja', { en: [PX0, 0, 0.05], gira: -o.abierta });
  const hw2 = PX1 - PX0 - 0.01;
  hoja.caja({ tam: [hw2, PH - 0.02, 0.05], en: [hw2 / 2, 0.01, 0], color: o.puerta });
  for (const z of [0.03, -0.03]) for (const [y, h] of [[0.16, 0.74], [1.04, 0.78]]) hoja.caja({ tam: [hw2 - 0.3, h, 0.016], en: [hw2 / 2, y, z], color: tono(o.puerta, 1.22) });
  hoja.cilindro({ radio: 0.04, alto: 0.1, lados: 10, centro: true, gira: [90, 0, 0], en: [hw2 - 0.1, 0.98, 0], color: '#f2c230' });
  hoja.caja({ tam: [0.3, 0.05, 0.02], en: [hw2 / 2, 1.45, 0.03], color: '#f2c230' });
  hoja.cilindro({ radio: 0.065, alto: 0.02, lados: 12, centro: true, gira: [90, 0, 0], en: [hw2 / 2, 1.76, 0.032], emite: '#bfe6ff', fuerza: 1.2, sombra: false });
  // el felpudo
  p.plano({ suelo: true, tam: [0.9, 0.5], en: [cd, 0.03, ZF + 0.36], color: '#b0223d', sombra: false });
  // el charco de luz de la puerta abierta
  const haz = p.parte('haz', { en: [cd, 0.035, ZF] });
  haz.extrusion({ forma: [[-0.42, 0], [0.42, 0], [0.95, -2.3], [-0.95, -2.3]], fondo: 0.01, gira: [-90, 0, 0], emite: '#ffc93a', fuerza: 0.8, sombra: false, tinta: false });

  // ---- el timbre ----
  p.caja({ tam: [0.17, 0.34, 0.03], en: [0.4, 1.13, ZF + 0.015], color: '#2a2540' });
  p.caja({ tam: [0.13, 0.3, 0.012], en: [0.4, 1.15, ZF + 0.036], color: '#cfd5e6', funde: true });
  for (let k = 0; k < 3; k++) p.caja({ tam: [0.08, 0.014, 0.01], en: [0.4, 1.4 - k * 0.03, ZF + 0.046], color: '#4a4f66', funde: true });
  p.cilindro({ radio: 0.085, alto: 0.01, lados: 16, centro: true, gira: [90, 0, 0], en: [0.4, 1.3, ZF + 0.046], emite: '#ff9a2a', fuerza: 2.1, sombra: false, funde: true });
  const pul = p.parte('pulsador', { en: [0.4, 1.3, ZF + 0.05] });
  pul.cilindro({ radio: 0.062, alto: 0.016, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0, 0.0], color: '#8b93ab' });
  pul.cilindro({ radio: 0.046, alto: 0.03, lados: 14, centro: true, gira: [90, 0, 0], en: [0, 0, 0.015], emite: '#ffe14a', fuerza: 3.4, sombra: false });
  p.caja({ tam: [0.1, 0.06, 0.012], en: [0.4, 1.16, ZF + 0.046], color: '#fff6dc', funde: true });
  // el farolillo del porche
  p.caja({ tam: [0.05, 0.05, 0.16], en: [0.4, 1.86, ZF + 0.08], color: '#2a2540' });
  p.caja({ tam: [0.14, 0.2, 0.14], en: [0.4, 1.7, ZF + 0.2], emite: '#ffd68a', fuerza: 2.6, sombra: false });
  p.caja({ tam: [0.18, 0.04, 0.18], en: [0.4, 1.9, ZF + 0.2], color: '#2a2540', funde: true });
  if (o.luz) p.luz({ en: [0.4, 1.7, ZF + 0.9], color: '#ffd28a', fuerza: 1.5, alcance: 5 });
  // el número
  p.cartel({ texto: o.numero, tam: [0.36, 0.2], en: [cd, 2.32, ZF + 0.004], fondo: '#fff3df', colorTexto: '#2a1a2e', borde: '#2a1a2e' });

  // ---- por detrás: contrachapado desnudo, listones, puntales y sacos de arena ----
  if (o.puntales) {
    for (const y of [0.7, H - 0.95]) p.caja({ tam: [W - 0.2, 0.13, 0.06], en: [cx, y, -0.07], color: maderaO });
    for (const s of [-1, 1]) p.caja({ tam: [0.11, H - 0.5, 0.06], en: [cx + s * (W / 2 - 0.16), 0.1, -0.07], color: maderaO });
    const apoyos = W > 2.4 ? [cx - W / 2 + 0.5, cx + W / 2 - 0.5] : [cx - 0.3, cx + 0.3];
    const yTop = H - 0.9, dz = 1.0, ang2 = Math.atan2(dz, yTop) * 180 / Math.PI, largo = Math.hypot(yTop, dz);
    apoyos.forEach((x, i) => {
      p.caja({ tam: [0.1, largo, 0.07], en: [x, 0, -dz - 0.06], gira: [ang2, 0, 0], color: madera });
      p.caja({ tam: [0.2, 0.09, 0.9], en: [x, 0, -dz - 0.35], color: maderaO });
      p.caja({ tam: [0.16, 0.16, 0.02], en: [x, yTop - 0.1, -0.1], color: METAL });
      p.esfera({ radio: 0.24, achata: 0.55, lados: 10, en: [x - 0.18, 0.13, -dz - 0.4], color: '#c2ab7e' });
      p.esfera({ radio: 0.22, achata: 0.55, lados: 10, en: [x + 0.2, 0.12, -dz - 0.55], color: '#b59c70' });
      p.caja({ tam: [0.08, 0.08, 0.5], en: [x, 0.5, -0.42], gira: [-38, 0, 0], color: maderaO, centro: true });
    });
    p.cartel({ texto: 'DECORADO ' + o.numero, tam: [Math.min(1.5, W * 0.6), 0.3], en: [cx, 1.5, -0.044], gira: [0, 180, 0], fondo: '#f3e9cf', colorTexto: '#3b2a4a', borde: '#5a3a24' });
  }

  if (o.utileria) {
    // lo que se deja detrás de un decorado: una escalera, cajas de cartón y botes de pintura
    p.pon(hacer('escalera_mano', { alto: 3, ancho: 0.5 }), { en: [cx - 0.55, 0, -1.9], gira: 180 });
    p.pon(hacer('caja', { tam: [0.9, 0.7, 0.7], tipo: 'carton' }), { en: [cx + 0.65, 0, -1.55], gira: -8 });
    p.pon(hacer('caja', { tam: 0.6, tipo: 'carton' }), { en: [cx + 0.7, 0.7, -1.55], gira: 14 });
    p.pon(hacer('cubo', { agua: '#ff4fa3' }), { en: [cx, 0, -1.4] });
    p.pon(hacer('cubo', { agua: '#3fe0c8', color: '#c9ced8' }), { en: [cx + 0.35, 0, -1.95] });
  }
  const g = p.fin();
  g.userData.partes.haz.visible = o.abierta > 0;
  return g;
});

/** Bordillo de acera a lo largo de X (con alguna rejilla de desagüe). */
registrar('calle_bordillo', {
  mundo: 'actual', desc: 'Bordillo de acera a lo largo de X (largo 60), 0,12 m de alto, con rejillas de desagüe.',
  op: { largo: 60, color: '#d8d3ee', semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_bordillo', { tinta: 'suelo' });
  p.caja({ tam: [o.largo, 0.1, 0.2], color: o.color, sombra: false });
  for (let x = -o.largo / 2 + 6; x < o.largo / 2 - 3; x += 11.5) {
    p.caja({ tam: [0.9, 0.012, 0.4], en: [x, 0.012, 0.42], color: '#262a40', sombra: false, tinta: false });
    for (let k = 0; k < 5; k++) p.caja({ tam: [0.04, 0.016, 0.34], en: [x - 0.36 + k * 0.18, 0.024, 0.42], color: '#6a7094', sombra: false, tinta: false, funde: true });
  }
  return p.fin();
});

/** Charco de luz cálida sobre el suelo bajo una farola: una luz puntual baja y, si `disco`, un óvalo pintado. */
registrar('calle_charcoluz', {
  mundo: 'actual', desc: 'Charco de luz cálida sobre el suelo bajo una farola (luz puntual baja de `radio` m de alcance; `disco: true` pinta además un óvalo).',
  op: { radio: 2.6, color: '#ffc864', fuerza: 2.4, disco: false },
}, (o) => {
  const p = new Pieza('calle_charcoluz', { tinta: 'suelo' });
  if (o.disco) p.cilindro({ radio: o.radio, alto: 0.006, lados: 28, en: [0, 0.042, 0], escala: [1, 1, 0.78], color: mezclaColor(o.color, '#ffffff', 0.35), sombra: false, tinta: false });
  p.luz({ en: [0, 1.3, 0], color: o.color, fuerza: o.fuerza, alcance: o.radio * 2.2 });
  return p.fin();
});
