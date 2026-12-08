// El sobre «AIR MAIL»: un sobre de pie (cara hacia +Z, centrado en su propio centro) para moverlo con `lleva` de ayudas.js.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

registrar('oficina_carta', {
  mundo: 'comun',
  desc: 'Sobre AIR MAIL de 0,5 x 0,3 m, de pie, centrado en su origen; la cara con el texto mira a +Z.',
  op: { ancho: 0.5, alto: 0.3 },
}, (o) => {
  const p = new Pieza('oficina_carta');
  const t = texturaPropia('oficina_sobre', null, [512, 308], (g, w, h) => {
    g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, w, h);
    // franja de correo aéreo: rayas rojas y azules en diagonal en todo el borde
    const m = 22;
    g.save(); g.beginPath(); g.rect(0, 0, w, h); g.rect(m, m, w - 2 * m, h - 2 * m); g.clip('evenodd');
    for (let x = -h; x < w + h; x += 34) {
      g.fillStyle = (Math.round((x + h) / 34) % 2) ? '#d42222' : '#1f4fc2';
      g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, h); g.lineTo(x + 20 + h, 0); g.lineTo(x + h, 0); g.fill();
    }
    g.restore();
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '900 78px Nunito, Arial Black, sans-serif'; g.fillStyle = '#1f4fc2'; g.fillText('AIR MAIL', 46, 82);
    g.fillStyle = '#d42222'; g.fillRect(46, 126, 190, 7);
    // dirección
    g.fillStyle = '#3a3340';
    for (let i = 0; i < 3; i++) g.fillRect(150, 170 + i * 30, 230 - i * 40, 9);
    // sello
    g.fillStyle = '#ffd23f'; g.fillRect(390, 40, 78, 92); g.strokeStyle = '#d42222'; g.lineWidth = 5; g.strokeRect(390, 40, 78, 92);
    g.fillStyle = '#d42222'; g.beginPath(); g.arc(429, 86, 20, 0, 7); g.fill();
  });
  p.caja({ tam: [o.ancho, o.alto, 0.014], centro: true, en: [0, 0, 0], color: '#fbf6e6' });
  p.plano({ tam: [o.ancho, o.alto], en: [0, 0, 0.0085], textura: t, letrero: true, sombra: false, funde: true });
  return p.fin();
});
