// Moneda gigante de oro de canto (radio 0,55 m) para el volado: cara «$» hacia +Z y cruz «★» por detrás. Con `cargada: true`
// lleva un LASTRE de plomo remachado en el borde de abajo, bien visible por delante. Origen: el CENTRO de la moneda
// (pónla en la marca `moneda` / `cargada`); mira a +Z. Se usa dos veces: id `moneda` e id `moneda_cargada`.
// partes: disco (pivote en el centro: `rotation.x` la hace girar en el aire como un volado, una vuelta = 2π;
//                `position.y` la lanza; cae «cara» con rotation.x = 0 y «cruz» con π),
//         lastre (solo en la cargada: el bloque de plomo; escálalo/pulsa para llamar la atención).
// Con `oculta: true` la pieza arranca oculta (reposo): `piezas.moneda.visible = true` la enseña en el plano que la usa.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';
import { F } from './pizarra-tiza.js';

const ORO = '#f6c32c';

export function texCara(cara) {
  return texturaPropia('pz-moneda:' + cara, null, [512, 512], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#b8791a'; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill();
    g.fillStyle = ORO; g.beginPath(); g.arc(256, 256, 226, 0, 7); g.fill();
    g.strokeStyle = '#b8791a'; g.lineWidth = 14; g.beginPath(); g.arc(256, 256, 186, 0, 7); g.stroke();
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; g.fillStyle = '#d99a22'; g.beginPath(); g.arc(256 + Math.cos(a) * 208, 256 + Math.sin(a) * 208, 5, 0, 7); g.fill(); }
    g.fillStyle = '#fff0a8'; g.beginPath(); g.ellipse(170, 150, 70, 30, -0.7, 0, 7); g.fill();
    if (cara) {
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 300px ${F}`; g.fillStyle = '#8a5612'; g.fillText('$', 256, 280);
    } else {
      g.fillStyle = '#8a5612'; g.beginPath();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 62 : 150; g.lineTo(256 + Math.cos(a) * rr, 262 + Math.sin(a) * rr); }
      g.closePath(); g.fill();
    }
  });
}
function texPlomo() {
  return texturaPropia('pz-plomo', null, [256, 128], (g, w, h) => {
    g.fillStyle = '#868b96'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#a9aeb9'; g.fillRect(0, 0, w, 26); g.fillStyle = '#5d626e'; g.fillRect(0, h - 22, w, 22);
    g.fillStyle = '#1f2433'; g.font = `900 78px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Pb', w / 2, h / 2 + 4);
    g.fillStyle = '#d6dbe6'; for (const x of [22, w - 22]) { g.beginPath(); g.arc(x, h / 2, 9, 0, 7); g.fill(); }
  });
}

registrar('pizarra_moneda', {
  mundo: 'dinero',
  desc: 'Moneda gigante de oro de canto (radio 0,55): «$» delante y estrella detrás; `cargada` le pone un lastre de plomo en el borde. Origen: su centro. partes.disco (rotation.x la gira), partes.lastre.',
  op: { radio: 0.55, cargada: false, oculta: false },
}, (o) => {
  const p = new Pieza('pizarra_moneda');
  const R = o.radio, G = R * 0.17;
  const d = p.parte('disco', { en: [0, 0, 0] });
  d.cilindro({ radio: R, alto: G, lados: 36, centro: true, gira: [90, 0, 0], color: '#e0a824', emite: ORO, fuerza: 0.25 });
  d.plano({ tam: [R * 2, R * 2], en: [0, 0, G / 2 + 0.004], textura: texCara(true), alfa: 0.5, emite: true, fuerza: 0.95, tinta: false });
  d.plano({ tam: [R * 2, R * 2], en: [0, 0, -G / 2 - 0.004], gira: [0, 180, 0], textura: texCara(false), alfa: 0.5, emite: true, fuerza: 0.95, tinta: false });
  if (o.cargada) {
    const a = -52 * Math.PI / 180, r = R * 0.8;
    const l = d.parte('lastre', { en: [Math.cos(a) * r, Math.sin(a) * r, G / 2 + 0.04], gira: [0, 0, -52 + 90] });
    l.caja({ tam: [R * 0.8, R * 0.38, 0.14], en: [0, 0, 0], centro: true, color: '#6c717c' });
    l.plano({ tam: [R * 0.76, R * 0.34], en: [0, 0, 0.072], textura: texPlomo(), emite: true, fuerza: 0.9, tinta: false, sombra: false });
    for (const s of [-1, 1]) l.cilindro({ radio: 0.025, alto: 0.03, lados: 8, en: [s * R * 0.33, R * 0.0, 0.07], gira: [90, 0, 0], color: '#dfe5f0', tinta: false });
  }
  const g = p.fin();
  if (o.oculta) g.visible = false;
  return g;
});
