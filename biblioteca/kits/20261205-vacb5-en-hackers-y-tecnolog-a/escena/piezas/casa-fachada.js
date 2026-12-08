// Casa de barrio de una planta con tejado a dos aguas. Origen: centro de la fachada, a ras de suelo, con la fachada en z = 0
// (el cuerpo se extiende hacia −Z). Ventanas con cristal iluminado, puerta con escalón y farol de porche.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;
const G = 180 / Math.PI;

registrar('casa_fachada', {
  mundo: 'comun',
  desc: 'Casa de barrio de una planta (ancho 10 × fondo 6, paredes a 3,1 m, cumbrera a 4,8). Fachada en z=0, cuerpo hacia −Z. ventanas: [x...] (base 1,4 m), puerta: x.',
  op: { ancho: 10, fondo: 6, alto: 3.1, techo: 1.7, color: '#46a9c9', tejado: '#b0452f', persianas: '#ff7a3d', puerta: -0.55, puertaColor: '#d63a4a', ventanas: [-2.9, 3.6], ventanaAncho: 1.5, base: 1.4, luces: true, farol: true, chimenea: 0.28, cortina: '#ff9ec2', luzPuntual: false },
}, (o) => {
  const p = new Pieza('casa_fachada', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, hr = o.techo;
  const yeso = tex.enlucido({ color: o.color });
  p.caja({ tam: [W, H, D], en: [0, 0, -D / 2], textura: yeso });
  // zócalo y esquinas
  p.caja({ tam: [W + 0.06, 0.38, 0.07], en: [0, 0, 0.02], color: tono(o.color, 0.62) });
  for (const s of [-1, 1]) p.caja({ tam: [0.16, H, 0.09], en: [s * (W / 2 - 0.05), 0, 0.02], color: '#f6efe0' });
  // tejado a dos aguas (cumbrera a lo largo de X)
  const alero = 0.14, vuelo = 0.35, Dt = D, Wt = W + vuelo * 2, zc = -D / 2;
  p.extrusion({ forma: [[-Dt / 2, 0], [Dt / 2, 0], [0, hr]], fondo: W, en: [0, H, zc], gira: 90, textura: yeso, funde: true });
  const fi = Math.atan2(hr, Dt / 2), media = (Dt / 2 + alero) / 2, L = (Dt / 2 + alero) / Math.cos(fi);
  const cub = tex.tejas({ color: o.tejado });
  for (const s of [1, -1]) p.caja({ tam: [Wt, 0.16, L + 0.1], centro: true, en: [0, H + hr - media * Math.tan(fi) + 0.1, zc + s * media], gira: [fi * G, s > 0 ? 0 : 180, 0], textura: cub });
  p.cilindro({ radio: 0.12, alto: Wt + 0.05, centro: true, gira: [0, 0, 90], en: [0, H + hr + 0.12, zc], lados: 8, color: tono(o.tejado, 0.75) });
  // canalón
  p.cilindro({ radio: 0.05, alto: Wt - 0.2, centro: true, gira: [0, 0, 90], en: [0, H - 0.04, alero + 0.02], lados: 8, color: '#f0ece2' });
  // chimenea
  if (o.chimenea != null) {
    const cx = W * o.chimenea;
    p.caja({ tam: [0.62, hr + 0.45, 0.62], en: [cx, H + 0.05, zc - D * 0.2], textura: tex.ladrillo({ metros: 1.1 }) });
    p.caja({ tam: [0.78, 0.12, 0.78], en: [cx, H + hr + 0.5, zc - D * 0.2], color: '#8c8478' });
  }
  // ventanas
  const wv = o.ventanaAncho, hv = 1.2, yb = o.base;
  for (const cx of o.ventanas) {
    const f = '#f8f2e4';
    p.caja({ tam: [wv + 0.2, hv + 0.2, 0.05], centro: true, en: [cx, yb + hv / 2, 0.025], color: f });
    p.caja({ tam: [wv, hv, 0.05], centro: true, en: [cx, yb + hv / 2, 0.055], ...(o.luces ? { color: '#ffe19a', emite: '#ffc45e', fuerza: 1.7, tinta: false } : { color: '#355a94' }) });
    p.caja({ tam: [0.05, hv, 0.06], centro: true, en: [cx, yb + hv / 2, 0.09], color: f });
    p.caja({ tam: [wv, 0.05, 0.06], centro: true, en: [cx, yb + hv * 0.58, 0.09], color: f });
    for (const s of [-1, 1]) {
      p.caja({ tam: [wv * 0.3, hv + 0.2, 0.05], centro: true, en: [cx + s * (wv / 2 + 0.2 + wv * 0.15), yb + hv / 2, 0.04], color: o.persianas });
      p.caja({ tam: [wv * 0.26, hv * 0.92, 0.04], centro: true, en: [cx + s * (wv * 0.37), yb + hv * 0.5, 0.11], color: o.cortina, tinta: false });
    }
    p.caja({ tam: [wv + 0.4, 0.06, 0.26], en: [cx, yb - 0.14, 0.0], color: '#cfc7b8' });
    if (o.luzPuntual) p.luz({ en: [cx, yb + hv / 2, 1.2], color: '#ffc870', fuerza: 1.0, alcance: 4.5 });
  }
  // puerta
  if (o.puerta != null) {
    const px = o.puerta, pw = 1.0, ph = 2.1;
    p.caja({ tam: [pw + 0.22, ph + 0.12, 0.05], en: [px, 0, 0.03], color: '#f8f2e4' });
    p.caja({ tam: [pw, ph, 0.07], en: [px, 0, 0.07], color: o.puertaColor });
    for (const yy of [0.2, 1.2]) p.caja({ tam: [pw * 0.66, 0.78, 0.03], en: [px, yy, 0.115], color: tono(o.puertaColor, 0.78), tinta: false });
    p.caja({ tam: [pw * 0.5, 0.2, 0.04], centro: true, en: [px, ph - 0.28, 0.12], emite: '#ffd98a', color: '#ffe19a', fuerza: 1.5, tinta: false });
    p.esfera({ radio: 0.045, en: [px + pw * 0.34, 1.02, 0.13], lados: 8, color: '#f2c230' });
    p.caja({ tam: [pw + 0.7, 0.16, 0.7], en: [px, 0, 0.35], color: '#b9b2a6' });
    if (o.farol) {
      const lx = px + 0.88;
      p.caja({ tam: [0.16, 0.26, 0.14], centro: true, en: [lx, 2.0, 0.09], color: '#2a2d38' });
      p.caja({ tam: [0.11, 0.2, 0.1], centro: true, en: [lx, 2.0, 0.12], emite: '#ffd98a', color: '#ffe19a', fuerza: 2.2, sombra: false, tinta: false });
      if (o.luzPuntual) p.luz({ en: [lx, 1.9, 0.9], color: '#ffd9a0', fuerza: 1.4, alcance: 5 });
    }
  }
  return p.fin();
});
