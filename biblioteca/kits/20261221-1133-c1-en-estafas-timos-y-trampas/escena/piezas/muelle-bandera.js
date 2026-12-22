// Pieza «muelle_bandera»: asta de 5 m con la bandera española (rojo-gualda-rojo) que ondea sola.
// El paño sale hacia +X (1,8 × 1,2 m). Origen en el pie del asta. partes.tira0..tira5 (el paño en seis tiras que se mecen).
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

function tela() {
  return texturaPropia('muelle:bandera:v1', null, [360, 240], (g, w, h) => {
    g.fillStyle = '#e24a1c'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffc61a'; g.fillRect(0, h * 0.25, w, h * 0.5);
    g.fillStyle = '#8a5a33'; g.fillRect(w * 0.16, h * 0.36, w * 0.1, h * 0.28);          // escudo sencillo
    g.fillStyle = '#c9304a'; g.beginPath(); g.arc(w * 0.21, h * 0.5, w * 0.03, 0, 7); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < w; x += 60) g.fillRect(x, 0, 30, h);
  });
}

registrar('muelle_bandera', {
  mundo: 'comun',
  desc: 'Asta de 5 m con bandera española (rojo-gualda-rojo, 1,8 × 1,2 m) que ondea sola.',
  op: { alto: 5, largo: 1.8, caida: 1.2 },
}, (o) => {
  const p = new Pieza('muelle_bandera');
  const mad = tex.madera({ color: '#7a5230' }), t = tela();
  p.cilindro({ radio: 0.14, alto: 0.3, lados: 8, en: [0, 0, 0], color: '#6b6f80' });
  p.cilindro({ radio: 0.055, radio2: 0.04, alto: o.alto, lados: 8, en: [0, 0.1, 0], textura: mad });
  p.esfera({ radio: 0.1, en: [0, o.alto + 0.15, 0], lados: 10, color: '#f2c230' });
  const N = 6, a = o.largo / N, ytop = o.alto - 0.08;
  for (let i = 0; i < N; i++) {
    const tira = p.parte('tira' + i, { en: [0.08 + i * a, ytop, 0] });
    tira.plano({ tam: [a + 0.01, o.caida], en: [a / 2, -o.caida / 2, 0], textura: t, uv: [i / N, 0, 1 / N, 1], dobleCara: true, letrero: true, sombra: false, funde: i > 0 });
  }
  p.anima((tt, g) => {
    for (let i = 0; i < N; i++) {
      const k = (i + 1) / N, tr = g.userData.partes['tira' + i];
      tr.position.z = Math.sin(tt * 3.2 - i * 0.9) * 0.1 * k;
      tr.position.y = ytop - Math.abs(Math.sin(tt * 1.6 - i * 0.7)) * 0.03 * k;
    }
  });
  return p.fin();
});
