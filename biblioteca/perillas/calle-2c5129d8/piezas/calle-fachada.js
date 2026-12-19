// Fachadas de la calle romana (Roma, 354 d. C.): la insula (casa de vecinos con tiendas) y la domus del senador.
// Convenio de estas piezas: la FACHADA queda en z = 0 mirando a +Z y el edificio se mete hacia −Z (fondo). x centrado.
import { Pieza, tex, texturaPropia, registrar, hacer, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const G = 180 / Math.PI;
const TRAV = '#f1e2bd', MARMOL = '#f7efe0', BRONCE = '#d9a23a', OSCURO = '#3a2216';

/** Silueta de arco de medio punto (puerta o ventana) de ancho w y alto h, apoyada en y = 0. */
function formaArco(w, h, n = 14) {
  const r = w / 2, hs = Math.max(0.01, h - r), pts = [[-r, 0], [r, 0], [r, hs]];
  for (let i = 1; i < n; i++) { const a = (i / n) * Math.PI; pts.push([Math.cos(a) * r, hs + Math.sin(a) * r]); }
  pts.push([-r, hs]);
  return pts;
}
/** Marco de piedra en forma de arco (con el hueco vaciado) + el fondo del hueco, pegado a la pared en z. */
function vano(p, cx, y0, w, h, z, { marco = TRAV, fondo = OSCURO, brillo = null, grueso = 0.18, relieve = 0.1 } = {}) {
  p.extrusion({ forma: formaArco(w, h), fondo: 0.02, en: [cx, y0, z + 0.01], color: fondo, ...(brillo ? { emite: brillo, fuerza: 0.9 } : {}) });
  p.extrusion({ forma: formaArco(w + grueso * 2, h + grueso), agujeros: [formaArco(w, h)], fondo: relieve, en: [cx, y0, z + relieve / 2], color: marco });
}
/** Toldo de rayas inclinado sobre un vano: `ancho` m, que sale `vuelo` m de la pared. */
function toldo(p, cx, y, z, ancho, c1, c2, vuelo = 0.8) {
  const n = 7, sw = ancho / n, a = 24;
  for (let i = 0; i < n; i++) {
    p.caja({ tam: [sw + 0.005, 0.05, vuelo / Math.cos(a / G)], centro: true, en: [cx - ancho / 2 + sw * (i + 0.5), y, z + vuelo / 2], gira: [a, 0, 0], color: i % 2 ? c2 : c1, sombra: true });
  }
  p.caja({ tam: [ancho, 0.16, 0.04], centro: true, en: [cx, y - vuelo * 0.42 - 0.07, z + vuelo - 0.01], color: c1 });
}
/** Tejado a dos aguas con cumbrera a lo largo de X, centrado sobre el edificio (zc = centro en z). */
function tejadoRomano(p, o, W, D, zc, H, hr, colTejado, yeso) {
  const alero = 0.55, fi = Math.atan2(hr, D / 2), media = (D / 2 + alero) / 2, L = (D / 2 + alero) / Math.cos(fi);
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [0, hr]], fondo: W, en: [0, H, zc], gira: 90, textura: yeso, funde: true });
  const cub = tex.tejas({ color: colTejado });
  for (const s of [1, -1]) p.caja({ tam: [W + alero * 2, 0.17, L + 0.12], centro: true, en: [0, H + hr - media * Math.tan(fi) + 0.1, zc + s * media], gira: [fi * G, s > 0 ? 0 : 180, 0], textura: cub });
  p.cilindro({ radio: 0.14, alto: W + alero * 2 + 0.06, centro: true, en: [0, H + hr + 0.15, zc], gira: [0, 0, 90], lados: 8, color: tono(colTejado, 0.8) });
}

// ---------------------------------------------------------------------------------------------------------------------
registrar('calle_insula', {
  mundo: 'antiguo',
  desc: 'Insula romana (casa de vecinos): planta baja de ladrillo con tiendas de arco y toldos, pisos de estuco con ventanas de arco, postigos, balcón y colada; tejado de tejas. Fachada en z = 0 mirando a +Z, cuerpo hacia −Z.',
  op: { ancho: 5, fondo: 4, pisos: 2, altoPiso: 3.3, color: '#eaa63a', ladrillo: '#c24a28', tejado: '#d6552c', postigos: '#a8321f', toldo1: '#d92b2b', toldo2: '#f6e7b8', ropa: true, balcon: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_insula', { tinta: 'edificio' });
  const r = azar(o.semilla + 5);
  const W = o.ancho, D = o.fondo, h1 = o.altoPiso, N = o.pisos, H = h1 * N, vuelo = 0.3;
  const yeso = tex.enlucido({ color: o.color, semilla: o.semilla }), lad = tex.ladrillo({ color: o.ladrillo, metros: 1.1, semilla: o.semilla });
  // volúmenes: planta baja de ladrillo; arriba el estuco, que vuela 30 cm sobre la calle
  p.caja({ tam: [W, h1, D], en: [0, 0, -D / 2], textura: lad });
  for (let k = 1; k < N; k++) p.caja({ tam: [W + vuelo, h1, D + vuelo], en: [0, k * h1, -D / 2 + vuelo / 2], textura: yeso });
  const zU = vuelo; // cara de los pisos altos
  for (let k = 1; k <= N - 1; k++) p.caja({ tam: [W + vuelo + 0.2, 0.26, 0.5], en: [0, k * h1 - 0.13, zU - 0.15], color: TRAV });
  // esquinas de piedra en la planta baja
  for (const s of [-1, 1]) p.caja({ tam: [0.3, h1, 0.2], en: [s * (W / 2 - 0.1), 0, 0.02], color: TRAV });
  // planta baja: tiendas con arco, mostrador, género y toldo
  const nt = Math.max(1, Math.round(W / 2.5)), sp = (W - 0.6) / nt, wa = Math.min(1.7, sp - 0.65), ha = 2.55;
  for (let i = 0; i < nt; i++) {
    const cx = -W / 2 + 0.3 + sp * (i + 0.5);
    vano(p, cx, 0, wa, ha, 0.0);
    if (i % 2 === 0 || nt === 1) {
      p.caja({ tam: [wa + 0.1, 0.9, 0.5], en: [cx, 0, 0.3], textura: tex.tablones({ color: '#b87a3c', tablas: 4, metros: 1 }) });
      const g = r.elige(['#e23b3b', '#f6c32c', '#ff8a2a', '#8fd13a']);
      for (let j = 0; j < 5; j++) p.esfera({ radio: 0.1, en: [cx - wa / 2 + 0.2 + j * ((wa - 0.4) / 4), 1.0, 0.3 + (j % 2) * 0.08], lados: 8, color: j % 2 ? g : tono(g, 0.8) });
      toldo(p, cx, 2.75, 0.04, wa + 0.5, o.toldo1, o.toldo2, 0.9);
    } else {
      p.caja({ tam: [wa - 0.25, ha - 0.5, 0.06], en: [cx, 0, 0.05], textura: tex.tablones({ color: '#8a4f26', tablas: 3, metros: 1 }) });
      p.esfera({ radio: 0.06, en: [cx + wa * 0.22, 1.05, 0.12], lados: 8, color: BRONCE });
    }
  }
  // pisos altos: ventanas de arco con postigos; en uno de ellos, balcón de madera con flores
  const nv = Math.max(2, Math.round(W / 2.2)), sv = W / nv;
  for (let k = 1; k < N; k++) {
    const y0 = k * h1, yb = y0 + 0.75, wv = 0.9, hv = 1.55, ib = o.balcon ? r.entero(0, nv - 1) : -1;
    for (let i = 0; i < nv; i++) {
      const cx = -W / 2 + sv * (i + 0.5);
      vano(p, cx, yb, wv, hv, zU, { fondo: '#2a2750', grueso: 0.14, relieve: 0.09 });
      for (const s of [-1, 1]) p.caja({ tam: [0.42, hv - 0.2, 0.05], en: [cx + s * (wv / 2 + 0.34), yb, zU + 0.03], color: o.postigos });
      p.caja({ tam: [wv + 0.5, 0.1, 0.22], en: [cx, yb - 0.1, zU + 0.1], color: TRAV }); // alféizar
      if (i === ib) {
        p.caja({ tam: [wv + 1.1, 0.13, 0.62], en: [cx, yb - 0.24, zU + 0.31], textura: tex.tablones({ color: '#a9672e', tablas: 5, metros: 1 }) });
        p.caja({ tam: [wv + 1.1, 0.07, 0.05], en: [cx, yb + 0.55, zU + 0.6], color: '#7a431f' });
        for (let j = 0; j < 8; j++) p.caja({ tam: [0.05, 0.78, 0.05], en: [cx - (wv + 1.1) / 2 + 0.06 + j * ((wv + 0.98) / 7), yb - 0.11, zU + 0.6], color: '#7a431f' });
        p.caja({ tam: [wv + 0.5, 0.18, 0.22], en: [cx, yb + 0.55, zU + 0.5], color: '#4c9f3e' });
        for (let j = 0; j < 6; j++) p.esfera({ radio: 0.085, en: [cx - 0.5 + j * 0.2, yb + 0.76, zU + 0.5], lados: 6, color: r.elige(['#ff4d6d', '#ffd23f', '#ffffff', '#ff8a2a']) });
      }
    }
    if (o.ropa && k === 1) { // colada tendida entre dos ventanas
      const xa = -W / 2 + sv * 0.5 + 0.7, xb = -W / 2 + sv * 1.5 - 0.7, yc = yb + 0.9;
      p.caja({ tam: [xb - xa, 0.02, 0.02], centro: true, en: [(xa + xb) / 2, yc, zU + 0.12], color: '#5b3a29' });
      [['#ffffff', 0.4], ['#e23b3b', 0.34], ['#f6c32c', 0.38]].forEach(([c, a], j) => p.caja({ tam: [a, 0.5, 0.012], en: [xa + 0.12 + j * ((xb - xa - 0.3) / 2.2), yc - 0.5, zU + 0.12], color: c, sombra: false }));
    }
  }
  tejadoRomano(p, o, W + vuelo, D + vuelo, -D / 2 + vuelo / 2, H, 1.3, o.tejado, yeso);
  return p.fin();
});

// ---------------------------------------------------------------------------------------------------------------------
registrar('calle_domus', {
  mundo: 'antiguo',
  desc: 'Fachada de la casa de un senador romano (8 × 7,4 m): muro rojo pompeyano con paneles, pórtico de dos columnas de mármol con frontón y medallón de oro, rótulo DOMVS, escalinata, puerta de dos hojas con clavos de bronce (partes.hoja_izq / hoja_der, `abierta` en grados hacia fuera), cortina púrpura recogida y luz cálida del atrio. La puerta queda en x = 0. Fachada en z = 0 mirando a +Z; el pórtico sale 1,2 m y la escalinata hasta 2,2 m.',
  op: { ancho: 8, fondo: 6, pared: '#c93a2c', alto2: '#f2c46a', tejado: '#d6552c', cortina: '#7b2d8e', abierta: 62, rotulo: 'DOMVS', semilla: 2 },
}, (o) => {
  const p = new Pieza('calle_domus', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, h1 = 4.8, h2 = 2.6, H = h1 + h2;
  const rojo = tex.enlucido({ color: o.pared, semilla: o.semilla }), ocre = tex.enlucido({ color: o.alto2, semilla: o.semilla + 1 });
  p.caja({ tam: [W, h1, D], en: [0, 0, -D / 2], textura: rojo });
  p.caja({ tam: [W, h2, D], en: [0, h1, -D / 2], textura: ocre });
  p.caja({ tam: [W + 0.5, 0.3, 0.7], en: [0, h1 - 0.15, 0.2], color: TRAV }); // cornisa entre pisos
  p.caja({ tam: [W, 0.7, 0.1], en: [0, 0, 0.0], color: '#4a1f1a' }); // zócalo oscuro (dado pompeyano)
  // pilastras de piedra en las esquinas y entre paneles
  for (const x of [-W / 2 + 0.2, W / 2 - 0.2, -3.0, 3.0]) p.caja({ tam: [0.4, h1 - 0.3, 0.2], en: [x, 0, 0.1], color: TRAV });
  // paneles pintados a cada lado del pórtico, con ventana alta de arco y reja dorada
  for (const s of [-1, 1]) {
    const cx = s * 3.45;
    p.caja({ tam: [1.05, 2.9, 0.05], en: [cx, 0.9, 0.03], color: '#a52a22' });
    p.caja({ tam: [0.85, 0.06, 0.06], en: [cx, 3.55, 0.05], color: '#f2c230' }); p.caja({ tam: [0.85, 0.06, 0.06], en: [cx, 1.0, 0.05], color: '#f2c230' });
    vano(p, cx, 1.35, 0.8, 1.9, 0.03, { fondo: '#241a3c', marco: TRAV });
    for (let j = 0; j < 5; j++) p.caja({ tam: [0.04, 1.3, 0.04], en: [cx - 0.3 + j * 0.15, 1.5, 0.07], color: BRONCE });
    // ventanas del piso alto
    vano(p, s * 3.25, h1 + 0.65, 0.95, 1.5, 0.03, { fondo: '#2a2750', marco: TRAV, grueso: 0.14 });
    p.caja({ tam: [1.4, 0.1, 0.24], en: [s * 3.25, h1 + 0.58, 0.14], color: TRAV });
    p.caja({ tam: [0.45, 1.3, 0.05], en: [s * 3.25 + s * 0.78, h1 + 0.75, 0.05], color: '#f2c230' });
  }
  // medallón de oro (sol) sobre el frontón
  p.cilindro({ radio: 0.5, alto: 0.08, centro: true, en: [0, h1 + 2.0, 0.05], gira: [90, 0, 0], lados: 20, color: '#f2c230', emite: '#f2a900', fuerza: 0.6 });
  p.cilindro({ radio: 0.34, alto: 0.1, centro: true, en: [0, h1 + 2.0, 0.09], gira: [90, 0, 0], lados: 20, color: '#c93a2c' });
  // PUERTA: vano de arco con marco de mármol, atrio con luz cálida, cortina y dos hojas (sobre la plataforma, y = 0,3)
  const wp = 2.5, hp = 3.6, b = 0.3;
  vano(p, 0, b, wp, hp, 0.0, { marco: MARMOL, fondo: '#2a1626', grueso: 0.28, relieve: 0.16 });
  p.extrusion({ forma: formaArco(wp * 0.7, hp * 0.8), fondo: 0.02, en: [0, b, 0.035], color: '#ffd38a', emite: '#ffb347', fuerza: 1.1 });
  p.pon(hacer('cortina', { ancho: wp - 0.2, alto: hp - 0.3, abierta: true, color: o.cortina, barra: BRONCE }), { en: [0, b, 0.14] });
  for (const [nom, s] of [['hoja_izq', -1], ['hoja_der', 1]]) {
    const h = p.parte(nom, { en: [s * (wp / 2 - 0.02), b, 0.12], gira: [0, -s * o.abierta, 0] });
    const lw = wp / 2 - 0.08, tab = tex.tablones({ color: '#6a3a1c', tablas: 3, metros: 1.2 });
    h.caja({ tam: [lw, hp - 0.55, 0.08], en: [-s * lw / 2, 0, 0], textura: tab });
    h.caja({ tam: [lw, 0.1, 0.1], en: [-s * lw / 2, 1.4, 0.01], color: BRONCE }); h.caja({ tam: [lw, 0.1, 0.1], en: [-s * lw / 2, 2.4, 0.01], color: BRONCE });
    for (let a = 0; a < 3; a++) for (let c = 0; c < 4; c++) h.esfera({ radio: 0.045, en: [-s * (0.2 + a * ((lw - 0.4) / 2)), 0.4 + c * 0.8, 0.06], lados: 6, color: BRONCE });
    h.esfera({ radio: 0.09, en: [-s * (lw - 0.15), 1.3, 0.09], lados: 8, color: BRONCE });
  }
  // pórtico: dos columnas, arquitrabe con rótulo, frontón y escalinata (suelo del pórtico a 0,3 m)
  p.caja({ tam: [4.4, 0.3, 1.3], en: [0, 0, 0.65], color: TRAV });
  p.caja({ tam: [4.8, 0.2, 1.8], en: [0, 0, 0.9], color: tono(TRAV, 0.97) });
  p.caja({ tam: [5.2, 0.1, 2.3], en: [0, 0, 1.15], color: tono(TRAV, 0.94) });
  p.caja({ tam: [3.0, 0.2, 2.1], en: [0, 0, 1.05], color: TRAV });
  const zc = 0.85, yc = 4.7;
  for (const s of [-1, 1]) p.pon(hacer('columna', { alto: yc - b, radio: 0.27, color: MARMOL }), { en: [s * 2.05, b, zc] });
  p.caja({ tam: [5.2, 0.5, 1.3], en: [0, yc, 0.65], color: MARMOL });
  p.caja({ tam: [5.3, 0.12, 1.5], en: [0, yc + 0.5, 0.65], color: TRAV });
  p.extrusion({ forma: [[-2.6, 0], [2.6, 0], [0, 0.95]], fondo: 1.5, en: [0, yc + 0.62, 0.65], color: MARMOL });
  p.extrusion({ forma: [[-2.2, 0.1], [2.2, 0.1], [0, 0.8]], fondo: 0.05, en: [0, yc + 0.62, 1.4], color: '#c93a2c' });
  p.cilindro({ radio: 0.3, alto: 0.06, centro: true, en: [0, yc + 1.15, 1.45], gira: [90, 0, 0], lados: 16, color: '#f2c230', emite: '#f2a900', fuerza: 0.5 });
  p.cartel({ tam: [1.9, 0.34], texto: o.rotulo, fondo: '#2a1a2e', colorTexto: '#f2c230', en: [0, yc + 0.25, 1.311] });
  tejadoRomano(p, o, W, D, -D / 2, H, 1.5, o.tejado, ocre);
  return p.fin();
});
