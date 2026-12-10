// Bandera de EE. UU. en asta de despacho (plató washington): base redonda, asta de 2,9 m con bola dorada y la tela de 13 barras
// rojas y blancas con el cantón azul de estrellas, ondulada y algo caída. La tela sale del asta hacia +X (o −X con `lado: -1`).
// Mira a +Z. En `en`, el pie del asta. partes: tela (la tela entera, para moverla).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

function estrella(g, cx, cy, R) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? R * 0.42 : R;
    g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  g.closePath(); g.fill();
}

function texBandera() {
  return texturaPropia('washington:bandera', null, [780, 480], (g, w, h) => {
    const rojo = '#c9202f', blanco = '#fffaf0', azul = '#1b3b9a';
    const fh = h / 13;
    for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? blanco : rojo; g.fillRect(0, i * fh, w, fh + 1); }
    const cw = w * 0.42, ch = fh * 7;
    g.fillStyle = azul; g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#ffffff';
    // 9 filas alternas de 6 y 5 estrellas
    for (let f = 0; f < 9; f++) {
      const n = f % 2 ? 5 : 6, y = ch * (f + 0.7) / 9.4;
      for (let k = 0; k < n; k++) {
        const x = f % 2 ? cw * (k + 1.0) / 6.2 + cw * 0.02 : cw * (k + 0.55) / 6.2;
        estrella(g, x + cw * 0.02, y, fh * 0.34);
      }
    }
  });
}

registrar('washington_bandera', {
  mundo: 'comun',
  desc: 'Bandera de EE. UU. en asta de despacho (2,9 m) con pie redondo y bola dorada; la tela (barras rojas y blancas, cantón azul con estrellas) sale hacia +X (lado: -1 = hacia −X), ondulada y algo caída. Mira a +Z. partes.tela.',
  op: { alto: 2.9, largo: 1.25, tela: 0.8, lado: 1, asta: '#caa13a' },
}, (o) => {
  const p = new Pieza('washington_bandera');
  const s = o.lado < 0 ? -1 : 1;
  // pie y asta
  p.cilindro({ radio: 0.24, radio2: 0.17, alto: 0.07, lados: 14, en: [0, 0, 0], color: '#3a2415' });
  p.cilindro({ radio: 0.12, radio2: 0.06, alto: 0.14, lados: 10, en: [0, 0.07, 0], color: '#caa13a' });
  p.cilindro({ radio: 0.026, alto: o.alto - 0.2, lados: 8, en: [0, 0.2, 0], color: '#5b3a24' });
  p.esfera({ radio: 0.058, en: [0, o.alto + 0.01, 0], lados: 10, color: o.asta });
  p.cilindro({ radio: 0.04, alto: 0.05, lados: 8, en: [0, o.alto - 0.06, 0], color: o.asta });
  // travesaño de latón y tela
  const tela = p.parte('tela', { en: [0, 0, 0] });
  const t = texBandera(), N = 10, L = o.largo, H = o.tela, top = o.alto - 0.12;
  for (let i = 0; i < N; i++) {
    const k = (i + 0.5) / N;
    const dx = s * (0.03 + k * L);
    const caida = -(k * k) * 0.3;                    // el extremo libre cuelga un poco
    const onda = Math.sin(i * 1.05 + 0.4) * 0.07 * (0.35 + k);
    tela.plano({
      tam: [L / N + 0.012, H], en: [dx, top - H / 2 + caida, onda],
      gira: [0, Math.cos(i * 1.05 + 0.4) * 10 * s, -s * k * 5],
      textura: t, uv: s > 0 ? [i / N, 0, 1 / N, 1] : [(N - 1 - i) / N, 0, 1 / N, 1], dobleCara: true,
      tinte: (i % 2) ? '#e8e8f2' : '#ffffff', funde: i > 0,
    });
  }
  // asta tapa el borde de la tela con el cordón
  p.cilindro({ radio: 0.032, alto: 0.05, lados: 8, en: [0, top - H - 0.02, 0], color: tono(o.asta, 0.9) });
  return p.fin();
});
