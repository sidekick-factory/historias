// Costal de arpillera tumbado (forma de almohada), ya rotulado con la plantilla: MERCHANTS NATIONAL BANK en letras negras.
// El rótulo va en una cara que no recibe luz (siempre se lee). Mira a +Z; el origen es el centro de su base.
import { Pieza, tex, texturaPropia, registrar, util } from '../motor/src/motor.js';

// Rótulo de plantilla: letras negras de tinta, con el desgaste de una plantilla vieja. Fondo transparente.
export function texRotulo(lineas = ['MERCHANTS', 'NATIONAL', 'BANK'], tinta = '#15100d') {
  return texturaPropia('trastienda-rotulo-' + lineas.join('/') + tinta, null, [512, 320], (g, w, h, r) => {
    g.clearRect(0, 0, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const tam = [64, 74, 96];
    lineas.forEach((l, i) => {
      let t = tam[i] ?? 70;
      g.font = `900 ${t}px Nunito, sans-serif`;
      while (g.measureText(l).width > w * 0.9 && t > 20) { t -= 2; g.font = `900 ${t}px Nunito, sans-serif`; }
      const y = h * (0.2 + i * 0.3) + (i === 2 ? 8 : 0);
      g.fillStyle = tinta; g.fillText(l, w / 2, y);
      g.lineWidth = 3; g.strokeStyle = tinta; g.strokeText(l, w / 2, y);
    });
    // la pintura no agarra del todo: motas de arpillera sin pintar
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 90; i++) { g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(1.5, 4), r.entre(1, 3), 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-over';
  });
}

registrar('trastienda_costal_rotulado', {
  mundo: 'dinero',
  desc: 'Costal de arpillera tumbado (0,8 × 0,5 m) con MERCHANTS NATIONAL BANK pintado en negro con plantilla; rótulo en cara que no recibe luz.',
  op: { ancho: 0.8, alto: 0.5, fondo: 0.3, color: '#d9b678', texto: 'MERCHANTS\nNATIONAL\nBANK', semilla: 1 },
}, (o) => {
  const p = new Pieza('trastienda_costal_rotulado');
  const bis = 0.05, hw = o.ancho / 2 - bis, hh = o.alto / 2 - bis, ex = 2.7;
  const forma = [];
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / ex) * hw * (1 + 0.07 * Math.abs(c) ** 6);
    const y = Math.sign(s) * Math.pow(Math.abs(s), 2 / ex) * hh;
    forma.push([x, y]);
  }
  const r = util.azar(o.semilla);
  p.extrusion({ forma, fondo: o.fondo - 2 * bis, bisel: bis, en: [0, o.alto / 2, 0], textura: tex.tela({ color: o.color, semilla: o.semilla }), tinte: '#ffffff' });
  // costura y puntada de arriba
  p.caja({ tam: [o.ancho * 0.8, 0.012, 0.012], en: [0, o.alto - 0.04, o.fondo / 2 - 0.01], centro: true, color: '#7a5a34', tinta: false });
  for (let i = -5; i <= 5; i++) p.caja({ tam: [0.012, 0.045, 0.012], en: [i * o.ancho * 0.07, o.alto - 0.04, o.fondo / 2 - 0.008], centro: true, color: '#7a5a34', tinta: false });
  // rótulo
  const lineas = String(o.texto).split('\n');
  const t = texRotulo(lineas);
  const rw = o.ancho * 0.62, rh = rw * 320 / 512;
  p.plano({ tam: [rw, rh], en: [0, o.alto * 0.5 - 0.01, o.fondo / 2 + 0.002], gira: [0, 0, r.entre(-2.5, 2.5)], textura: t, letrero: true, alfa: 0.5, sombra: false, tinta: false });
  return p.fin();
});
