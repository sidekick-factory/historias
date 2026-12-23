// Pieza «muelle_caricatura»: cartel grande (1,1 × 1,5 m) con la caricatura del jefe al estilo de los periódicos de 1870:
// cabeza enorme y redonda, barba corta, chistera, alfiler de diamante que brilla y un saco de monedas con «$».
// Origen = centro del borde inferior del cartel (con un palo de 0,4 m por debajo para sujetarlo). Mira a +Z.
// `caballete: true` lo deja de pie por sí solo (patas por detrás y el cartel sube 0,35 m); `escala` lo encoge para llevarlo en la mano.
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

const TINTA = '#0d0a12';

function dibujo() {
  return texturaPropia('muelle:caricatura:v1', null, [704, 960], (g, w, h, r) => {
    // papel de periódico, con motas
    g.fillStyle = '#f4e8c4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(130,90,40,${r() * 0.06})`; g.fillRect(r() * w, r() * h, 2 + r() * 10, 2 + r() * 10); }
    // trama de puntos en el fondo (tinta de imprenta)
    g.fillStyle = 'rgba(214,32,63,0.16)';
    for (let y = 30; y < h - 120; y += 22) for (let x = 30 + ((y / 22) % 2) * 11; x < w - 20; x += 22) { g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill(); }
    g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = TINTA;

    const blob = (cx, cy, rx, ry, jit = 5, n = 36) => {
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2, k = 1 + Math.sin(a * 3 + 1.3) * jit / 100 + Math.sin(a * 5) * jit / 160;
        const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.closePath();
    };
    const rellena = (color, lw = 12) => { g.fillStyle = color; g.fill(); g.lineWidth = lw; g.stroke(); };

    // --- cuerpo: levita carmesí, chaleco dorado, camisa, corbata ---
    g.beginPath(); g.moveTo(120, 880); g.quadraticCurveTo(150, 700, 270, 660); g.lineTo(434, 660); g.quadraticCurveTo(554, 700, 584, 880); g.closePath();
    rellena('#c9304a', 13);
    g.beginPath(); g.moveTo(290, 662); g.lineTo(352, 880); g.lineTo(414, 662); g.closePath(); rellena('#f2c230', 10);       // chaleco
    g.beginPath(); g.moveTo(318, 662); g.lineTo(352, 760); g.lineTo(386, 662); g.closePath(); rellena('#fffaf0', 8);       // camisa
    g.beginPath(); g.moveTo(342, 690); g.lineTo(362, 690); g.lineTo(370, 760); g.lineTo(352, 778); g.lineTo(334, 760); g.closePath(); rellena('#2456c8', 8);   // corbata
    g.fillStyle = '#f2c230'; for (const y of [810, 840, 870]) { g.beginPath(); g.arc(352, y, 8, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); }
    // solapas
    g.lineWidth = 11; g.beginPath(); g.moveTo(270, 662); g.lineTo(330, 790); g.moveTo(434, 662); g.lineTo(374, 790); g.stroke();

    // --- cabeza ---
    blob(172, 478, 34, 46, 4, 20); rellena('#f1b98d', 10);      // orejas
    blob(532, 478, 34, 46, 4, 20); rellena('#f1b98d', 10);
    blob(352, 470, 202, 206, 3); rellena('#f6c9a0', 14);
    // sombreado de imprenta (rayitas) en el lado derecho de la cara
    g.save(); blob(352, 470, 196, 200, 3); g.clip(); g.strokeStyle = 'rgba(150,70,40,0.5)'; g.lineWidth = 3;
    for (let i = -400; i < 400; i += 14) { g.beginPath(); g.moveTo(480 + i, 280); g.lineTo(380 + i, 690); g.stroke(); }
    g.restore(); g.strokeStyle = TINTA;
    // mofletes
    g.fillStyle = 'rgba(235,90,90,0.55)'; for (const x of [236, 468]) { g.beginPath(); g.ellipse(x, 520, 40, 28, 0, 0, 7); g.fill(); }
    // barba corta (por debajo, hasta las patillas)
    g.beginPath(); g.moveTo(166, 500);
    g.quadraticCurveTo(190, 590, 262, 640); g.quadraticCurveTo(352, 692, 442, 640); g.quadraticCurveTo(514, 590, 538, 500);
    g.quadraticCurveTo(500, 560, 440, 560); g.quadraticCurveTo(352, 590, 264, 560); g.quadraticCurveTo(204, 560, 166, 500); g.closePath();
    rellena('#4a3326', 12);
    g.strokeStyle = 'rgba(244,232,196,0.5)'; g.lineWidth = 3; for (let i = 0; i < 16; i++) { const x = 200 + i * 20; g.beginPath(); g.moveTo(x, 600 + Math.abs(i - 8) * -3); g.lineTo(x + 8, 626 + (8 - Math.abs(i - 8)) * 2); g.stroke(); } g.strokeStyle = TINTA;
    // sonrisa de oreja a oreja
    g.beginPath(); g.moveTo(252, 566); g.quadraticCurveTo(352, 650, 452, 566); g.quadraticCurveTo(352, 586, 252, 566); g.closePath(); rellena('#fffaf0', 9);
    g.lineWidth = 4; for (const x of [290, 322, 352, 382, 414]) { g.beginPath(); g.moveTo(x, 583 + (1 - Math.abs(x - 352) / 100) * 6); g.lineTo(x, 611 - Math.abs(x - 352) / 8); g.stroke(); }
    // nariz bulbosa
    blob(352, 506, 40, 34, 6, 20); rellena('#eba27c', 10);
    g.fillStyle = TINTA; for (const x of [338, 366]) { g.beginPath(); g.ellipse(x, 514, 5, 7, 0, 0, 7); g.fill(); }
    // ojos pícaros, mirando de lado
    for (const x of [276, 428]) {
      g.beginPath(); g.ellipse(x, 420, 38, 30, 0, 0, 7); rellena('#ffffff', 9);
      g.fillStyle = TINTA; g.beginPath(); g.arc(x + 14, 424, 13, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + 18, 419, 4, 0, 7); g.fill();
      g.beginPath(); g.moveTo(x - 40, 414); g.quadraticCurveTo(x, 372, x + 40, 410); g.lineWidth = 11; g.stroke();   // párpado
    }
    g.lineWidth = 15; g.beginPath(); g.moveTo(232, 372); g.lineTo(318, 356); g.moveTo(472, 372); g.lineTo(386, 350); g.stroke();   // cejas

    // --- chistera ---
    g.beginPath(); g.moveTo(246, 300); g.lineTo(256, 66); g.quadraticCurveTo(352, 48, 448, 66); g.lineTo(458, 300); g.closePath(); rellena('#17131f', 13);
    g.beginPath(); g.moveTo(249, 250); g.lineTo(455, 250); g.lineTo(458, 300); g.lineTo(246, 300); g.closePath(); rellena('#c9304a', 8);   // cinta
    g.beginPath(); g.ellipse(352, 306, 188, 38, 0, 0, 7); rellena('#17131f', 13);
    g.strokeStyle = 'rgba(244,232,196,0.55)'; g.lineWidth = 9; g.beginPath(); g.moveTo(284, 94); g.lineTo(279, 236); g.stroke(); g.strokeStyle = TINTA;
    g.fillStyle = '#f2c230'; g.fillRect(332, 252, 40, 44); g.lineWidth = 6; g.strokeRect(332, 252, 40, 44);

    // --- alfiler de diamante que brilla ---
    const dx = 296, dy = 740;
    g.strokeStyle = '#f2c230'; g.lineWidth = 8;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r1 = 40, r2 = i % 2 ? 62 : 84; g.beginPath(); g.moveTo(dx + Math.cos(a) * r1, dy + Math.sin(a) * r1); g.lineTo(dx + Math.cos(a) * r2, dy + Math.sin(a) * r2); g.stroke(); }
    g.strokeStyle = TINTA;
    g.beginPath(); g.moveTo(dx - 34, dy - 14); g.lineTo(dx - 16, dy - 32); g.lineTo(dx + 16, dy - 32); g.lineTo(dx + 34, dy - 14); g.lineTo(dx, dy + 34); g.closePath(); rellena('#9be8ff', 8);
    g.lineWidth = 4; g.beginPath(); g.moveTo(dx - 34, dy - 14); g.lineTo(dx + 34, dy - 14); g.moveTo(dx - 16, dy - 32); g.lineTo(dx - 8, dy - 14); g.lineTo(dx, dy + 34); g.moveTo(dx + 16, dy - 32); g.lineTo(dx + 8, dy - 14); g.lineTo(dx, dy + 34); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(dx - 8, dy - 28); g.lineTo(dx - 2, dy - 28); g.lineTo(dx - 12, dy - 16); g.closePath(); g.fill();

    // --- saco de monedas con $ ---
    g.beginPath(); g.moveTo(498, 840); g.quadraticCurveTo(440, 740, 520, 700); g.lineTo(600, 700); g.quadraticCurveTo(676, 740, 650, 840); g.quadraticCurveTo(574, 880, 498, 840); g.closePath(); rellena('#d9b36c', 12);
    g.beginPath(); g.moveTo(520, 704); g.lineTo(498, 664); g.lineTo(546, 684); g.lineTo(560, 650); g.lineTo(574, 684); g.lineTo(622, 664); g.lineTo(600, 704); g.closePath(); rellena('#d9b36c', 10);
    g.lineWidth = 10; g.beginPath(); g.moveTo(520, 706); g.quadraticCurveTo(560, 724, 600, 706); g.stroke();
    g.fillStyle = TINTA; g.font = '900 120px Nunito, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', 574, 786);
    // monedas sueltas
    for (const [x, y] of [[96, 850], [140, 872], [60, 880]]) { g.beginPath(); g.ellipse(x, y, 34, 34, 0, 0, 7); rellena('#f6c32c', 9); g.fillStyle = TINTA; g.font = '900 36px Nunito, Arial Black, sans-serif'; g.fillText('$', x, y + 2); }

    // --- pie de grabado y marco ---
    g.fillStyle = TINTA; g.fillRect(0, h - 78, w, 78);
    g.fillStyle = '#f4e8c4'; g.font = '900 56px "Times New Roman", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THE BOSS', w / 2, h - 40);
    g.strokeStyle = TINTA; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22);
    g.strokeStyle = '#f4e8c4'; g.lineWidth = 4; g.strokeRect(26, 26, w - 52, h - 104);
  });
}

registrar('muelle_caricatura', {
  mundo: 'comun',
  desc: 'Cartel de periódico (1,1 × 1,5 m) con la caricatura del jefe: cabeza enorme, barba corta, chistera, alfiler de diamante y saco con $. Origen en el borde inferior; palo de 0,4 m por debajo (o `caballete`).',
  op: { ancho: 1.1, alto: 1.5, caballete: false },
}, (o) => {
  const p = new Pieza('muelle_caricatura');
  const mad = tex.madera({ color: '#6e4a2c' });
  const sube = o.caballete ? 0.35 : 0;
  const h = p.parte('hoja', { en: [0, 0, 0] });
  h.caja({ tam: [o.ancho + 0.1, o.alto + 0.1, 0.04], en: [0, sube - 0.05, -0.03], color: '#2b2030' });
  h.plano({ tam: [o.ancho, o.alto], en: [0, sube + o.alto / 2, 0.0], textura: dibujo(), dobleCara: true, letrero: true, sombra: false });
  if (o.caballete) {
    p.caja({ tam: [0.07, 1.4, 0.07], en: [-0.5, 0, -0.4], gira: [-14, 0, -2], textura: mad });
    p.caja({ tam: [0.07, 1.4, 0.07], en: [0.5, 0, -0.4], gira: [-14, 0, 2], textura: mad });
    p.caja({ tam: [0.07, 0.8, 0.07], en: [0, 0, 0], textura: mad });
  } else {
    h.cilindro({ radio: 0.03, alto: 0.42, en: [0, -0.4, -0.03], lados: 6, textura: mad });   // palo para sujetarlo
  }
  return p.fin();
});
