// Pieza del plató secreta: sello de lacre dorado gigante con corona en relieve, colgado de una cadena (Londres, 1925, fábula).
// El ORIGEN es el centro del disco (la marca `sello` va en [0, 2.7, -1.5]); la cadena sube `cadena` m hasta el techo.
// Mira a +Z. partes.pendulo: pivote en el gancho del techo (y = radio + cadena); se mece sola con `anima` (función pura de t)
// y lleva el disco, la cadena y una luz dorada suave que respira. rotation.z / rotation.x de la parte la inclinan a mano.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('secreta_sello', {
  mundo: 'comun',
  desc: 'Sello de lacre dorado de 1,6 m con corona en relieve, colgado de una cadena de eslabones. partes.pendulo se mece solo y brilla.',
  op: { radio: 0.8, cadena: 2.2, oro: '#f2b82b', oroOscuro: '#9a5410', lacre: '#c0701a', mece: 0.07, luz: true, fuerza: 1.0 },
}, (o) => {
  const p = new Pieza('secreta_sello');
  const R = o.radio, top = R + o.cadena;
  const pend = p.parte('pendulo', { en: [0, top, 0] });
  // todo lo que cuelga se dibuja con el origen del disco: se resta `top` en Y
  const Y = (y) => y - top;

  // ---- el disco: borde de lacre abultado, cara interior más clara, aro de perlas, corona ----
  pend.cilindro({ radio: R, alto: 0.2, lados: 28, gira: [90, 0, 0], en: [0, Y(0), 0], centro: true, color: o.oroOscuro });
  pend.cilindro({ radio: R * 0.93, alto: 0.24, lados: 28, gira: [90, 0, 0], en: [0, Y(0), 0.0], centro: true, color: o.lacre, emite: '#c07a18', fuerza: 0.3 });
  pend.cilindro({ radio: R * 0.78, alto: 0.04, lados: 28, gira: [90, 0, 0], en: [0, Y(0), 0.13], centro: true, color: o.oro, emite: '#e8a021', fuerza: 0.55 });
  pend.cilindro({ radio: R * 0.6, alto: 0.03, lados: 28, gira: [90, 0, 0], en: [0, Y(0), 0.16], centro: true, color: '#8a3f0c', emite: '#a04a10', fuerza: 0.25 });
  // perlas alrededor del aro
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, r = R * 0.86;
    pend.esfera({ radio: 0.045, en: [Math.cos(a) * r, Y(Math.sin(a) * r), 0.14], color: '#ffe27a', emite: '#ffd24a', fuerza: 1.1, tinta: false });
  }
  // gotas de lacre derramadas por el borde (rompen el círculo)
  for (const [a, rr, s] of [[-1.25, 1.02, 0.14], [-1.75, 1.0, 0.1], [0.4, 1.0, 0.09], [2.6, 1.0, 0.11], [3.55, 1.01, 0.08]]) {
    pend.esfera({ radio: s, achata: 0.7, en: [Math.cos(a) * R * rr, Y(Math.sin(a) * R * rr), 0.0], color: o.oroOscuro });
  }

  // ---- corona en relieve (silueta de 5 puntas con bolitas) ----
  const base = -0.28, h = 0.62, w = 0.42;
  const corona = [[-w, base], [-w, base + h * 0.55], [-w * 0.55, base + h * 0.3], [-w * 0.5, base + h * 0.85], [-w * 0.18, base + h * 0.45],
    [0, base + h], [w * 0.18, base + h * 0.45], [w * 0.5, base + h * 0.85], [w * 0.55, base + h * 0.3], [w, base + h * 0.55], [w, base]];
  pend.extrusion({ forma: corona, fondo: 0.06, en: [0, Y(0), 0.2], color: '#ffe27a', emite: '#ffd24a', fuerza: 1.05, bisel: 0.012 });
  pend.caja({ tam: [w * 2.1, 0.12, 0.07], en: [0, Y(base - 0.1), 0.2], color: '#d4891e', emite: '#ffb52a', fuerza: 0.8 });
  for (const [x, y] of [[-w * 0.5, base + h * 0.85], [0, base + h], [w * 0.5, base + h * 0.85]]) {
    pend.esfera({ radio: 0.055, en: [x, Y(y + 0.06), 0.22], color: '#ff4d6a', emite: '#ff3a58', fuerza: 1.6, tinta: false });
  }
  for (const x of [-w * 0.6, 0, w * 0.6]) pend.esfera({ radio: 0.035, en: [x, Y(base - 0.1), 0.25], color: '#7ad8ff', emite: '#58c8ff', fuerza: 1.2, tinta: false });
  // laureles a los lados de la corona
  for (const sg of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.62 + i * 0.1), x = sg * Math.cos(a) * R * 0.5 * -1, y = Math.sin(a) * R * 0.5 - 0.35;
      pend.esfera({ radio: 0.05, achata: 0.6, en: [x, Y(y - 0.15), 0.19], color: '#ffd24a', emite: '#ffc02a', fuerza: 0.9, tinta: false });
    }
  }

  // ---- argolla del disco y cadena de eslabones ----
  const eslabon = (y, girado) => {
    const aro = [];
    const n = 10, a = 0.045, b = 0.09, hole = [];
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; aro.push([Math.cos(t) * a * 1.5, Math.sin(t) * b * 1.35]); hole.push([Math.cos(t) * a * 0.62, Math.sin(t) * b * 0.8]); }
    pend.extrusion({ forma: aro, agujeros: [hole], fondo: 0.05, en: [0, Y(y), 0], gira: [0, girado ? 90 : 0, 0], color: '#d9a634', emite: '#ffb52a', fuerza: 0.45 });
  };
  const n = Math.floor((o.cadena - 0.05) / 0.15);
  for (let i = 0; i < n; i++) eslabon(R + 0.1 + i * 0.15, i % 2 === 1);
  pend.cilindro({ radio: 0.07, alto: 0.16, lados: 10, en: [0, Y(R - 0.04), 0], color: o.oroOscuro });
  pend.cilindro({ radio: 0.12, radio2: 0.04, alto: 0.12, lados: 10, en: [0, Y(top - 0.12), 0], color: o.oroOscuro });
  pend.esfera({ radio: 0.07, en: [0, Y(top), 0], color: '#6a5a4a' });

  // ---- el brillo suave ----
  let luzBrillo = null;
  if (o.luz) luzBrillo = pend.luz({ en: [0, Y(0), 0.9], color: '#ffc457', fuerza: o.fuerza, alcance: 6.5 });

  p.anima((t, g) => {
    const pe = g.userData.partes.pendulo;
    if (!pe) return;
    pe.rotation.z = o.mece * Math.sin(t * 1.35);
    pe.rotation.x = o.mece * 0.35 * Math.sin(t * 0.97 + 1.3);
    pe.rotation.y = 0.12 * Math.sin(t * 0.7);
    if (luzBrillo) luzBrillo.intensity *= 0.88 + 0.12 * Math.sin(t * 2.6);
  });
  const g = p.fin();
  return g;
});
