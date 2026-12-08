// Plató «tiro»: el tramo de muralla que se derrumba (la brecha) y el haz de flechas.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
import { decorarFrente } from './tiro-frente.js';

const { azar, tono } = util;

// Tramo de muralla igual que la «muralla» del kit (sillares, adarve, almenas a las dos caras, escudos y zarpa), en partes:
//   partes.muro      todo el lienzo, con el pivote en el centro de su base (y = 0, z = 0): rotation.x > 0 lo vuelca hacia
//                    el mar (+Z); position.y < 0 lo hunde bajo el agua.
//   partes.grieta    grietas negras en la cara del mar, DENTRO del muro (caen con él); ocultas en reposo.
//   partes.escombros montón de bloques en el agua al pie del tramo (oculto en reposo): visible y scale.y de 0 a 1.
// Atajo para alFotograma: `piezas.brecha.userData.caer(piezas.brecha, k)` con k de 0 a 1 (función pura de k):
//   0-0,15 aparecen las grietas y el muro tiembla; 0,15-1 se vuelca hacia el mar (hasta ~26°) y se hunde en el agua
//   mientras crece el montón de escombros. Detrás quedan las casas de la ciudad.
registrar('tiro_tramo', {
  mundo: 'medieval',
  desc: 'Tramo de muralla que se derrumba: partes.muro (pivote en la base), partes.grieta y partes.escombros (ocultas en reposo). Mira a +Z.',
  op: { largo: 10, alto: 10, grosor: 2.4, color: '#e3c48d', semilla: 3 },
}, (o) => {
  const p = new Pieza('tiro_tramo', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, G = o.grosor, r = azar(o.semilla);
  const t = tex.sillares({ color: o.color });
  const m = p.parte('muro', { en: [0, 0, 0] });
  m.caja({ tam: [L, H, G], textura: t });
  m.caja({ tam: [L + 0.2, 0.35, G + 0.3], en: [0, H, 0], color: tono(o.color, 0.92) });
  const n = Math.max(2, Math.round(L / 1.4)), paso = L / n;
  for (const z of [G / 2 - 0.1, -G / 2 + 0.1]) for (let i = 0; i < n; i++) m.caja({ tam: [paso * 0.55, 0.8, 0.5], en: [-L / 2 + (i + 0.5) * paso, H + 0.35, z], textura: t });
  for (let i = 0; i < n; i++) m.caja({ tam: [paso * 0.34, 0.34, 0.05], en: [-L / 2 + (i + 0.5) * paso, H - 0.5, G / 2 + 0.005], color: '#2b2438' });
  m.caja({ tam: [0.13, 1.1, 0.05], en: [0, H * 0.5, G / 2 + 0.005], color: '#2b2438' });
  m.caja({ tam: [0.5, 0.13, 0.05], en: [0, H * 0.5 + 0.58, G / 2 + 0.005], color: '#2b2438', funde: true });
  decorarFrente(m, { largo: L, alto: H, grosor: G, color: o.color, semilla: o.semilla });
  // grietas (zigzag negro) en la cara del mar
  const gr = m.parte('grieta', { en: [0, 0, G / 2 + 0.03] });
  for (let k = 0; k < 3; k++) {
    let x = r.entre(-L * 0.3, L * 0.3), y = r.entre(0.5, 2);
    const pts = [[x, y, 0]];
    for (let j = 0; j < 6; j++) { x += r.entre(-0.9, 0.9); y += r.entre(0.8, 1.5); pts.push([x, y, 0]); }
    gr.tubo({ puntos: pts, radio: 0.09, lados: 4, curva: false, color: '#241a26', sombra: false });
  }
  // escombros: bloques de sillar caídos al pie, medio hundidos
  const e = p.parte('escombros', { en: [0, 0, 0] });
  for (let k = 0; k < 26; k++) {
    const s = r.entre(0.8, 1.8), x = r.entre(-L / 2, L / 2), z = r.entre(-0.5, G / 2 + 3.5);
    const y = r.entre(-0.4, 1.8) * (1 - Math.abs(x) / (L * 0.7));
    e.caja({ tam: [s * 1.4, s * 0.8, s], en: [x, y - 0.4, z], gira: [r.entre(-25, 25), r.entre(0, 90), r.entre(-25, 25)], textura: t });
  }
  const g = p.fin();
  g.userData.partes.grieta.visible = false;
  g.userData.partes.escombros.visible = false;
  g.userData.caer = (pieza, k) => {
    const P = pieza.userData.partes;
    if (!(k > 0)) return;
    const lim = (x) => Math.max(0, Math.min(1, x));
    P.grieta.visible = true;
    const a = lim(k / 0.15), c = lim((k - 0.15) / 0.85);
    P.muro.rotation.z = c > 0 ? 0 : Math.sin(k * 260) * 0.012 * a;
    P.muro.rotation.x = 0.45 * c;
    P.muro.position.z = 1.2 * c;
    P.muro.position.y = -(H + 2.5) * c * c;
    P.escombros.visible = c > 0;
    P.escombros.scale.y = Math.max(0.01, lim(c * 1.5));
  };
  return g;
});

// Haz de flechas: 16 flechas de madera con punta de hierro y plumas, en una nube de `ancho` × `alto` × `largo` m,
// todas apuntando a +Z (hacia la cámara) y un poco hacia abajo. El origen es el centro de la nube. Sin partes: se mueve
// entera (position, rotation) con alFotograma; para que vuelen hacia otro sitio, gira la pieza (rotation.y).
registrar('tiro_flechas', {
  mundo: 'medieval',
  desc: 'Haz de 12-20 flechas (0,9 m cada una ×`tam`) en una nube, apuntando a +Z y algo hacia abajo. Origen en el centro del haz.',
  op: { n: 16, ancho: 3, alto: 1.6, largo: 3, tam: 1, caida: 12, pluma: '#f6eedb', semilla: 5 },
}, (o) => {
  const p = new Pieza('tiro_flechas');
  const r = azar(o.semilla), L = 0.9 * o.tam;
  for (let i = 0; i < o.n; i++) {
    const x = r.entre(-o.ancho / 2, o.ancho / 2), y = r.entre(-o.alto / 2, o.alto / 2), z = r.entre(-o.largo / 2, o.largo / 2);
    const a = (o.caida + r.entre(-4, 4)) * Math.PI / 180, b = r.entre(-5, 5) * Math.PI / 180;
    const dx = Math.sin(b) * Math.cos(a), dy = -Math.sin(a), dz = Math.cos(b) * Math.cos(a);
    const cola = [x - dx * L / 2, y - dy * L / 2, z - dz * L / 2], punta = [x + dx * L / 2, y + dy * L / 2, z + dz * L / 2];
    p.tubo({ puntos: [cola, punta], radio: 0.022 * o.tam, lados: 5, curva: false, color: '#b98a55' });
    const gx = Math.atan2(-dy, Math.hypot(dx, dz)) * 180 / Math.PI, gy = Math.atan2(dx, dz) * 180 / Math.PI;
    p.cilindro({ radio: 0.06 * o.tam, radio2: 0, alto: 0.16 * o.tam, centro: true, en: punta, gira: [gx + 90, gy, 0], lados: 6, color: '#4a4a60', funde: true });
    for (const k of [0, 1]) p.caja({ tam: k ? [0.02, 0.13 * o.tam, 0.2 * o.tam] : [0.13 * o.tam, 0.02, 0.2 * o.tam], centro: true, en: [cola[0] + dx * 0.1, cola[1] + dy * 0.1, cola[2] + dz * 0.1], gira: [gx, gy, 0], color: o.pluma, funde: true });
  }
  return p.fin();
});
