// Pieza del plató «ciudad»: el ariete de asedio. Bastidor de madera con ruedas y techo de pieles; el tronco cuelga de
// cadenas y apunta a −Z (la cabeza de hierro al frente). Parte `tronco` (pivote en la viga, rotation.x > 0 = hacia delante).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('ciudad_ariete', { mundo: 'medieval', desc: 'Ariete de asedio (4,6 m de largo, 2,9 de alto): bastidor con ruedas y techo de pieles; partes.tronco se balancea en rotation.x (positivo = golpea hacia −Z). Anima solo un vaivén (`vaiven` rad, `periodo` s; `vaiven: 0` lo deja quieto).', op: { madera: '#a8683a', pieles: '#c8542a', hierro: '#5d6275', vaiven: 0.3, periodo: 2.2, fase: 0 } }, (o) => {
  const p = new Pieza('ciudad_ariete');
  const m = o.madera, W = 2.1, L = 3.4, H = 2.45, Y0 = 0.45;
  // vigas bajas, montantes y vigas altas
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.2, 0.2, L], en: [sx * W / 2, Y0, 0], color: tono(m, 0.85) });
    p.caja({ tam: [0.18, 0.18, L], en: [sx * W / 2, H - 0.18, 0], color: tono(m, 0.95) });
    for (const sz of [-1, 1]) p.caja({ tam: [0.2, H - Y0, 0.2], en: [sx * W / 2, Y0, sz * (L / 2 - 0.1)], color: m });
    // tornapuntas
    for (const sz of [-1, 1]) p.caja({ tam: [0.1, 1.1, 0.1], en: [sx * W / 2, Y0 + 0.2, sz * (L / 2 - 0.75)], gira: [sz * 40, 0, 0], color: tono(m, 0.75) });
    // ruedas
    for (const sz of [-1, 1]) {
      const x = sx * (W / 2 + 0.22), z = sz * (L / 2 - 0.35);
      p.cilindro({ radio: 0.48, alto: 0.2, en: [x, 0.48, z], gira: [0, 0, 90], centro: true, lados: 14, color: tono(m, 0.62) });
      p.cilindro({ radio: 0.14, alto: 0.26, en: [x + sx * 0.04, 0.48, z], gira: [0, 0, 90], centro: true, lados: 8, color: o.hierro });
      p.caja({ tam: [0.22, 0.12, 0.95], en: [x, 0.48, z], centro: true, color: tono(m, 0.5) });
    }
  }
  // travesaño del pivote y vigas de cabeza
  p.caja({ tam: [W + 0.3, 0.2, 0.22], en: [0, H - 0.2, 0], color: tono(m, 1.05) });
  for (const sz of [-1, 1]) p.caja({ tam: [W, 0.16, 0.16], en: [0, Y0 + 0.1, sz * (L / 2 - 0.1)], color: tono(m, 0.8) });
  // techo de pieles a dos aguas con faldones laterales
  const piel = tex.tela({ color: o.pieles });
  p.tejado({ tam: [W + 0.8, 0.8, L + 0.5], en: [0, H - 0.02, 0], textura: piel });
  for (const sx of [-1, 1]) p.caja({ tam: [0.07, 0.75, L * 0.9], en: [sx * (W / 2 + 0.06), H - 0.85, 0], color: tono(o.pieles, 0.82) });
  p.caja({ tam: [0.14, 0.14, L + 0.7], en: [0, H + 0.76, 0], color: tono(m, 0.7) });
  // tronco colgado
  const tr = p.parte('tronco', { en: [0, H - 0.3, 0] });
  const yc = -1.5;   // centro del tronco bajo el pivote (queda a ~0,65 m del suelo)
  tr.cilindro({ radio: 0.26, alto: 4.2, en: [0, yc, -0.25], gira: [90, 0, 0], centro: true, lados: 12, textura: tex.madera({ color: '#b27a44' }) });
  tr.cilindro({ radio: 0.33, alto: 0.7, radio2: 0.26, en: [0, yc, -2.55], gira: [-90, 0, 0], centro: true, lados: 12, color: o.hierro });   // cabeza de hierro
  tr.esfera({ radio: 0.3, en: [0, yc, -2.95], lados: 10, achata: 0.75, color: tono(o.hierro, 1.18) });
  for (const z of [-1.7, -0.3, 1.0]) tr.cilindro({ radio: 0.285, alto: 0.1, en: [0, yc, z], gira: [90, 0, 0], centro: true, lados: 12, color: o.hierro });   // aros
  for (const sz of [-0.9, 0.7]) for (const sx of [-0.42, 0.42]) tr.tubo({ puntos: [[sx, 0, sz], [sx * 0.7, yc + 0.15, sz]], radio: 0.035, lados: 5, curva: false, color: '#2b2e38' });   // cadenas
  p.anima((t, g) => { g.userData.partes.tronco.rotation.x = o.vaiven * Math.sin(((t / o.periodo) + o.fase) * Math.PI * 2); });
  return p.fin();
});
