// Revestimiento de madera de un despacho (plató washington): dado de paneles con zócalo y cornisa en las tres paredes de una sala
// de `ancho` × `fondo` × `alto`, más moldura de corona bajo el techo. Se pone en el origen de la sala (`en: [0,0,0]`).
// Los paneles van pegados a la pared (1 cm por delante). `hueco`: tramo de la pared del fondo [x0, x1] que se deja liso
// (la ventana), para que los paneles no la tapen.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('washington_paneles', {
  mundo: 'comun',
  desc: 'Paneles de madera (dado de 0,95 m con zócalo, listón y cornisa de corona) para las tres paredes de una sala. Opciones: ancho, fondo, alto, color, hueco: [x0, x1] liso en el fondo.',
  op: { ancho: 8, fondo: 6.5, alto: 3.4, color: '#7a4220', dado: 0.95, hueco: null, techo: '#ffe9b8' },
}, (o) => {
  const p = new Pieza('washington_paneles');
  const W = o.ancho, D = o.fondo, H = o.alto, c = o.color, mad = tex.madera({ color: c });
  const osc = tono(c, 0.72), cla = tono(c, 1.16);
  // una pared: eje u a lo largo (de u0 a u1), n = hacia dentro; `pos(u, y, d)` da el punto del mundo
  const pared = (u0, u1, pos, giro, huecos = []) => {
    const largo = u1 - u0;
    const libre = (a, b) => !huecos.some(([h0, h1]) => b > h0 - 0.02 && a < h1 + 0.02);
    // zócalo, listón y cornisa
    p.caja({ tam: [largo, 0.16, 0.06], en: pos((u0 + u1) / 2, 0, 0.03), gira: giro, color: osc });
    p.caja({ tam: [largo, 0.07, 0.09], en: pos((u0 + u1) / 2, o.dado, 0.045), gira: giro, color: cla, funde: false });
    p.caja({ tam: [largo, 0.05, 0.05], en: pos((u0 + u1) / 2, o.dado - 0.07, 0.03), gira: giro, color: osc, funde: true });
    p.caja({ tam: [largo, 0.2, 0.12], en: pos((u0 + u1) / 2, H - 0.2, 0.06), gira: giro, color: cla });
    p.caja({ tam: [largo, 0.09, 0.2], en: pos((u0 + u1) / 2, H - 0.09, 0.1), gira: giro, color: osc, funde: true });
    // paneles hundidos
    const n = Math.max(1, Math.round(largo / 1.0)), w = largo / n;
    for (let i = 0; i < n; i++) {
      const a = u0 + i * w + 0.1, b = u0 + (i + 1) * w - 0.1;
      if (!libre(a, b)) continue;
      const uc = (a + b) / 2, ww = b - a, y0 = 0.22, hh = o.dado - 0.34;
      p.caja({ tam: [ww, hh, 0.02], en: pos(uc, y0, 0.01), gira: giro, textura: mad, tinte: '#ffffff' });
      // marco de listones sobre el panel
      const m = 0.055;
      p.caja({ tam: [ww, m, 0.045], en: pos(uc, y0 + hh - m, 0.0225), gira: giro, color: cla, funde: true });
      p.caja({ tam: [ww, m, 0.045], en: pos(uc, y0, 0.0225), gira: giro, color: cla, funde: true });
      for (const s of [-1, 1]) p.caja({ tam: [m, hh, 0.045], en: pos(uc + s * (ww / 2 - m / 2), y0, 0.0225), gira: giro, color: cla, funde: true });
    }
  };
  // vigas del techo
  for (let k = 0; k < 7; k++) {
    const z = -D / 2 + 0.9 + k * 1.45;
    p.caja({ tam: [W, 0.2, 0.26], en: [0, H - 0.2, z], color: tono(c, 1.05), emite: tono(c, 0.9), fuerza: 0.5, funde: k > 0, sombra: false });
    p.caja({ tam: [W, 0.05, 0.34], en: [0, H - 0.25, z], color: cla, emite: tono(c, 1.0), fuerza: 0.5, funde: true, sombra: false });
  }
  // fondo (z = −D/2, dentro +Z), izquierda (x = −W/2, dentro +X), derecha (x = W/2, dentro −X)
  pared(-W / 2, W / 2, (u, y, d) => [u, y, -D / 2 + 0.01 + d], 0, o.hueco ? [o.hueco] : []);
  pared(-D / 2, D / 2, (u, y, d) => [-W / 2 + 0.01 + d, y, u], 90);
  pared(-D / 2, D / 2, (u, y, d) => [W / 2 - 0.01 - d, y, u], -90);
  return p.fin();
});

// Prolongación de suelo y techo hacia la cámara (la sala no tiene pared de frente): sin ella, en los planos abiertos asoma el
// cielo por abajo y por arriba. Va sin tinta de borde (como el suelo de la sala).
registrar('washington_prolonga', {
  mundo: 'comun',
  desc: 'Suelo de tablones y techo que continúan una sala hacia +Z (más allá de su pared de frente ausente), para planos abiertos. Opciones: ancho, alto, desde (z donde empieza), largo, suelo, techo.',
  op: { ancho: 8.5, alto: 3.4, desde: 3.5, largo: 12, suelo: '#b0702e', techo: '#ffe9b8' },
}, (o) => {
  const p = new Pieza('washington_prolonga', { tinta: 'suelo' });
  const zc = o.desde + o.largo / 2;
  p.plano({ suelo: true, tam: [o.ancho, o.largo], en: [0, 0, zc], textura: tex.tablones({ color: o.suelo }), sombra: false });
  p.plano({ suelo: true, tam: [o.ancho, o.largo + 7.2], en: [0, o.alto, -3.7 + (o.largo + 7.2) / 2], gira: [180, 0, 0], color: o.techo, emite: '#ffd890', fuerza: 0.5, sombra: false });
  return p.fin();
});
