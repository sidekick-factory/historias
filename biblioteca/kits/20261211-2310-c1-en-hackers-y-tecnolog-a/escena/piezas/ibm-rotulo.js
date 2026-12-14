// Piezas del plató ibm: rótulo colgado del techo y bandas pintadas en el suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('ibm_colgante', {
  mundo: 'actual',
  desc: 'Cartel grande colgado de dos cadenas (el origen es el CENTRO del letrero; las cadenas suben `cuelga` m). Mira a +Z.',
  op: { texto: 'EVERY 24 DAYS', ancho: 3.8, alto: 1.1, cuelga: 2.2, fondo: '#f2c230', colorTexto: '#13203f', borde: '#13203f' },
}, (o) => {
  const p = new Pieza('ibm_colgante');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W + 0.14, H + 0.14, 0.08], en: [0, 0, -0.05], centro: true, color: '#2b2f3c' });
  p.cartel({ texto: o.texto, tam: [W, H], en: [0, 0, 0.0], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde });
  return p.fin();
});

registrar('ibm_cadenas', {
  mundo: 'actual',
  desc: 'Par de cadenas que cuelgan de un punto del techo (el origen es el CENTRO del letrero que sostienen; suben `cuelga` m).',
  op: { ancho: 3.8, alto: 1.1, cuelga: 4.4 },
}, (o) => {
  const p = new Pieza('ibm_cadenas');
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.04, o.cuelga, 0.04], en: [s * (o.ancho / 2 - 0.2), o.alto / 2 + 0.07, -0.05], color: '#4a4f60' });
    p.caja({ tam: [0.16, 0.06, 0.16], en: [s * (o.ancho / 2 - 0.2), o.alto / 2 + 0.07 + o.cuelga, -0.05], color: '#2b2f3c' });
  }
  return p.fin();
});

registrar('ibm_friso', {
  mundo: 'actual',
  desc: 'Franja de color pintada en una pared (trasera en z=0, origen en el centro de la franja, 1 cm de grosor).',
  op: { largo: 8, alto: 0.4, color: '#1f57c9' },
}, (o) => {
  const p = new Pieza('ibm_friso', { tinta: 'suelo' });
  p.plano({ tam: [o.largo, o.alto], en: [0, 0, 0.01], color: o.color, sombra: false });
  return p.fin();
});

registrar('ibm_pilar', {
  mundo: 'actual',
  desc: 'Pilar de acero de nave pegado a una pared (espalda en z=0): fuste azul con franjas de aviso amarillas y negras a pie.',
  op: { alto: 6.5, ancho: 0.4, color: '#1f57c9' },
}, (o) => {
  const p = new Pieza('ibm_pilar');
  p.caja({ tam: [o.ancho, o.alto, 0.3], en: [0, 0, 0.15], color: o.color });
  p.caja({ tam: [o.ancho + 0.04, 1.0, 0.34], en: [0, 0, 0.15], color: '#f2c230' });
  for (let i = 0; i < 4; i++) p.caja({ tam: [0.1, 0.3, 0.36], en: [-0.15 + i * 0.1, 0.05 + (i % 2) * 0.35, 0.15], color: '#1d1f2b', sombra: false });
  return p.fin();
});

registrar('ibm_banda', {
  mundo: 'actual',
  desc: 'Banda pintada en el suelo (amarilla con rayas negras de peligro si `rayas`), pegada a 1,5 cm. `largo` a lo largo de X.',
  op: { largo: 6, ancho: 0.2, color: '#f2c230', rayas: false },
}, (o) => {
  const p = new Pieza('ibm_banda', { tinta: 'suelo' });
  p.plano({ tam: [o.largo, o.ancho], en: [0, 0.015, 0], suelo: true, color: o.color, sombra: false });
  if (o.rayas) {
    const n = Math.floor(o.largo / (o.ancho * 1.4));
    for (let i = 0; i < n; i++) p.plano({ tam: [o.ancho * 0.55, o.ancho], en: [-o.largo / 2 + (i + 0.5) * o.largo / n, 0.018, 0], suelo: true, color: '#1d1f2b', sombra: false });
  }
  return p.fin();
});
