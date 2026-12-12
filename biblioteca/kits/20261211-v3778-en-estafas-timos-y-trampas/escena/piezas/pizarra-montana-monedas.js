// «Cien mil volados»: una montaña ordenada de monedas apiladas en columnas (pirámide escalonada: 5 filas de 11, 9, 7, 5 y 3 pilas,
// la fila de delante la más baja) con una placa «100,000» al frente y una moneda coronándola; y una lluvia de caras (monedas
// con «$») para llenar la pizarra. Origen: centro del frente de la montaña, en el suelo; las filas van hacia −Z (la de atrás a
// 1,36 m del origen). La lluvia cubre x ±3,2 y y 0,5-4,2, a 1,3 m detrás del origen (junto a la pizarra si el origen está a
// 1,9 m de ella). Mira a +Z.
// partes (OCULTAS en reposo: `visible = true` las enseña):
//   monton (la montaña entera, con su placa; escálala en y/x desde 0 para hacerla «crecer»; pivote en el suelo, centro),
//   caras0, caras1, caras2 (tres capas de unas 20 monedas cada una repartidas por toda la pizarra; baja `position.y` de cada
//   capa a distinta velocidad para la lluvia; en reposo cubren y 0,5-4,2, así que una caída de 0 a −4,2 las saca por abajo,
//   y de +4 a 0 las mete por arriba).
import { Pieza, registrar, hacer, texturaPropia } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';
import { F } from './pizarra-tiza.js';
import { texCara } from './pizarra-moneda.js';

function texPlaca(texto) {
  return texturaPropia('pz-placa:' + texto, null, [512, 160], (g, w, h) => {
    g.fillStyle = '#10302b'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 26); g.fill();
    g.strokeStyle = '#ffe14d'; g.lineWidth = 9; g.stroke();
    g.fillStyle = '#ffe14d'; g.font = `900 104px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(texto, w / 2, h / 2 + 6);
  });
}

registrar('pizarra_montana', {
  mundo: 'dinero',
  desc: 'Montaña escalonada y ordenada de monedas («100,000») y lluvia de monedas con «$»; partes.monton, caras0..2 (ocultas). Origen: centro del frente, en el suelo.',
  op: { texto: '100,000', visible: false },
}, (o) => {
  const p = new Pieza('pizarra_montana');
  const R = 0.165, SEP = 0.34, FILAS = [11, 9, 7, 5, 3];
  const mon = p.parte('monton', { en: [0, 0, 0] });
  FILAS.forEach((n, j) => {
    const h = 0.34 + j * 0.25, z = -0.2 - j * SEP;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * SEP;
      const hh = h + (Math.abs(i - (n - 1) / 2) < 0.6 ? 0.1 : 0);
      mon.cilindro({ radio: R, alto: hh, lados: 14, en: [x, 0, z], color: '#e6ac1c', emite: '#f6c32c', fuerza: 0.3 });
      for (let k = 0.07; k < hh - 0.03; k += 0.07) mon.cilindro({ radio: R + 0.004, alto: 0.022, lados: 14, en: [x, k, z], color: '#a8730f', tinta: false });
      mon.cilindro({ radio: R * 0.96, alto: 0.02, lados: 14, en: [x, hh, z], color: '#ffd84a', emite: '#f6c32c', fuerza: 0.3, tinta: false });
    }
  });
  mon.plano({ tam: [1.7, 0.53], en: [0, 0.3, 0.05], textura: texPlaca(o.texto), emite: true, fuerza: 1.0, tinta: false, sombra: false });
  // moneda en la cumbre y monedas sueltas al pie
  const c = mon.parte('corona', { en: [0, 0.34 + 4 * 0.25 + 0.1, -0.2 - 4 * SEP] });
  c.pon(hacer('moneda_gigante', { radio: 0.3 }), { en: [0, 0, 0] });
  mon.pon(hacer('monedas', { tipo: 'monton', n: 14, radio: 0.06, semilla: 5 }), { en: [-2.3, 0, -0.3] });
  mon.pon(hacer('monedas', { tipo: 'pilas', n: 10, radio: 0.06, semilla: 6 }), { en: [2.3, 0, -0.3] });

  // lluvia de caras
  const r = azar(9);
  for (let l = 0; l < 3; l++) {
    const cap = p.parte('caras' + l, { en: [0, 0, 0] });
    for (let i = 0; i < 21; i++) {
      const rad = r.entre(0.17, 0.3);
      cap.plano({ tam: [rad * 2, rad * 2], en: [-3.2 + ((i + r.entre(0.1, 0.9)) / 21) * 6.4, r.entre(0.7, 4.1), -1.3 + l * 0.05 + r.entre(0, 0.03)], gira: [0, 0, r.entre(-25, 25)], textura: texCara(true), alfa: 0.5, emite: true, fuerza: 0.95 });
    }
  }
  const g = p.fin();
  for (const k of ['monton', 'caras0', 'caras1', 'caras2']) g.userData.partes[k].visible = !!o.visible;
  return g;
});
