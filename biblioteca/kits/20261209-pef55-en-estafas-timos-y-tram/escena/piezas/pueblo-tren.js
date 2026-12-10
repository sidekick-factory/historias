// Tren de vapor del pueblo (años veinte): locomotora negra y roja con chimenea de embudo y un vagón de pasajeros rojo
// con ventanillas de verdad (huecos: se ve a quien vaya dentro). A lo largo de X; la locomotora va delante, hacia +X.
//   ['pueblo-tren', { en: [0, 0, -5], id: 'tren' }]   (en = centro de la vía, a ras de suelo; va con 'pueblo-via')
// Coordenadas de la pieza:
//   - suelo del vagón (donde pisa quien va dentro): y = 1.3; el vagón va de x = -10.2 a x = -0.5; su cara de delante en z = 1.29.
//   - ventanillas (centro en x): -8.75, -7.05, -5.35, -3.65; de y = 2.2 a 3.35. Puerta abierta en x = -1.75 con dos peldaños.
//   - quien se asoma: pies en [x_ventanilla, 1.3, 0.75] (detrás de la pared, de cara a la cámara).
//   - boca de la chimenea en [7.35, 4.25, 0].
// Partes: rueda0..rueda7 (las de la cara +Z; rotation.z = -avance / radio: rueda0-2 radio 0.7, rueda3-7 radio 0.42),
// humo (el penacho de vapor sobre la chimenea; se mece solo con `anima`; ocúltalo o escálalo a mano si hace falta).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const NEGRO = '#2a2733', HIERRO = '#4a4a5c', ORO = '#f2c230';

function rueda(pt, r, color) {
  pt.cilindro({ radio: r, alto: 0.12, lados: 22, centro: true, gira: [90, 0, 0], color: NEGRO });
  pt.cilindro({ radio: r * 0.8, alto: 0.14, lados: 22, centro: true, gira: [90, 0, 0], color, funde: true });
  for (const a of [0, 60, 120]) pt.caja({ tam: [r * 1.55, 0.07, 0.05], centro: true, en: [0, 0, 0.08], gira: [0, 0, a], color: '#8a1f1c', tinta: false });
  pt.cilindro({ radio: r * 0.2, alto: 0.2, lados: 12, centro: true, gira: [90, 0, 0], color: ORO });
}

registrar('pueblo-tren', {
  mundo: 'comun',
  desc: 'Tren de vapor: locomotora negra y roja (x de 0 a 9,3) y vagón de pasajeros rojo con ventanillas huecas (x de -10,2 a -0,5). A lo largo de X, morro a +X. Suelo del vagón a 1,3 m. partes.rueda0..7, partes.humo.',
  op: { vagon: '#d4352b', rojo: '#e0402e', loco: NEGRO, oro: ORO, techo: '#5a2a2a', luz: true, humo: true },
}, (o) => {
  const p = new Pieza('pueblo-tren');
  const R = o.rojo, Y0 = 0.2; // Y0: cabeza del carril

  // ================= LOCOMOTORA (x 0 .. 9.3) =================
  p.caja({ tam: [8.2, 0.3, 2.2], en: [4.3, 1.05, 0], color: R });                                     // bastidor
  p.caja({ tam: [8.4, 0.08, 2.3], en: [4.3, 1.33, 0], color: o.oro, funde: true });                   // filo dorado
  // caldera
  p.cilindro({ radio: 0.85, alto: 4.8, lados: 24, centro: true, en: [5.2, 2.2, 0], gira: [0, 0, 90], color: o.loco });
  for (const x of [3.3, 4.6, 5.9, 7.2]) p.cilindro({ radio: 0.875, alto: 0.1, lados: 24, centro: true, en: [x, 2.2, 0], gira: [0, 0, 90], color: o.oro, funde: true });
  p.cilindro({ radio: 0.9, alto: 0.5, lados: 24, centro: true, en: [7.85, 2.2, 0], gira: [0, 0, 90], color: '#3a3646' });   // caja de humos
  p.cilindro({ radio: 0.7, alto: 0.08, lados: 24, centro: true, en: [8.12, 2.2, 0], gira: [0, 0, 90], color: R });           // puerta delantera
  p.cilindro({ radio: 0.18, alto: 0.1, lados: 12, centro: true, en: [8.18, 2.2, 0], gira: [0, 0, 90], color: o.oro });
  // chimenea de embudo
  p.cilindro({ radio: 0.26, alto: 0.75, lados: 16, en: [7.35, 2.9, 0], color: o.loco });
  p.cilindro({ radio: 0.26, radio2: 0.55, alto: 0.6, lados: 16, en: [7.35, 3.62, 0], color: o.loco, funde: true });
  p.cilindro({ radio: 0.56, alto: 0.1, lados: 16, en: [7.35, 4.18, 0], color: R });
  p.cilindro({ radio: 0.29, alto: 0.12, lados: 16, en: [7.35, 3.0, 0], color: R });
  // cúpulas, campana y faro
  p.cilindro({ radio: 0.36, alto: 0.4, lados: 16, en: [5.6, 2.85, 0], color: o.oro });
  p.esfera({ radio: 0.36, media: true, en: [5.6, 3.25, 0], lados: 16, color: o.oro, funde: true });
  p.cilindro({ radio: 0.3, alto: 0.35, lados: 14, en: [4.1, 2.9, 0], color: o.loco });
  p.esfera({ radio: 0.3, media: true, en: [4.1, 3.25, 0], lados: 14, color: o.loco, funde: true });
  p.cilindro({ radio: 0.08, alto: 0.35, lados: 8, en: [6.5, 2.95, 0], color: o.oro });
  p.cilindro({ radio: 0.2, radio2: 0.1, alto: 0.3, lados: 12, en: [6.5, 3.15, 0], color: o.oro, funde: true });
  p.caja({ tam: [0.5, 0.5, 0.5], en: [8.0, 3.05, 0], color: o.loco });
  p.cilindro({ radio: 0.18, alto: 0.06, lados: 14, centro: true, en: [8.27, 3.3, 0], gira: [0, 0, 90], color: '#fff2b0', emite: '#ffe08a', fuerza: 1.6 });
  // cilindros de vapor y bielas
  for (const s of [-1, 1]) p.cilindro({ radio: 0.32, alto: 1.1, lados: 14, centro: true, en: [7.3, 1.0, s * 1.0], gira: [0, 0, 90], color: R });
  p.caja({ tam: [3.6, 0.1, 0.06], centro: true, en: [4.9, 0.95, 1.06], color: '#c9ced8' });
  // quitapiedras
  p.extrusion({ forma: [[0, 0.22], [1.05, 0.22], [0, 1.2]], fondo: 2.0, en: [8.25, 0, 0], color: R });
  for (const z of [-0.6, 0, 0.6]) p.caja({ tam: [1.1, 0.04, 0.05], centro: true, en: [8.75, 0.72, z + 0.02], gira: [0, 0, -43], color: o.loco, tinta: false });
  // cabina
  p.caja({ tam: [2.6, 2.3, 2.6], en: [1.55, 1.37, 0], textura: tex.tablones({ color: R, tablas: 6, vertical: true, metros: 1.3, semilla: 3 }) });
  p.caja({ tam: [1.1, 0.85, 0.03], en: [1.6, 2.45, 1.31], color: '#1d2440' });                       // ventana de la cabina
  p.caja({ tam: [1.25, 0.08, 0.05], en: [1.6, 2.4, 1.32], color: o.oro, funde: true });
  p.caja({ tam: [1.25, 0.08, 0.05], en: [1.6, 3.3, 1.32], color: o.oro, funde: true });
  p.cartel({ texto: 'No 7', tam: [0.9, 0.4], en: [1.6, 1.85, 1.315], fondo: o.loco, colorTexto: o.oro, borde: o.oro });
  p.caja({ tam: [3.1, 0.16, 3.0], en: [1.45, 3.67, 0], color: o.loco });                               // techo
  p.caja({ tam: [2.4, 0.12, 2.6], en: [1.45, 3.83, 0], color: o.loco, funde: true });
  // ruedas de la locomotora (las de delante, partes) y las de detrás (fijas)
  const radios = [];
  let n = 0;
  for (const x of [3.3, 4.9, 6.5]) { rueda(p.parte('rueda' + n++, { en: [x, Y0 + 0.7, 0.82] }), 0.7, R); radios.push(0.7); }
  for (const x of [3.3, 4.9, 6.5]) p.cilindro({ radio: 0.7, alto: 0.12, lados: 22, centro: true, en: [x, Y0 + 0.7, -0.82], gira: [90, 0, 0], color: NEGRO });
  rueda(p.parte('rueda' + n++, { en: [7.9, Y0 + 0.42, 0.82] }), 0.42, R); radios.push(0.42);
  p.cilindro({ radio: 0.42, alto: 0.12, lados: 18, centro: true, en: [7.9, Y0 + 0.42, -0.82], gira: [90, 0, 0], color: NEGRO });
  // enganche entre cabina y vagón
  p.caja({ tam: [1.0, 0.22, 0.4], en: [-0.25, 0.95, 0], color: NEGRO });

  // ================= VAGÓN (x -10.2 .. -0.5) =================
  const XC = -5.35, L = 9.7, F = 1.3, HW = 2.4, ZF = 1.25;
  const madera = tex.tablones({ color: o.vagon, tablas: 8, vertical: true, metros: 1.6, semilla: 5 });
  p.caja({ tam: [L, 0.3, 2.5], en: [XC, F - 0.3, 0], color: NEGRO });                                  // bastidor (suelo a y = F)
  p.caja({ tam: [L - 0.2, 0.02, 2.4], en: [XC, F, 0], color: '#6b3b2a', tinta: false });             // piso
  const ventanas = [-3.4, -1.7, 0, 1.7];
  const huecos = ventanas.map((x) => ({ x, y: 0.9, ancho: 1.1, alto: 1.15 }));
  p.muro({ tam: [L, HW, 0.08], en: [XC, F, ZF], huecos: [...huecos, { x: 3.6, y: 0, ancho: 0.95, alto: 2.05 }], textura: madera });
  p.muro({ tam: [L, HW, 0.08], en: [XC, F, -ZF], huecos, textura: madera });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, HW, 2.58], en: [XC + s * (L / 2 - 0.05), F, 0], textura: madera, funde: true });
  // marcos dorados y franjas
  for (const x of ventanas) {
    const cx = XC + x, z = ZF + 0.05;
    p.caja({ tam: [1.24, 0.08, 0.04], en: [cx, F + 0.84, z], color: o.oro });
    p.caja({ tam: [1.24, 0.08, 0.04], en: [cx, F + 2.05, z], color: o.oro, funde: true });
    for (const s of [-1, 1]) p.caja({ tam: [0.07, 1.27, 0.04], en: [cx + s * 0.585, F + 0.84, z], color: o.oro, funde: true });
  }
  p.caja({ tam: [L + 0.04, 0.1, 0.03], en: [XC, F + 0.3, ZF + 0.055], color: o.oro });
  p.cartel({ texto: 'EXPRESS', tam: [2.6, 0.42], en: [XC - 0.85, F + 0.55, ZF + 0.06], fondo: o.vagon, colorTexto: '#fff2b0', borde: o.oro });
  // puerta: marco y peldaños
  for (const s of [-1, 1]) p.caja({ tam: [0.07, 2.1, 0.05], en: [XC + 3.6 + s * 0.5, F, ZF + 0.05], color: o.oro });
  p.caja({ tam: [1.06, 0.07, 0.05], en: [XC + 3.6, F + 2.05, ZF + 0.05], color: o.oro, funde: true });
  p.caja({ tam: [0.9, 0.06, 0.32], en: [XC + 3.6, F - 0.42, ZF + 0.2], color: HIERRO });
  p.caja({ tam: [0.9, 0.06, 0.3], en: [XC + 3.6, F - 0.85, ZF + 0.28], color: HIERRO });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.9, 0.05], en: [XC + 3.6 + s * 0.45, F - 0.9, ZF + 0.38], color: HIERRO });
  // asientos (respaldos que se ven por las ventanillas, al fondo)
  for (const x of ventanas) p.caja({ tam: [0.95, 1.05, 0.25], en: [XC + x, F, -0.8], color: '#2f7a4e' });
  // techo de vagón con lucernario
  p.caja({ tam: [L + 0.4, 0.16, 2.9], en: [XC, F + HW, 0], color: o.techo });
  p.caja({ tam: [L - 1.4, 0.32, 1.3], en: [XC, F + HW + 0.16, 0], color: o.techo, funde: true });
  p.caja({ tam: [L + 0.42, 0.06, 2.92], en: [XC, F + HW - 0.02, 0], color: o.oro, funde: true });
  // bogies
  for (const bx of [-8.6, -2.1]) {
    p.caja({ tam: [2.2, 0.3, 1.9], en: [bx, 0.5, 0], color: NEGRO });
    for (const dx of [-0.65, 0.65]) {
      rueda(p.parte('rueda' + n++, { en: [bx + dx, Y0 + 0.42, 0.82] }), 0.42, R); radios.push(0.42);
      p.cilindro({ radio: 0.42, alto: 0.12, lados: 18, centro: true, en: [bx + dx, Y0 + 0.42, -0.82], gira: [90, 0, 0], color: NEGRO });
    }
  }
  if (o.luz) p.luz({ en: [XC, F + 2.0, 0.2], color: '#ffd59a', fuerza: 1.3, alcance: 4.5 });

  // ================= VAPOR =================
  if (o.humo) {
    const h = p.parte('humo', { en: [7.35, 4.25, 0] });
    const bolas = [[0, 0.35, 0, 0.42], [-0.35, 0.95, 0.05, 0.55], [-1.05, 1.5, -0.05, 0.7], [-2.0, 1.95, 0.1, 0.82], [-3.1, 2.25, 0, 0.75]];
    bolas.forEach(([x, y, z, r], i) => h.esfera({ radio: r, en: [x, y, z], lados: 12, color: i < 2 ? '#fbf3e6' : '#eadfce', funde: i > 0 }));
    p.anima((t, g) => {
      const hm = g.userData.partes.humo; if (!hm) return;
      const k = 1 + 0.06 * Math.sin(t * 5.1);
      hm.scale.set(k, 1 + 0.05 * Math.sin(t * 4.3 + 1), k);
    });
  }
  const grupo = p.fin();
  grupo.userData.radios = radios;
  return grupo;
});
