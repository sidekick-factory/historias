// Vigas de techo y detalles pequeños de taberna: viga (cruza el ancho en X), campanilla de puerta y letrero colgante.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taberna_viga', { mundo: 'comun', desc: 'Viga de madera oscura a lo largo de X (el origen es su cara inferior).', op: { largo: 8, grosor: 0.26, color: '#4a2c16' } }, (o) => {
  const p = new Pieza('taberna_viga');
  p.caja({ tam: [o.largo, o.grosor, o.grosor], en: [0, -o.grosor, 0], textura: tex.madera({ color: o.color }) });
  return p.fin();
});

registrar('taberna_campanilla', { mundo: 'comun', desc: 'Campanilla de latón en su ménsula (se cuelga sobre una puerta; mira a +Z). partes.campana oscila.', op: { color: '#f0b93a' } }, (o) => {
  const p = new Pieza('taberna_campanilla');
  p.caja({ tam: [0.04, 0.04, 0.36], en: [0, 0, 0.0], color: '#3a2a20' });
  const c = p.parte('campana', { en: [0, -0.02, 0.28] });
  c.torno({ perfil: [[0.001, -0.14], [0.05, -0.12], [0.09, -0.14], [0.07, -0.02], [0.03, 0.0], [0.001, 0.0]], lados: 10, color: o.color, emite: '#ffcf66', fuerza: 0.25 });
  c.esfera({ radio: 0.02, en: [0, -0.15, 0], color: '#6b4a1e' });
  p.anima((t, g) => { g.userData.partes.campana.rotation.x = Math.sin(t * 2.2) * 0.04; });
  return p.fin();
});

registrar('taberna_letrero', { mundo: 'comun', desc: 'Letrero de taberna colgado de una escuadra (pared: espalda en z = 0), con texto.', op: { texto: 'TABERNA', ancho: 1.3 } }, (o) => {
  const p = new Pieza('taberna_letrero');
  p.caja({ tam: [0.06, 0.06, 0.9], en: [o.ancho / 2 - 0.1, 0.62, 0.0], color: '#2c1c10' });
  p.caja({ tam: [o.ancho, 0.5, 0.07], en: [0, 0, 0.5], color: '#6b3a1a' });
  p.cartel({ texto: o.texto, tam: [o.ancho - 0.1, 0.38], en: [0, 0.25, 0.54], fondo: '#d9482b', colorTexto: '#fff1c4' });
  return p.fin();
});
