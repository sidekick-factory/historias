// Escaparate de planta baja con luz cálida, toldo de rayas y rótulo (3,6 m de ancho, 0,45 de fondo). Pegado a una fachada en z = 0; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_tienda', { mundo: 'comun', desc: 'Escaparate iluminado con toldo de rayas y rótulo, para pegar a una fachada.',
  op: { ancho: 3.6, texto: 'BAR', toldo: '#d23b3b', toldo2: '#f6f3ea', luz: '#ffd98a', rotulo: '#1f2a5c', colorTexto: '#ffe08a' } }, (o) => {
  const p = new Pieza('calle_tienda', { tinta: 'edificio' });
  const w = o.ancho;
  p.caja({ tam: [w, 2.5, 0.12], en: [0, 0, 0.0], color: '#3a2d3f' });                       // basamento
  p.caja({ tam: [w - 0.5, 1.6, 0.06], en: [0, 0.55, 0.1], color: o.luz, emite: o.luz, fuerza: 1.5, tinta: false });   // luz del escaparate
  p.caja({ tam: [w - 0.4, 0.06, 0.1], en: [0, 0.5, 0.12], color: '#2b2230' });               // travesaño
  p.caja({ tam: [0.08, 1.6, 0.1], en: [0, 0.55, 0.13], color: '#2b2230' });                  // montante
  // mesas dentro: siluetas oscuras del escaparate
  p.caja({ tam: [0.9, 0.5, 0.05], en: [-w * 0.25, 0.55, 0.15], color: '#7a3a2a', tinta: false });
  p.caja({ tam: [0.5, 0.9, 0.05], en: [w * 0.22, 0.55, 0.15], color: '#4a5a7a', tinta: false });
  // toldo de rayas inclinado
  const n = 8, tw = (w + 0.2) / n;
  for (let i = 0; i < n; i++) {
    p.caja({ tam: [tw, 0.06, 0.75], en: [-w / 2 - 0.1 + tw * (i + 0.5), 2.15, 0.38], gira: [-18, 0, 0], centro: true, color: i % 2 ? o.toldo2 : o.toldo });
  }
  // rótulo
  p.cartel({ texto: o.texto, tam: [w * 0.55, 0.5], fondo: o.rotulo, colorTexto: o.colorTexto, en: [0, 2.62, 0.07] });
  return p.fin();
});
