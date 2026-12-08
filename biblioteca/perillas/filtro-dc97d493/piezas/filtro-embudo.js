// Embudo gigante del plató «filtro»: ~5 m sobre cuatro patas, boca de 3 m arriba llena de sobres, salida a 1,2 m.
// `en` = centro de la base. Partes: sobres_boca (el montón de la boca), cascada (sobres que caen desde la tolva; se mueven
// solos con `anima`), sobre_salida (UN sobre asomando por la salida, pivote en la salida: muévelo con alFotograma), tolva.
import { Pieza, registrar, hacer, tex, util } from '../motor/src/motor.js';
import './sobre.js';

registrar('filtro_embudo', { mundo: 'comun', desc: 'Embudo metálico gigante (5 m) sobre patas con boca llena de sobres, tolva INBOX y cascada.',
  op: { color: '#b9c8e0', acento: '#ff8a1f', luz: true, cascada: true, tolva: true, alto_tolva: 7.3, letrero: 'FILTER', semilla: 3 } }, (o) => {
  const p = new Pieza('filtro_embudo');
  const metal = tex.chapa({ color: o.color });
  const Y0 = 1.2, YC = 2.0, YB = 4.35, YT = 4.95, R0 = 0.24, RB = 1.52;
  // cuerpo: salida, cono y aro de la boca
  p.torno({ perfil: [[R0 - 0.03, Y0], [R0, Y0 + 0.04], [R0, YC], [RB, YB], [RB, YT - 0.1], [RB + 0.12, YT - 0.08], [RB + 0.12, YT], [RB - 0.04, YT + 0.01]], lados: 36, textura: metal });
  p.cilindro({ radio: R0 - 0.03, alto: 0.01, en: [0, Y0 - 0.005, 0], color: '#121628', tinta: false, funde: true });
  // franjas de color
  p.cilindro({ radio: RB + 0.14, alto: 0.12, en: [0, YT - 0.36, 0], color: o.acento, lados: 36 });
  p.cilindro({ radio: R0 + 0.05, alto: 0.12, en: [0, YC - 0.25, 0], color: o.acento, lados: 20 });
  p.cilindro({ radio: R0 + 0.05, alto: 0.08, en: [0, Y0 + 0.02, 0], color: '#2b3046', lados: 20 });
  // luces de acento alrededor del aro
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.esfera({ radio: 0.07, lados: 8, en: [Math.sin(a) * (RB + 0.15), YT - 0.3, Math.cos(a) * (RB + 0.15)], color: '#fff3b0', emite: '#ffe27a', fuerza: 2.2, tinta: false });
  }
  // letrero en la cara del cono (inclinado como la chapa)
  const yl = 3.95, rl = R0 + ((RB - R0) * (yl - YC)) / (YB - YC);
  const pend = Math.atan((RB - R0) / (YB - YC)) * 180 / Math.PI;
  if (o.letrero) p.cartel({ texto: o.letrero, tam: [1.5, 0.48], fondo: '#1d2b66', colorTexto: '#ffe27a', en: [0, yl, rl + 0.04], gira: [pend, 0, 0] });
  // patas con pies y anillo de refuerzo
  const RP = 1.62;
  for (const a of [65, -65, 125, -125]) {
    const x = Math.sin((a * Math.PI) / 180) * RP, z = Math.cos((a * Math.PI) / 180) * RP;
    p.caja({ tam: [0.14, YT - 0.4, 0.14], en: [x, 0.02, z], color: '#4a5576' });
    p.caja({ tam: [0.42, 0.06, 0.42], en: [x, 0, z], color: '#2b3046' });
    const xi = Math.sin((a * Math.PI) / 180) * (RB * 0.55), zi = Math.cos((a * Math.PI) / 180) * (RB * 0.55);
    p.tubo({ puntos: [[x, YB - 0.9, z], [xi, YB - 0.9 + 0.0, zi]], radio: 0.04, curva: false, color: '#4a5576' });
  }
  // montón de sobres en la boca
  const r = util.azar(o.semilla);
  const boca = p.parte('sobres_boca', { en: [0, YT - 0.25, 0] });
  boca.esfera({ radio: RB - 0.02, media: true, achata: 0.28, en: [0, 0, 0], color: '#efe6cf' });
  for (let i = 0; i < 16; i++) {
    const ang = r() * Math.PI * 2, rad = Math.sqrt(r()) * (RB - 0.35);
    const x = Math.sin(ang) * rad, z = Math.cos(ang) * rad;
    const h = 0.32 * (1 - (rad / RB) ** 2) + 0.02;
    boca.pon(hacer('sobre', { ribete2: r() < 0.5 ? '#2456c8' : '#e23b3b', color: r() < 0.3 ? '#fff1c9' : '#fbf7ec' }),
      { en: [x, h - 0.05, z], gira: [r.entre(-35, 25), r.entre(-50, 50), r.entre(-30, 30)], escala: r.entre(0.85, 1.15) });
  }
  // sobre que asoma por la salida (pivote en la boca de salida)
  const sal = p.parte('sobre_salida', { en: [0, Y0, 0.0] });
  sal.pon(hacer('sobre', {}), { en: [0, -0.3, 0.02], gira: [0, 0, 8], escala: 0.75 });
  // tolva del techo con su letrero
  if (o.tolva) {
    const T = p.parte('tolva', { en: [0, o.alto_tolva, 0] });
    T.caja({ tam: [1.3, 3, 1.3], en: [0, 0, 0], textura: tex.chapa({ color: '#8fa0c4' }) });
    T.caja({ tam: [1.5, 0.16, 1.5], en: [0, -0.02, 0], color: o.acento });
    T.caja({ tam: [1.1, 0.01, 1.1], en: [0, -0.03, 0], color: '#121628', tinta: false });
    T.cartel({ texto: 'INBOX', tam: [1.1, 0.4], fondo: '#e23b3b', colorTexto: '#ffffff', en: [0, 0.75, 0.67] });
  }
  // cascada: sobres que caen de la tolva a la boca (función pura de t)
  if (o.cascada) {
    const C = p.parte('cascada', { en: [0, 0, 0] });
    const N = 9;
    for (let i = 0; i < N; i++) C.pon(hacer('sobre', { ribete2: i % 2 ? '#2456c8' : '#e23b3b' }), { escala: 0.8 });
    const yA = o.alto_tolva - 0.1, yB = YT + 0.05;
    p.anima((t, g) => {
      const c = g.userData.partes.cascada; if (!c || !c.visible) return;
      c.children.forEach((s, i) => {
        const k = (t * 0.75 + i / N) % 1, sg = i % 2 ? 1 : -1;
        s.position.set(Math.sin(i * 2.3 + t * 1.7) * 0.45, yA - (yA - yB) * k * k, Math.cos(i * 1.7 + t * 1.3) * 0.35);
        s.rotation.set(Math.sin(t * 3 + i) * 0.6, t * 2.2 * sg + i, Math.sin(t * 2.4 + i * 1.3) * 0.8);
        const e = Math.min(1, k * 8, (1 - k) * 10) * 0.8;
        s.scale.setScalar(Math.max(0.001, e));
      });
    });
  }
  if (o.luz) {
    p.luz({ en: [0, YT + 1.4, 1.6], color: '#7fd8ff', fuerza: 2.6, alcance: 9 });
    p.luz({ en: [0.3, Y0 - 0.2, 1.1], color: '#ffb347', fuerza: 2.4, alcance: 5 });
  }
  return p.fin();
});
