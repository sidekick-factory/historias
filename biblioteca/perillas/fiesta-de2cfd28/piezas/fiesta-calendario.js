// Calendario gigante de pared con DOS versiones apiladas (trasera en z = 0, `en` = centro de la BASE):
//   partes.normal     (visible)  hoja de DICIEMBRE con el 25 rodeado en rojo.
//   partes.preguntas  (oculta)   la misma hoja con «AÑO ?» y «?» en todos los demás días.
// Para cambiar de una a otra, en alFotograma:  p.calendario.userData.partes.normal.visible = false; ...preguntas.visible = true;
// Opciones: ancho 1.7, alto 2.1, mes 'DICIEMBRE', dia 25, titulo 'AÑO ?', color (cabecera), hojas (hojas sueltas delante, ver «calendario»).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './calendario.js';

registrar('fiesta_calendario', { mundo: 'comun', desc: 'Calendario gigante con dos hojas (normal / con interrogaciones y «AÑO ?»): partes.normal, partes.preguntas (oculta).',
  op: { ancho: 1.7, alto: 2.1, mes: 'DICIEMBRE', dia: 25, titulo: 'YEAR ?', color: '#d62f2f', hojas: 0 } }, (o) => {
  const p = new Pieza('fiesta_calendario');
  const base = { ancho: o.ancho, alto: o.alto, mes: o.mes, dia: o.dia, color: o.color };
  p.parte('normal').pon(hacer('calendario', { ...base, hojas: o.hojas }));
  p.parte('preguntas', { en: [0, 0, 0.012] }).pon(hacer('calendario', { ...base, titulo: o.titulo, interrogaciones: true }));
  const g = p.fin();
  g.userData.partes.preguntas.visible = false;
  return g;
});
