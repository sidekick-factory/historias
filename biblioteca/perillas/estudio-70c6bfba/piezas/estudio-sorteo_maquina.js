// Pieza del plató «estudio»: la máquina del sorteo de la lotería (consola azul con TRES bombos de cristal, 30 pelotas).
//
// Mira a +Z; origen en el centro de la base (y = 0 suelo). 3,9 m de ancho x 1,3 de fondo x ~3,0 de alto.
// PARTES (todas con el pivote en su centro y la posición en coordenadas de la máquina):
//   b<d>_<n>   d = bombo 0 (izq), 1 (centro), 2 (der); n = número 0..9. Pelotas de radio 0,13.
//              Por defecto las mueve `anima` (remolino dentro del bombo; con `pintadas` las pesadas ruedan abajo).
//              El montador las pisa con `alFotograma`: pieza.userData.partes.b1_4.position.set(x, y, z).
//   jaula0..2  costillas de metal de cada bombo: giran solas despacio.
//   tapa0..2   trampilla redonda dorada del frente de cada bombo (bisagra a la izquierda: rotation.y negativa la abre).
// userData.sitios = { bombo: [[x,y,z]×3] centro de cada bombo, boca: [[x,y,z]×3] boca de cada tubo (centro de la pelota que asoma),
//                     base: [[x,y,z]×3] punto más bajo por dentro (pelota en el fondo), tubo: [[x,y,z]×3] entrada del tubo en el bombo,
//                     radioBombo, radioInterior (hasta donde llegan los centros de las pelotas), radioBola, frente: z de la cara delantera }
// OPCIONES: pintadas (todas azules con goteos salvo la 4 y la 6), quieto (sin remolino: todas en reposo en el fondo),
//           vacia (oculta todas las pelotas salvo las de `asoman`), asoman: [n0, n1, n2] (número que asoma por la boca de cada
//           tubo, null = ninguna), luz (charco de luz de la consola), color (consola).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './pelota.js';

export const MAQ = {
  R: 0.52, RB: 0.13, X: [-1.2, 0, 1.2], YC: 1.62, BOCA_Y: 2.98, FRENTE: 0.65,
};
const RI = MAQ.R - MAQ.RB - 0.015;

// posición de la pelota n del bombo d (relativa al centro del bombo), en un instante t
function remolino(n, t, d) {
  const ph = n * 0.63 + d * 1.9;
  const w = 0.9 + 0.22 * ((n * 7 + d * 3) % 6);
  const r = 0.13 + 0.026 * ((n * 3 + d) % 10);
  const a = t * w + ph;
  const x = r * 1.25 * Math.cos(a), z = r * 1.25 * Math.sin(a * 0.9 + 0.4);
  const y = r * 1.1 * Math.sin(a * 0.7 + ph * 1.3) - 0.04;
  const len = Math.hypot(x, y, z), k = len > RI ? RI / len : 1;
  return [x * k, y * k, z * k];
}
// montón en el fondo del bombo para la pelota pesada h (0..7) en el instante t
function monton(h, t, d) {
  if (h < 6) {
    const a = (h / 6) * Math.PI * 2 + d + t * 0.4, rho = 0.29;
    return [rho * Math.cos(a), -Math.sqrt(RI * RI - rho * rho) + 0.005 * Math.sin(t * 5 + h), rho * Math.sin(a)];
  }
  if (h === 6) return [0.03 * Math.cos(t), -RI, 0.03 * Math.sin(t)];
  return [0.02, -RI + 0.26, 0];
}
// sitio de reposo (t = 0) para cualquier pelota: las ligeras en remolino inicial, las pintadas en montón
function reposo(n, d, pintadas, heavyIdx) {
  return pintadas && n !== 4 && n !== 6 ? monton(heavyIdx[n], 0, d) : remolino(n, 0, d);
}

registrar('estudio_sorteo_maquina', {
  mundo: 'comun',
  desc: 'Máquina de sorteo de TV: consola azul con 3 bombos de cristal, 10 pelotas (partes b<d>_<n>) cada uno y un tubo por bombo. Opciones: pintadas, quieto, vacia, asoman.',
  op: { pintadas: false, quieto: false, vacia: false, asoman: [null, null, null], luz: true, color: '#2f7bff' },
}, (o) => {
  const { R, RB, X, YC, BOCA_Y } = MAQ;
  const p = new Pieza('estudio_sorteo_maquina');
  const DORADO = '#f6c32c', CROMO = '#dfe4ee', MARINO = '#14226e';
  // --- la consola ---
  p.caja({ tam: [4.0, 0.12, 1.4], en: [0, 0, 0], color: MARINO });
  p.caja({ tam: [3.9, 0.83, 1.3], en: [0, 0.12, 0], color: o.color });
  p.caja({ tam: [4.1, 0.09, 1.46], en: [0, 0.95, 0], color: DORADO });
  // frente: panel rojo con tres diales y bombillas
  p.caja({ tam: [3.5, 0.5, 0.04], en: [0, 0.27, 0.64], color: '#d9232d' });
  p.caja({ tam: [3.58, 0.05, 0.05], en: [0, 0.74, 0.64], color: '#fff6dc' });
  p.caja({ tam: [3.58, 0.05, 0.05], en: [0, 0.22, 0.64], color: '#fff6dc' });
  for (let i = 0; i < 3; i++) {
    const x = X[i];
    p.cilindro({ radio: 0.2, alto: 0.05, lados: 20, en: [x, 0.5, 0.66], gira: [90, 0, 0], color: '#fff6dc' });
    p.cilindro({ radio: 0.14, alto: 0.03, lados: 20, en: [x, 0.5, 0.685], gira: [90, 0, 0], color: '#14226e', funde: true });
    p.caja({ tam: [0.04, 0.12, 0.02], en: [x, 0.5, 0.70], gira: [0, 0, 25 + i * 40], color: '#ffd23f', funde: true, centro: true });
    p.cilindro({ radio: 0.07, alto: 0.07, lados: 12, en: [x - 0.38, 0.33, 0.68], gira: [90, 0, 0], color: ['#35e06a', '#ffd23f', '#3ad0ff'][i], emite: ['#35e06a', '#ffd23f', '#3ad0ff'][i], fuerza: 1.6 });
    p.cilindro({ radio: 0.07, alto: 0.07, lados: 12, en: [x + 0.38, 0.33, 0.68], gira: [90, 0, 0], color: '#ff4d4d', emite: '#ff4d4d', fuerza: 1.5 });
  }
  // fila de bombillas en el borde de la consola
  for (let i = 0; i < 17; i++) p.esfera({ radio: 0.045, lados: 8, en: [-1.84 + i * 0.23, 0.9, 0.7], color: ['#fff3a0', '#ff6b6b', '#6be0ff'][i % 3], emite: ['#fff3a0', '#ff6b6b', '#6be0ff'][i % 3], fuerza: 1.8, tinta: false, sombra: false });
  // --- los tres bombos ---
  const sitios = { bombo: [], boca: [], base: [], tubo: [], radioBombo: R, radioInterior: RI, radioBola: RB, frente: 0.7 };
  for (let d = 0; d < 3; d++) {
    const x = X[d];
    p.cilindro({ radio: 0.44, radio2: 0.34, alto: 0.12, lados: 20, en: [x, 1.04, 0], color: CROMO });
    p.cilindro({ radio: 0.38, radio2: 0.36, alto: 0.1, lados: 20, en: [x, 1.15, 0], color: DORADO });
    p.esfera({ radio: R, en: [x, YC, 0], lados: 28, cristal: 0.2, color: '#d6efff' });
    // embudo y tubo
    p.cilindro({ radio: 0.3, radio2: 0.2, alto: 0.15, lados: 18, en: [x, YC + R - 0.09, 0], color: DORADO });
    p.cilindro({ radio: 0.17, alto: BOCA_Y - (YC + R + 0.05), lados: 16, abierto: true, en: [x, YC + R + 0.05, 0], cristal: 0.2, color: '#d6efff' });
    p.cilindro({ radio: 0.215, radio2: 0.2, alto: 0.07, lados: 16, en: [x, BOCA_Y - 0.07, 0], color: '#d9232d' });
    p.cilindro({ radio: 0.2, alto: 0.03, lados: 16, en: [x, BOCA_Y + 0.0, 0], color: DORADO, funde: true });
    // aro de la trampilla (frente del bombo)
    p.cilindro({ radio: 0.115, alto: 0.05, lados: 18, en: [x, YC - 0.3, 0.42], gira: [90, 0, 0], color: DORADO });
    // jaula de costillas que gira
    const ja = p.parte('jaula' + d, { en: [x, YC, 0] });
    for (const ang of [0, 90]) {
      const pts = []; for (let k = 0; k <= 16; k++) { const a = (k / 16) * Math.PI * 2; pts.push([(R + 0.012) * Math.cos(a) * Math.cos((ang * Math.PI) / 180), (R + 0.012) * Math.sin(a), (R + 0.012) * Math.cos(a) * Math.sin((ang * Math.PI) / 180)]); }
      ja.tubo({ puntos: pts, radio: 0.014, lados: 5, curva: true, color: CROMO, funde: false, tapas: false });
    }
    ja.esfera({ radio: 0.05, en: [0, R + 0.02, 0], lados: 8, color: DORADO });
    // trampilla
    const tp = p.parte('tapa' + d, { en: [x - 0.095, YC - 0.3, 0.462] });
    tp.cilindro({ radio: 0.095, alto: 0.025, lados: 18, en: [0.095, 0, 0], gira: [90, 0, 0], color: '#ff8a1f' });
    tp.esfera({ radio: 0.022, lados: 8, en: [0.15, 0, 0.03], color: CROMO });
    sitios.bombo.push([x, YC, 0]);
    sitios.boca.push([x, BOCA_Y, 0]);
    sitios.base.push([x, YC - RI, 0]);
    sitios.tubo.push([x, YC + R - 0.1, 0]);
  }
  // --- las pelotas ---
  const heavyIdx = {}; { let h = 0; for (let n = 0; n < 10; n++) if (n !== 4 && n !== 6) heavyIdx[n] = h++; }
  const partes = [];
  for (let d = 0; d < 3; d++) for (let n = 0; n < 10; n++) {
    const asoma = o.asoman && o.asoman[d] === n;
    const pesada = o.pintadas && n !== 4 && n !== 6;
    const b = p.parte(`b${d}_${n}`, { en: [0, 0, 0] });
    b.pon(hacer('pelota', { n, radio: RB, pintada: pesada }));
    partes.push({ d, n, asoma, pesada });
  }
  if (o.luz) {
    p.luz({ en: [0, 2.2, 1.6], color: '#fff0c8', fuerza: 1.5, alcance: 6 });
    p.luz({ en: [0, 0.6, 1.5], color: '#ff9a6a', fuerza: 0.7, alcance: 3.5 });
  }
  p.anima((t, g) => {
    const P = g.userData.partes;
    for (let d = 0; d < 3; d++) {
      P['jaula' + d].rotation.y = t * 0.45 * (d === 1 ? -1 : 1);
    }
    for (const { d, n, asoma, pesada } of partes) {
      const pie = P[`b${d}_${n}`];
      let q;
      if (asoma) q = [X[d], BOCA_Y + 0.02, 0];
      else {
        const rel = o.quieto ? reposo(n, d, o.pintadas, heavyIdx) : pesada ? monton(heavyIdx[n], t, d) : remolino(n, t, d);
        q = [X[d] + rel[0], YC + rel[1], rel[2]];
      }
      pie.position.set(q[0], q[1], q[2]);
    }
  });
  const g = p.fin();
  // posición inicial (reposo): la de t = 0; las ocultas, ocultas
  for (const { d, n, asoma, pesada } of partes) {
    const pie = g.userData.partes[`b${d}_${n}`];
    const rel = pesada ? monton(heavyIdx[n], 0, d) : remolino(n, 0, d);
    if (asoma) pie.position.set(X[d], BOCA_Y + 0.02, 0); else pie.position.set(X[d] + rel[0], YC + rel[1], rel[2]);
    if (o.vacia && !asoma) pie.visible = false;
  }
  g.userData.sitios = sitios;
  return g;
});
export default 'estudio_sorteo_maquina';
