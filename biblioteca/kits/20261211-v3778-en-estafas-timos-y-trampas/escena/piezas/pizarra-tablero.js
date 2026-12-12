// Pizarra de tiza ENORME de aula: tablero verde oscuro con polvo de tiza, garabatos de probabilidad en los huecos, marco de
// madera y repisa con tizas y borrador. Origen: x = centro, y = 0 (suelo), z = la CARA de la pizarra (el panel queda detrás, z < 0;
// el marco sobresale 4 cm). Mira a +Z. Piezas pegadas a ella: z = 0,01-0,03 por delante.
import { Pieza, registrar, tex, texturaPropia } from '../motor/src/motor.js';
import { TIZA, trazo, marco, texto, flecha, tizaTex } from './pizarra-tiza.js';

const PX_M = 290; // píxeles por metro de la textura del tablero

registrar('pizarra_tablero', {
  mundo: 'comun',
  desc: 'Pizarra de tiza enorme de aula (7 × 3,9 m por defecto, base a y = 0,45) con garabatos de probabilidad, marco de madera y repisa con tizas. Origen en la cara de la pizarra.',
  op: { ancho: 7, alto: 4.1, y0: 0.45, color: '#18453d', marco: '#b9783c', zonas: [] },
}, (o) => {
  const p = new Pieza('pizarra_tablero');
  const W = o.ancho, H = o.alto, y0 = o.y0, yc = y0 + H / 2, E = 0.11;
  const tw = Math.round(W * PX_M), th = Math.round(H * PX_M);

  // --- paneles ---
  p.caja({ tam: [W, H, 0.06], en: [0, yc, -0.04], centro: true, color: '#12332d' });
  const sup = texturaPropia(`pz-tablero:${o.color}:${tw}`, null, [tw, th], (g, w, h, r) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#256b5d'); gr.addColorStop(0.5, o.color); gr.addColorStop(1, '#173f38');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // restos de tiza borrada: manchas largas y suaves
    for (let i = 0; i < 70; i++) {
      const x = r() * w, y = r() * h, rx = r.entre(60, 260), ry = r.entre(12, 46), a = r.entre(0.025, 0.07);
      const rg = g.createRadialGradient(x, y, 0, x, y, rx);
      rg.addColorStop(0, `rgba(230,245,240,${a})`); rg.addColorStop(1, 'rgba(230,245,240,0)');
      g.save(); g.translate(x, y); g.rotate(r.entre(-0.35, 0.35)); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = rg; g.beginPath(); g.arc(x, y, rx, 0, 7); g.fill(); g.restore();
    }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(255,255,255,${r.entre(0.01, 0.05)})`; g.fillRect(r() * w, r() * h, r.entre(1, 3), r.entre(1, 3)); }
    // viñeta de los bordes
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(0,0,0,0.20)'); v.addColorStop(0.18, 'rgba(0,0,0,0)'); v.addColorStop(0.9, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.22)');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
  }, 3);
  p.plano({ tam: [W, H], en: [0, yc, 0.002], textura: sup, sombra: false, tinta: false });

  // --- garabatos de tiza (en los huecos que dejan los elementos de la historia) ---
  const zonas = o.zonas;
  const libre = (x0, y0_, x1, y1) => !zonas.some(([a, b, c, d]) => x0 < c && x1 > a && y0_ < d && y1 > b);
  const dib = tizaTex(`doodles:${tw}:${JSON.stringify(zonas)}`, [tw, th], (g, w, h, r) => {
    const X = (x) => (x + W / 2) * PX_M, Y = (y) => (y0 + H - y) * PX_M;
    g.globalAlpha = 0.62;
    const pon = (x0, y0_, x1, y1, fn) => { if (libre(x0, y0_, x1, y1)) fn(); };
    // fórmulas y palabras sueltas
    const textos = [
      ['P(ganar) = 1/6', -3.3, 3.12, 0.2, TIZA.blanca], ['E = Σ x · p(x)', -3.3, 2.78, 0.2, TIZA.celeste], ['n → ∞', -3.35, 2.42, 0.26, TIZA.amarilla],
      ['p + q = 1', -3.25, 2.1, 0.19, TIZA.rosa], ['promedio', -3.3, 4.12, 0.22, TIZA.verde],
      ['1/2', 0.9, 1.72, 0.22, TIZA.blanca], ['n = 100 000', 0.72, 3.02, 0.17, TIZA.amarilla], ['σ²', 2.4, 4.1, 0.26, TIZA.celeste], ['÷ 100 000', 2.2, 1.9, 0.18, TIZA.rosa],
    ];
    for (const [t, x, y, tam, c] of textos) pon(x - 0.1, y - tam, x + tam * t.length * 0.5, y + tam, () => texto(g, t, X(x), Y(y), tam * PX_M, c, { align: 'left', contorno: 0.04 }));
    // campana de Gauss
    pon(-3.4, 1.82, -2.45, 2.0 + 0.0, () => {});
    pon(-2.55, 0.5, -1.3, 1.25, () => {
      const bx = X(-1.9), by = Y(0.62), ancho = 1.05 * PX_M, alto = 0.55 * PX_M, pts = [];
      for (let i = -20; i <= 20; i++) { const u = i / 10; pts.push([bx + u * ancho * 0.5, by - Math.exp(-u * u * 1.1) * alto]); }
      trazo(g, pts, TIZA.celeste, 5, r); trazo(g, [[bx - ancho * 0.62, by], [bx + ancho * 0.62, by]], TIZA.blanca, 4, r);
      trazo(g, [[bx, by], [bx, by - alto]], TIZA.blanca, 3, r);
    });
    // rayas de conteo
    pon(-3.45, 3.3, -2.7, 3.55, () => {
      for (let k = 0; k < 3; k++) { const x0 = X(-3.38) + k * 0.2 * PX_M; for (let i = 0; i < 4; i++) trazo(g, [[x0 + i * 10, Y(3.5)], [x0 + i * 10 + 1, Y(3.34)]], TIZA.blanca, 4, r); trazo(g, [[x0 - 8, Y(3.36)], [x0 + 38, Y(3.46)]], TIZA.rosa, 4, r); }
    });
    // un dado
    pon(2.35, 3.75, 3.45, 4.3, () => {
      const cx = X(2.85), cy = Y(4.0), s = 0.26 * PX_M;
      marco(g, cx - s, cy - s, s * 2, s * 2, 8, TIZA.blanca, 5, r);
      for (const [dx, dy] of [[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]]) { g.fillStyle = TIZA.amarilla; g.beginPath(); g.arc(cx + dx * s, cy + dy * s, 6, 0, 7); g.fill(); }
    });
    // puntitos de «muestra»
    pon(-0.4, 0.5, 2.2, 0.62, () => { for (let i = 0; i < 40; i++) { g.fillStyle = i % 5 ? 'rgba(255,255,255,0.6)' : TIZA.amarilla; g.beginPath(); g.arc(X(-0.4 + i * 0.065), Y(0.56), 3, 0, 7); g.fill(); } });
  }, 5);
  p.plano({ tam: [W, H], en: [0, yc, 0.006], textura: dib, alfa: 0.15, emite: true, fuerza: 0.9, tinta: false, sombra: false });

  // --- marco de madera ---
  const mad = tex.madera({ color: o.marco });
  p.caja({ tam: [W + 2 * E, E, 0.1], en: [0, y0 + H + E / 2, -0.01], centro: true, textura: mad });
  p.caja({ tam: [W + 2 * E, E, 0.1], en: [0, y0 - E / 2, -0.01], centro: true, textura: mad });
  for (const s of [-1, 1]) p.caja({ tam: [E, H, 0.1], en: [s * (W / 2 + E / 2), yc, -0.01], centro: true, textura: mad });

  // --- repisa con tizas y borrador ---
  p.caja({ tam: [W + 0.2, 0.05, 0.2], en: [0, y0 - E - 0.05, 0.05], textura: mad });
  p.caja({ tam: [W + 0.2, 0.05, 0.03], en: [0, y0 - E - 0.0, 0.14], textura: tex.madera({ color: '#9a6030' }) });
  const tizas = [[-1.6, TIZA.blanca], [-1.5, TIZA.amarilla], [-1.41, TIZA.rosa], [1.9, TIZA.celeste], [2.0, TIZA.blanca], [2.12, TIZA.verde]];
  tizas.forEach(([x, c], i) => p.cilindro({ radio: 0.012, alto: 0.1, lados: 6, en: [x, y0 - E + 0.0, 0.1 + (i % 2) * 0.03], gira: [90, 0, 6 + i * 11], color: c, centro: true }));
  p.caja({ tam: [0.22, 0.06, 0.1], en: [-2.4, y0 - E, 0.1], color: '#2a2530' });
  p.caja({ tam: [0.22, 0.03, 0.1], en: [-2.4, y0 - E + 0.06, 0.1], color: '#e6d9a8' });
  p.caja({ tam: [0.22, 0.06, 0.1], en: [-2.75, y0 - E, 0.1], color: '#2a2530' });
  p.caja({ tam: [0.22, 0.03, 0.1], en: [-2.75, y0 - E + 0.06, 0.1], color: '#e6d9a8' });
  return p.fin();
});
