// Casa de madera de pueblo de Ohio hacia 1900: tablas pintadas, hastial al frente, porche con barandilla, chimenea de ladrillo.
// Fachada en z = 0 (el cuerpo va hacia -Z), mira a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono, mezclaColor } = util;

registrar('pueblo_casa', {
  mundo: 'comun',
  desc: 'Casa de madera de pueblo de Ohio (1900): hastial al frente, porche con barandilla, ventanas con postigos, chimenea. Fachada en z=0, mira a +Z.',
  op: { ancho: 5.6, fondo: 6, pisos: 2, alto: 2.8, color: '#e8b84a', adorno: '#fbf3df', postigos: '#2f6f5e', tejado: '#8a3b34', porche: true, chimenea: true, semilla: 1 },
}, (o) => {
  const p = new Pieza('pueblo_casa', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, F = o.fondo, P = o.alto, H = o.pisos * P;
  const tablas = tex.tablones({ color: o.color, junta: tono(o.color, 0.62), tablas: 9, vertical: false, metros: 1.6, semilla: o.semilla });
  const ladrillo = tex.ladrillo({ color: '#b5543a', junta: '#e0cdb2', metros: 1.4 });
  const cris = '#3b5a8f';

  p.caja({ tam: [W + 0.2, 0.5, F + 0.2], en: [0, 0, -F / 2], color: '#9d978d' });                       // cimiento
  p.caja({ tam: [W, H, F], en: [0, 0.3, -F / 2], textura: tablas });
  for (const s of [-1, 1]) p.caja({ tam: [0.2, H, 0.2], en: [s * (W / 2 - 0.05), 0.3, 0.02], color: o.adorno });   // esquineros
  p.caja({ tam: [W + 0.1, 0.18, 0.22], en: [0, 0.3 + P - 0.05, 0.03], color: o.adorno });
  // hastial
  const hf = W * 0.42;
  p.tejado({ tam: [W, hf, F], en: [0, H + 0.3, -F / 2], textura: tablas });
  const a = W / 2, largo = Math.hypot(a, hf) + 0.55, ang = Math.atan2(hf, a) * 180 / Math.PI;
  for (const s of [-1, 1]) p.caja({ tam: [largo, 0.14, F + 0.7], en: [s * (a / 2 + 0.05), H + 0.3 + hf / 2 + 0.02, -F / 2 + 0.2], gira: [0, 0, -s * ang], color: o.tejado });
  p.cilindro({ radio: 0.38, alto: 0.1, lados: 16, en: [0, H + 0.3 + hf * 0.42, 0.0], gira: [90, 0, 0], color: o.adorno });   // óculo
  p.cilindro({ radio: 0.26, alto: 0.1, lados: 16, en: [0, H + 0.3 + hf * 0.42, 0.04], gira: [90, 0, 0], color: cris, funde: true });
  // chimenea
  if (o.chimenea) {
    p.caja({ tam: [0.8, hf + 1.3, 0.8], en: [-W * 0.28, H + 0.3 - 0.2, -F * 0.62], textura: ladrillo });
    p.caja({ tam: [1.0, 0.16, 1.0], en: [-W * 0.28, H + 0.3 + hf + 1.1, -F * 0.62], color: '#8f8a80' });
  }
  const ventana = (x, y, w = 0.9, h = 1.5) => {
    p.caja({ tam: [w + 0.3, h + 0.3, 0.1], en: [x, y - 0.15, 0.02], color: o.adorno });
    p.caja({ tam: [w, h, 0.1], en: [x, y, 0.07], color: cris });
    p.caja({ tam: [w, 0.05, 0.05], en: [x, y + h / 2, 0.12], color: o.adorno, funde: true });
    p.caja({ tam: [0.05, h, 0.05], en: [x, y, 0.12], color: o.adorno, funde: true });
    for (const s of [-1, 1]) p.caja({ tam: [0.32, h, 0.06], en: [x + s * (w / 2 + 0.31), y, 0.05], color: o.postigos });
    p.caja({ tam: [w + 0.5, 0.1, 0.22], en: [x, y - 0.18, 0.1], color: o.adorno });
  };
  // fachada: puerta a un lado, ventanas
  const px = -W * 0.18;
  p.caja({ tam: [1.2, 2.3, 0.1], en: [px, 0.5, 0.02], color: o.adorno });
  p.caja({ tam: [0.95, 2.1, 0.1], en: [px, 0.5, 0.07], textura: tex.tablones({ color: tono(o.postigos, 0.8), tablas: 3, metros: 1.2 }) });
  p.esfera({ radio: 0.05, en: [px + 0.32, 1.5, 0.14], color: '#f2c230' });
  for (let k = 0; k < o.pisos; k++) {
    const y = 0.3 + k * P + (k === 0 ? 0.9 : 0.7);
    if (k === 0) ventana(W * 0.27, y); else { ventana(-W * 0.27, y); ventana(W * 0.27, y); }
  }
  if (o.pisos > 1) ventana(0, 0.3 + P + 0.7, 0.7, 1.4);
  // porche
  if (o.porche) {
    const pw = W + 0.5, pd = 1.9, ph = P - 0.1;
    p.caja({ tam: [pw, 0.35, pd], en: [0, 0, pd / 2], color: '#b79468' });
    p.caja({ tam: [pw + 0.2, 0.12, pd + 0.3], en: [0, 0.35 + ph, pd / 2 + 0.05], color: o.tejado });
    p.caja({ tam: [pw + 0.3, 0.2, 0.2], en: [0, 0.35 + ph - 0.2, pd], color: o.adorno });
    for (const x of [-pw / 2 + 0.15, pw / 2 - 0.15, px - 0.9, px + 0.9].filter((v, i, arr) => arr.indexOf(v) === i)) {
      p.caja({ tam: [0.16, ph - 0.2, 0.16], en: [x, 0.35, pd - 0.12], color: o.adorno });
    }
    for (const x of [-pw / 2 + 0.15, pw / 2 - 0.15]) p.caja({ tam: [0.1, 0.12, 0.1], en: [x, 0.35 + ph - 0.34, pd - 0.12], color: o.adorno });
    const nb = Math.round(pw / 0.28);
    for (let i = 0; i < nb; i++) {
      const x = -pw / 2 + 0.2 + (i / (nb - 1)) * (pw - 0.4);
      if (Math.abs(x - px) < 0.95) continue;
      p.caja({ tam: [0.05, 0.75, 0.05], en: [x, 0.4, pd - 0.12], color: o.adorno, funde: true });
    }
    for (const dz of [0, 1]) void dz;
    p.caja({ tam: [pw - 0.3, 0.07, 0.07], en: [0, 1.15, pd - 0.12], color: o.adorno, funde: true });
    p.caja({ tam: [1.4, 0.18, 0.5], en: [px, 0, pd + 0.25], color: '#9d978d' });
  }
  return p.fin();
});
