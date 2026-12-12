// Rótulo de premio escrito a tiza sobre la pizarra: «$5» (valor '5') o «$50» (valor '50': mucho más grande, con rayos).
// Se usa dos veces: id `premio5` e id `premio50`. Origen: centro del rótulo, z = 0 (pégalo 1,5 cm por delante de la pizarra); mira a +Z.
// partes: texto (los dígitos), flecha (flecha de tiza que llega desde la izquierda: del boleto al $5; del $5 al $50),
//         tacha (X y raya ROJAS para tachar el rótulo; oculta de entrada: `visible = true` lo tacha),
//         (con `oculta: true` la pieza entera arranca oculta: `piezas.<id>.visible = true` la enseña)
//         brillo (halo con rayos que emite, tras los dígitos; oculto de entrada; escálalo/rótalo para el golpe de «cincuenta»).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { TIZA, F, trazo, marco, texto, flecha, tizaTex } from './pizarra-tiza.js';

function texBrillo() {
  return texturaPropia('pz-brillo50', null, [512, 512], (g, w, h) => {
    g.clearRect(0, 0, w, h); g.translate(w / 2, h / 2);
    for (let i = 0; i < 16; i++) {
      g.save(); g.rotate((i / 16) * Math.PI * 2); g.fillStyle = i % 2 ? '#fff2a0' : '#ffd23f';
      g.beginPath(); g.moveTo(-10, -70); g.lineTo(0, -(i % 2 ? 190 : 245)); g.lineTo(10, -70); g.closePath(); g.fill(); g.restore();
    }
    const rg = g.createRadialGradient(0, 0, 10, 0, 0, 120); rg.addColorStop(0, 'rgba(255,240,150,0.95)'); rg.addColorStop(1, 'rgba(255,210,63,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 120, 0, 7); g.fill();
  });
}

registrar('pizarra_premios', {
  mundo: 'dinero',
  desc: 'Rótulo de tiza «$5» o «$50» (valor) con flecha, tacha roja y brillo (ocultos). Origen en su centro, z = 0 sobre la pizarra. partes.texto/flecha/tacha/brillo.',
  op: { valor: '5', tachado: false, visibles: false, oculta: false },
}, (o) => {
  const p = new Pieza('pizarra_premios');
  const grande = o.valor === '50';
  const S = grande ? [1.6, 1.4] : [0.8, 0.7];        // metros del rótulo
  const PX = 300;
  const cadena = '$' + o.valor;

  // dígitos
  const tx = p.parte('texto', { en: [0, 0, 0] });
  const t = tizaTex(`premio:${o.valor}`, [Math.round(S[0] * PX), Math.round(S[1] * PX)], (g, w, h, r) => {
    if (grande) {
      marco(g, 16, 16, w - 32, h - 32, 46, TIZA.rosa, 9, r);
      marco(g, 34, 34, w - 68, h - 68, 38, TIZA.amarilla, 5, r);
      texto(g, cadena, w / 2, h / 2 + 8, h * 0.6, TIZA.rosa, { contorno: 0.1 });
      texto(g, cadena, w / 2, h / 2 + 4, h * 0.6, TIZA.amarilla, { contorno: 0.03 });
      for (const [x, y, s] of [[0.1, 0.18, 22], [0.9, 0.22, 26], [0.88, 0.82, 18], [0.12, 0.8, 20]]) { // estrellitas
        g.save(); g.translate(w * x, h * y); trazo(g, [[-s, 0], [s, 0]], TIZA.blanca, 5, r); trazo(g, [[0, -s], [0, s]], TIZA.blanca, 5, r); g.restore();
      }
    } else {
      marco(g, 10, 10, w - 20, h - 20, 30, TIZA.blanca, 6, r);
      texto(g, cadena, w / 2, h / 2 + 6, h * 0.5, TIZA.blanca, { contorno: 0.025 });
    }
  }, grande ? 11 : 12);
  tx.plano({ tam: S, en: [0, 0, 0], textura: t, alfa: 0.15, emite: true, fuerza: 1.0, tinta: false, sombra: false });

  // flecha de tiza que llega por la izquierda
  const fl = p.parte('flecha', { en: [0, 0, 0.002] });
  const FW = grande ? 0.5 : 0.62, FH = 0.34;
  const tf = tizaTex(`flecha:${o.valor}`, [Math.round(FW * PX), Math.round(FH * PX)], (g, w, h, r) => {
    flecha(g, 6, h * 0.55, w - 10, h * 0.45, grande ? TIZA.amarilla : TIZA.celeste, 10, r, 0.12);
  }, 14);
  fl.plano({ tam: [FW, FH], en: [-(S[0] / 2 + FW / 2 - (grande ? 0.02 : 0.0)), 0, 0], textura: tf, alfa: 0.15, emite: true, fuerza: 1.0, tinta: false, sombra: false });

  // tacha roja
  const ta = p.parte('tacha', { en: [0, 0, 0.004] });
  const TW = S[0] * 1.15, TH = S[1] * 1.1;
  const tt = tizaTex(`tacha:${o.valor}`, [Math.round(TW * PX), Math.round(TH * PX)], (g, w, h, r) => {
    trazo(g, [[w * 0.06, h * 0.12], [w * 0.94, h * 0.9]], TIZA.roja, 16, r);
    trazo(g, [[w * 0.94, h * 0.1], [w * 0.06, h * 0.88]], TIZA.roja, 16, r);
    trazo(g, [[w * 0.02, h * 0.52], [w * 0.98, h * 0.47]], TIZA.roja, 12, r);
  }, 15);
  ta.plano({ tam: [TW, TH], en: [0, 0, 0], textura: tt, alfa: 0.15, emite: true, fuerza: 1.0, tinta: false, sombra: false });

  // brillo
  const br = p.parte('brillo', { en: [0, 0, -0.002] });
  const B = grande ? 3.0 : 1.5;
  br.plano({ tam: [B, B], en: [0, 0, 0], textura: texBrillo(), emite: true, fuerza: 1.4, alfa: 0.25, tinta: false, sombra: false });

  const g = p.fin();
  const pt = g.userData.partes;
  pt.tacha.visible = !!o.tachado;
  pt.brillo.visible = !!o.visibles;
  if (o.oculta) g.visible = false;   // el montador la enseña con `piezas.premio50.visible = true`
  return g;
});
