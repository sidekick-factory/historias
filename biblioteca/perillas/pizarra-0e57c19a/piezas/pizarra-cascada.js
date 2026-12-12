// La cascada: una tubería de tiza (dos carriles blancos con juntas sobre fondo oscuro) que baja desde la boca del embudo del bote,
// gira a la izquierda en un colector y reparte a TRES cajitas de premios chicos («3», «4», «5» aciertos). Mira a +Z.
// Origen: la boca de abajo del embudo (por donde arranca la tubería), z = 0 = la cara de la pizarra (pónlo en z = cara + 0,01).
// En coordenadas locales: el tronco baja de (0,0) a (0,-1,26); el colector corre a la izquierda en y = -1,26 hasta x = -5;
// las bajantes caen en x = -1, -3, -5 hasta las cajas (borde de arriba de las cajas en y = -1,76).
// partes (los chorros de monedas están OCULTOS en reposo; el montador los muestra y los estira):
//   chorro   (tronco; pivote ARRIBA: scale.y 0 → 1 lo hace bajar), chorroH (colector; pivote a la derecha: scale.x 0 → 1 lo
//   hace avanzar a la izquierda), chorro0, chorro1, chorro2 (bajantes; pivote arriba: scale.y 0 → 1).
//   caja0, caja1, caja2 (las cajitas, de derecha a izquierda, pivote en el centro de su base: sirven para hacerlas botar con
//   scale), monedas0..2 (el montoncito de monedas de cada caja; sácalas o escálalas al llegar el dinero).
// Con `anima`, las monedas de los chorros corren solas por dentro (función pura del tiempo).
import { Pieza, registrar, tex, hacer, texturaPropia, THREE } from '../motor/src/motor.js';
import { TIZA, F, trazo, tizaTex } from './pizarra-tiza.js';

const CARRIL = '#f2f8ff', FONDO = '#123a33';
const DROPS = [-1, -3, -5], Y_COL = -1.26, Y_CAJA = -1.76;

function texChorro() {
  const t = texturaPropia('pz-chorro', null, [128, 256], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,210,63,0.35)'; g.fillRect(w * 0.1, 0, w * 0.8, h);
    const pos = [[0.5, 0.06], [0.28, 0.2], [0.7, 0.3], [0.45, 0.45], [0.2, 0.58], [0.66, 0.66], [0.4, 0.8], [0.75, 0.92], [0.3, 0.97]];
    for (const [x, y] of pos) {
      const cx = x * w, cy = y * h;
      g.fillStyle = '#b8791a'; g.beginPath(); g.ellipse(cx, cy, 34, 34, 0, 0, 7); g.fill();
      g.fillStyle = '#ffd23f'; g.beginPath(); g.ellipse(cx, cy, 28, 28, 0, 0, 7); g.fill();
      g.strokeStyle = '#b8791a'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.stroke();
      g.fillStyle = '#fff3b0'; g.beginPath(); g.ellipse(cx - 9, cy - 10, 9, 5, -0.7, 0, 7); g.fill();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
/** Copia de la textura del chorro con `rep` repeticiones a lo largo (una moneda ≈ 0,15 m: un tramo de 0,48 m = 1 repetición). */
function clon(base, largo) { const t = base.clone(); t.repeat.set(1, Math.max(0.3, largo / 0.48)); t.needsUpdate = true; return t; }
function texEtiqueta(n) {
  return texturaPropia(`pz-eti:${n}`, null, [256, 128], (g, w, h) => {
    g.fillStyle = '#fff6dc'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 22); g.fill();
    g.strokeStyle = '#7a4a22'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#26264f'; g.font = `900 92px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), w * 0.32, h * 0.54);
    g.strokeStyle = '#1f9a4a'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(w * 0.52, h * 0.55); g.lineTo(w * 0.62, h * 0.7); g.lineTo(w * 0.84, h * 0.3); g.stroke();
  });
}

registrar('pizarra_cascada', {
  mundo: 'dinero',
  desc: 'Tubería de tiza del embudo del bote a tres cajitas de premios chicos; partes.chorro/chorroH/chorro0..2 (monedas que caen, ocultas), caja0..2, monedas0..2. Origen: boca del embudo.',
  op: { anchoTubo: 0.34, chorros: false },
}, (o) => {
  const p = new Pieza('pizarra_cascada');
  const A = o.anchoTubo, h = A / 2;
  const xI = -5.0 - h, xD = h;                       // extremos del colector
  const fondo = (cx, cy, w, hh) => p.plano({ tam: [w, hh], en: [cx, cy, 0.006], color: FONDO, tinta: false, sombra: false });
  const carril = (x, y0, y1) => p.caja({ tam: [0.04, Math.abs(y1 - y0), 0.05], en: [x, Math.min(y0, y1), 0.0], color: CARRIL });
  const carrilH = (y, x0, x1) => p.caja({ tam: [Math.abs(x1 - x0), 0.04, 0.05], en: [(x0 + x1) / 2, y - 0.02, 0.0], color: CARRIL });
  const junta = (x, y, vertical) => p.caja({ tam: vertical ? [A + 0.14, 0.09, 0.075] : [0.09, A + 0.14, 0.075], en: [x, y - (vertical ? 0.045 : (A + 0.14) / 2), 0.0], color: '#cfe0f0' });

  // tronco
  fondo(0, (Y_COL - h) / 2, A, -(Y_COL - h)); carril(-h, 0, Y_COL + h); carril(h, 0, Y_COL - h);
  for (const y of [-0.3, -0.75]) junta(0, y, true);
  // colector
  fondo((xD + xI) / 2, Y_COL, xD - xI, A);
  carrilH(Y_COL + h, -h, xI);
  // carril de abajo con huecos en las bajantes
  const cortes = [h, ...DROPS.flatMap((x) => [x + h, x - h]), xI];
  for (let i = 0; i < cortes.length; i += 2) carrilH(Y_COL - h, cortes[i], cortes[i + 1]);
  for (const x of [-2, -4]) junta(x, Y_COL, false);
  // bajantes
  DROPS.forEach((x) => { fondo(x, (Y_COL - h + Y_CAJA) / 2, A, (Y_COL - h) - Y_CAJA); carril(x - h, Y_COL - h, Y_CAJA + 0.04); carril(x + h, Y_COL - h, Y_CAJA + 0.04); junta(x, Y_CAJA + 0.12, true); });
  // tapón del extremo izquierdo
  p.caja({ tam: [0.05, A + 0.08, 0.06], en: [xI - 0.01, Y_COL - h - 0.04, 0.0], color: CARRIL });

  // chorros (ocultos)
  const base = texChorro();
  const LT = 1.5, LH = 5.12, LD = Y_COL - Y_CAJA + 0.18;
  const tT = clon(base, LT), tH = clon(base, LH), tD = clon(base, LD);
  const ch = p.parte('chorro', { en: [0, -0.02, 0.025] });
  ch.plano({ tam: [0.24, -(Y_COL - h) + 0.04], en: [0, (Y_COL - h) / 2 - 0.02, 0], textura: tT, emite: true, fuerza: 1.25, alfa: 0.3, tinta: false, sombra: false });
  const chH = p.parte('chorroH', { en: [-0.05, Y_COL, 0.027] });
  chH.plano({ tam: [0.24, -(xI) - 0.05], en: [(xI - 0.05) / 2 + 0.0, 0, 0], gira: [0, 0, 90], textura: tH, emite: true, fuerza: 1.25, alfa: 0.3, tinta: false, sombra: false });
  DROPS.forEach((x, i) => {
    const c = p.parte('chorro' + i, { en: [x, Y_COL + 0.05, 0.029] });
    c.plano({ tam: [0.24, Y_COL - Y_CAJA + 0.1 + 0.08], en: [0, -(Y_COL - Y_CAJA) / 2 - 0.02, 0], textura: tD, emite: true, fuerza: 1.25, alfa: 0.3, tinta: false, sombra: false });
  });

  // cajas
  const COL = ['#e08a2e', '#3b82d6', '#e0568a'];
  DROPS.forEach((x, i) => {
    const c = p.parte('caja' + i, { en: [x, Y_CAJA - 0.43, 0.14] });
    const m = tex.madera({ color: COL[i] });
    c.caja({ tam: [0.82, 0.43, 0.26], en: [0, 0, 0], textura: m });
    c.caja({ tam: [0.74, 0.04, 0.18], en: [0, 0.4, 0], color: '#2a1d16' });
    c.caja({ tam: [0.86, 0.05, 0.3], en: [0, 0.38, 0], textura: m });
    c.plano({ tam: [0.5, 0.25], en: [0, 0.2, 0.133], textura: texEtiqueta(3 + i), emite: true, fuerza: 0.95, tinta: false, alfa: 0.3, sombra: false });
    const mo = p.parte('monedas' + i, { en: [x, Y_CAJA - 0.43 + 0.43, 0.14] });
    mo.pon(hacer('monedas', { tipo: 'monton', n: 9, radio: 0.05, semilla: 3 + i }), { en: [0, 0.0, 0] });
  });

  p.anima((t, g) => {
    tT.offset.y = (t * 1.6) % 1; tD.offset.y = (t * 1.6) % 1; tH.offset.y = -(t * 1.6) % 1;
  });
  const g = p.fin();
  for (const k of ['chorro', 'chorroH', 'chorro0', 'chorro1', 'chorro2']) g.userData.partes[k].visible = !!o.chorros;
  return g;
});
