// Signo flotante de la mente: placa dorada con una marca grande ("?", "$", "!") que se mece sola.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mente_signo', { mundo: 'comun', desc: 'Placa flotante con un símbolo ("?", "$", "!") de `radio` m de semilado; se mece sola. Origen en su centro, mira a +Z.', op: { texto: '?', radio: 0.55, color: '#7b2fd0', borde: '#f2c230', colorTexto: '#fff6dc', fase: 0 } }, (o) => {
  const p = new Pieza('mente_signo');
  const f = p.parte('flota', { en: [0, 0, 0] });
  const r = o.radio;
  f.caja({ tam: [r * 2 + 0.16, r * 2 + 0.16, 0.1], centro: true, color: o.borde });
  f.cartel({ texto: o.texto, tam: [r * 2, r * 2], en: [0, 0, 0.056], fondo: o.color, colorTexto: o.colorTexto, borde: o.borde });
  p.anima((t, g) => { const k = g.userData.partes.flota; k.position.y = Math.sin(t * 1.3 + o.fase) * 0.12; k.rotation.z = Math.sin(t * 0.9 + o.fase) * 0.08; });
  return p.fin();
});
