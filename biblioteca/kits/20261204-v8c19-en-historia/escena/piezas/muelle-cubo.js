// El remate del vídeo: un contenedor de basura de madera y hierro del puerto, rebosante de desperdicios,
// con un montón de aserrín y un bloque de hielo envuelto asomando por encima. partes.monton (aserrín + hielo).
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('muelle_cubo', {
  mundo: 'comun',
  desc: 'Contenedor de basura del puerto (1,5 × 0,9 m, 1 m de alto, abierto) con desperdicios y, encima, un bloque de hielo envuelto en un montón de aserrín (partes.monton).',
  op: { color: '#3f7a52', semilla: 3, monton: true },
}, (o) => {
  const p = new Pieza('muelle_cubo');
  const W = 1.5, D = 0.9, H = 1.0, r = azar(o.semilla);
  const mad = tex.tablones({ color: '#8a6a45', tablas: 5, metros: 1 });
  // cuerpo de tablones con aros de hierro
  p.caja({ tam: [W, H, D], textura: mad });
  p.caja({ tam: [W - 0.16, 0.05, D - 0.16], en: [0, H - 0.01, 0], color: '#2b2630', sombra: false });
  for (const x of [-W / 2 + 0.12, 0, W / 2 - 0.12]) p.caja({ tam: [0.1, H + 0.04, D + 0.06], en: [x, -0.02, 0], color: o.color });
  for (const y of [0.2, H - 0.22]) p.caja({ tam: [W + 0.05, 0.08, D + 0.05], en: [0, y, 0], color: tono(o.color, 0.7) });
  p.caja({ tam: [W + 0.1, 0.07, D + 0.1], en: [0, H, 0], color: tono(o.color, 0.8), funde: true });
  // desperdicios asomando
  const basura = ['#d9c9a0', '#8e6b4a', '#c0b28a', '#6e7c8a'];
  for (let i = 0; i < 6; i++) p.esfera({ radio: r.entre(0.1, 0.17), en: [r.entre(-0.62, 0.62), H + 0.08, r.entre(-0.3, 0.3)], lados: 6, color: basura[i % 4] });
  p.caja({ tam: [0.5, 0.04, 0.34], en: [-0.5, H + 0.06, 0.18], gira: [0, 24, 6], color: '#efe6d2' });   // un periódico viejo
  // montón de aserrín con el bloque envuelto
  const m = p.parte('monton', { en: [0.05, H + 0.02, 0] });
  m.pon(hacer('aserrin', { radio: 0.62, alto: 0.5, hielo: 0, semilla: 4 }), { en: [0, 0, 0] });
  m.caja({ tam: [0.5, 0.4, 0.44], en: [0, 0.34, 0.05], gira: [0, 12, 0], color: '#9fe0ff', emite: '#cfefff', fuerza: 0.4, plana: true });
  m.caja({ tam: [0.08, 0.26, 0.01], en: [-0.14, 0.43, 0.275], gira: [0, 12, 0], color: '#ffffff', emite: '#ffffff', fuerza: 0.7, tinta: false, sombra: false });
  if (!o.monton) m.visible = false;
  return p.fin();
});
