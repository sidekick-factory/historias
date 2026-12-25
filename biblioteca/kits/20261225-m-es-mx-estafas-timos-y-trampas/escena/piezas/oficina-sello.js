// Pieza del plató oficina: el sello «FALSO» en rojo, para estampar sobre la escritura. Mira a +Z; origen = su centro.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texSello(texto) {
  return texturaPropia(`oficina-sello:${texto}`, null, [768, 320], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.12);
    g.strokeStyle = '#e0201a'; g.fillStyle = '#e0201a'; g.lineWidth = 22; g.lineJoin = 'round';
    g.strokeRect(-w * 0.44, -h * 0.4, w * 0.88, h * 0.8);
    g.lineWidth = 6; g.strokeRect(-w * 0.4, -h * 0.34, w * 0.8, h * 0.68);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 210px Nunito, sans-serif';
    g.fillText(texto, 0, 14);
    g.restore();
  });
}

registrar('oficina_sello', {
  mundo: 'comun',
  desc: 'Sello rojo de tinta con texto (por defecto FALSO), transparente alrededor; 0,9 × 0,38 m. Mira a +Z.',
  op: { texto: 'FALSO', ancho: 0.9 },
}, (o) => {
  const p = new Pieza('oficina_sello');
  p.plano({ tam: [o.ancho, o.ancho * 320 / 768], en: [0, 0, 0], textura: texSello(o.texto), dobleCara: true, tinta: false, sombra: false, letrero: true, alfa: 0.5 });
  return p.fin();
});
