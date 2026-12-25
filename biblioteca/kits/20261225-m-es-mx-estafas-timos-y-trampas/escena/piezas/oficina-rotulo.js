// Pieza del plató oficina: rótulo de pared con letras doradas sobre fondo oscuro (marco de madera). Trasera en z=0,
// origen en su centro. Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texRotulo(texto, fondo, oro) {
  return texturaPropia(`oficina-rotulo:${texto}:${fondo}:${oro}`, null, [1024, 192], (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.strokeStyle = oro; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
    g.strokeStyle = oro; g.lineWidth = 2; g.strokeRect(26, 26, w - 52, h - 52);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let tam = 120; g.font = `900 ${tam}px Nunito, sans-serif`;
    while (g.measureText(texto).width > w - 110 && tam > 20) { tam -= 4; g.font = `900 ${tam}px Nunito, sans-serif`; }
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillText(texto, w / 2 + 3, h / 2 + 7);
    g.fillStyle = oro; g.fillText(texto, w / 2, h / 2 + 4);
  });
}

registrar('oficina_rotulo', {
  mundo: 'comun',
  desc: 'Rótulo de pared con letras doradas (por defecto «OFICINA DEL PUENTE») sobre fondo oscuro con marco de madera. Mira a +Z.',
  op: { texto: 'OFICINA DEL PUENTE', ancho: 1.9, alto: 0.36, fondo: '#5a0f22', oro: '#f4c542', marco: '#5a3a1c' },
}, (o) => {
  const p = new Pieza('oficina_rotulo');
  p.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.05], en: [0, 0, 0.025], centro: true, color: o.marco });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.056], textura: texRotulo(o.texto, o.fondo, o.oro), sombra: false });
  return p.fin();
});
