// Fachada de madera del Oeste con frontón falso, rótulo, porche de tablas sobre postes y ventanas.
//   ['pueblo-fachada', { en: [x, 0, z], texto: 'SALOON', color: '#c8683a' }]
// `en` = centro del pie de la fachada; el edificio se mete hacia −Z (`fondo`), el porche sale hacia +Z (2,2 m).
// La tarima del porche está a 0,3 m. `puerta`: 'batiente' (de saloon) o 'normal'. `pisos`: 1 o 2.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const tono = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map((v) => v.toString(16).padStart(2, '0')).join(''); };

registrar('pueblo-fachada', {
  mundo: 'comun',
  desc: 'Fachada del Oeste de `ancho` m con frontón falso de `alto` m, rótulo, porche y ventanas. Mira a +Z.',
  op: { ancho: 6, alto: 6.4, fondo: 6, pisos: 2, color: '#c8683a', moldura: '#f3e3c0', texto: 'SALOON', rotulo: '#7a2a1e', colorTexto: '#ffe39a', puerta: 'normal', porche: true, cristal: '#2b3f72', semilla: 1 },
}, (o) => {
  const p = new Pieza('pueblo-fachada', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto, D = o.fondo, M = o.moldura;
  const tabla = tex.tablones({ color: o.color, tablas: 7, vertical: false, metros: 1.4, semilla: o.semilla });
  const hb = o.pisos > 1 ? 5.4 : 3.8;
  p.caja({ tam: [W - 0.2, hb, D], en: [0, 0, -D / 2 - 0.1], textura: tabla });                   // cuerpo
  p.caja({ tam: [W, H, 0.22], en: [0, 0, -0.11], textura: tabla });                              // frontón falso
  p.caja({ tam: [W * 0.5, 0.55, 0.22], en: [0, H, -0.11], textura: tabla, funde: true });         // escalón del remate
  p.caja({ tam: [W + 0.3, 0.16, 0.42], en: [0, H - 0.16, -0.1], color: M });                     // cornisa
  p.caja({ tam: [W * 0.5 + 0.24, 0.14, 0.38], en: [0, H + 0.55, -0.1], color: M });
  for (const s of [-1, 1]) p.caja({ tam: [0.16, H - 0.16, 0.06], en: [s * (W / 2 - 0.08), 0, 0.02], color: M });   // pilastras
  // rótulo
  const yr = H - 1.15;
  p.caja({ tam: [W * 0.84 + 0.16, 1.06, 0.06], en: [0, yr - 0.53, 0.03], color: tono(o.rotulo, 0.6) });
  p.cartel({ texto: o.texto, tam: [W * 0.84, 0.9], en: [0, yr, 0.065], fondo: o.rotulo, colorTexto: o.colorTexto, borde: tono(o.rotulo, 0.6) });
  // ventanas
  const ventana = (cx, y0, a, h) => {
    p.caja({ tam: [a + 0.2, h + 0.2, 0.06], en: [cx, y0 - 0.1, 0.03], color: M });
    p.caja({ tam: [a, h, 0.03], en: [cx, y0, 0.065], color: o.cristal, funde: true });
    p.caja({ tam: [0.05, h, 0.04], en: [cx, y0, 0.08], color: M, funde: true });
    p.caja({ tam: [a, 0.05, 0.04], en: [cx, y0 + h * 0.5, 0.08], color: M, funde: true });
  };
  const xv = W * 0.31;
  ventana(-xv, 0.95, 1.0, 1.25); ventana(xv, 0.95, 1.0, 1.25);
  if (o.pisos > 1) for (const x of [-xv, 0, xv]) ventana(x, 3.55, 0.8, 1.05);
  // puerta
  p.caja({ tam: [1.35, 2.45, 0.06], en: [0, 0.3, 0.03], color: M });
  p.caja({ tam: [1.15, 2.3, 0.03], en: [0, 0.3, 0.065], color: '#2a1a22', funde: true });
  if (o.puerta === 'batiente') {
    for (const s of [-1, 1]) p.caja({ tam: [0.54, 0.95, 0.05], en: [s * 0.29, 1.0, 0.11], textura: tex.tablones({ color: '#e8c07a', tablas: 3, metros: 0.6 }) });
  } else {
    p.caja({ tam: [1.05, 2.2, 0.04], en: [0, 0.3, 0.08], textura: tex.tablones({ color: tono(o.color, 0.75), tablas: 4, metros: 1 }), funde: true });
    p.esfera({ radio: 0.05, en: [0.38, 1.35, 0.12], color: '#f2c230' });
  }
  if (o.porche) {
    // tarima del porche, postes y tejadillo
    p.caja({ tam: [W + 0.3, 0.3, 2.3], en: [0, 0, 1.15], textura: tex.tablones({ color: '#a8733f', tablas: 5, vertical: false, metros: 1.2, semilla: 2 }) });
    for (const s of [-1, 0, 1]) if (s || W > 7) p.caja({ tam: [0.16, 2.75, 0.16], en: [s * (W / 2 - 0.1), 0.3, 2.15], color: M });
    p.caja({ tam: [W + 0.5, 0.12, 2.55], en: [0, 3.0, 1.2], gira: [-7, 0, 0], textura: tex.tablones({ color: tono(o.color, 0.8), tablas: 6, metros: 1.3 }) });
    p.caja({ tam: [W + 0.5, 0.22, 0.08], en: [0, 2.82, 2.47], color: M });
    if (o.pisos > 1) {   // barandilla del balcón
      p.caja({ tam: [W + 0.3, 0.08, 0.08], en: [0, 3.95, 2.35], color: M });
      for (let i = 0; i <= Math.round(W / 0.5); i++) p.caja({ tam: [0.05, 0.75, 0.05], en: [-W / 2 - 0.1 + i * ((W + 0.2) / Math.round(W / 0.5)), 3.22, 2.35], color: M, funde: true });
    }
  }
  return p.fin();
});
