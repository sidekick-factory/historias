// Carpeta gigante de atrezo (0,9 m) de pie e inclinada, con el sello rojo «TOP SECRET».
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('laboratorio_carpeta', {
  mundo: 'actual',
  desc: 'Carpeta de cartulina gigante (0,72 × 0,9 m) llena de papeles, de pie e inclinada con un puntal detrás. Mira a +Z. Etiqueta `etiqueta` y partes.sello (el sello rojo `texto`: visible = false lo quita, para estamparlo).',
  op: { texto: 'TOP SECRET', etiqueta: 'PROJECT SDINET', color: '#efc75e', sello: true },
}, (o) => {
  const p = new Pieza('laboratorio_carpeta');
  const c = p.parte('cuerpo', { en: [0, 0, 0], gira: [-13, 0, 0] });
  c.caja({ tam: [0.72, 0.9, 0.02], en: [0, 0, -0.03], color: tono(o.color, 0.9) });
  c.caja({ tam: [0.26, 0.08, 0.02], en: [-0.2, 0.9, -0.03], color: tono(o.color, 0.9), funde: true });   // pestaña
  c.caja({ tam: [0.66, 0.9, 0.035], en: [0.01, 0.02, -0.005], color: '#fbfaf4' });                       // papeles
  c.caja({ tam: [0.72, 0.85, 0.02], en: [0, 0, 0.022], color: o.color });
  c.cartel({ texto: o.etiqueta, tam: [0.46, 0.09], en: [0, 0.74, 0.034], fondo: '#fbfaf4', colorTexto: '#23324f', borde: '#9aa3b2' });
  const s = c.parte('sello', { en: [0, 0.42, 0.034], gira: [0, 0, 9] });
  s.cartel({ texto: o.texto, tam: [0.66, 0.24], en: [0, 0, 0], fondo: '#fff1cf', colorTexto: '#d1121f', borde: '#d1121f' });
  if (!o.sello) s.visible = false;
  p.caja({ tam: [0.05, 0.6, 0.03], en: [0, 0, -0.2], gira: [22, 0, 0], color: '#5d6578' });   // puntal
  return p.fin();
});
