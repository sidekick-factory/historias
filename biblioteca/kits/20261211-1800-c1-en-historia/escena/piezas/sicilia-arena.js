// Playa de arena con franja húmeda y línea de espuma que va y viene; la orilla está en z = 0 local (arena hacia +Z).
import { Pieza, registrar, tex, texturaPropia } from '../motor/src/motor.js';

const arenaTex = (c) => texturaPropia('sicilia-arena-' + c, [12, 12], 512, (g, w, h, r) => {
  g.fillStyle = c; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = r.elige(['#e2b874', '#f7d99c', '#d8a864']); g.lineWidth = r.entre(3, 9); g.globalAlpha = 0.45; g.beginPath();
    const y = r.entre(0, h), x = r.entre(0, w * 0.6), l = r.entre(80, 260);
    g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y - 12, x + l * 0.6, y + 12, x + l, y); g.stroke();
  }
  g.globalAlpha = 1;
});

registrar('sicilia_arena', { mundo: 'comun', desc: 'Playa: arena (ancho 260 × 90 m hacia +Z), franja húmeda, espuma que avanza y retrocede (partes.espuma). La orilla en z=0, el mar va hacia −Z.', op: { color: '#f0cc8a', ancho: 260, fondo: 90 } }, (o) => {
  const p = new Pieza('sicilia_arena', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, 0, o.fondo / 2], textura: arenaTex(o.color), sombra: true });
  p.plano({ suelo: true, tam: [o.ancho, 3.2], en: [0, 0.012, 1.6], color: '#c99f62', sombra: false, tinta: false });
  p.plano({ suelo: true, tam: [o.ancho, 1.4], en: [0, 0.02, 0.5], color: '#a67f4c', sombra: false, tinta: false });
  const esp = texturaPropia('sicilia-orilla', [8, 1], [1024, 128], (g, w, h, r) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff';
    for (let i = 0; i < 150; i++) { g.beginPath(); g.ellipse(r.entre(0, 1) * w, r.entre(0.2, 0.85) * h, r.entre(5, 20), r.entre(3, 9), 0, 0, 6.3); g.fill(); }
  }, 11);
  const e = p.parte('espuma', { en: [0, 0, 0] });
  e.plano({ suelo: true, tam: [o.ancho, 1.7], en: [0, 0.075, 0.1], textura: esp, alfa: 0.5, sombra: false, tinta: false });
  p.anima((t, g) => { const q = g.userData.partes.espuma; if (q) q.position.z = Math.sin(t * 1.3) * 0.35; });
  return p.fin();
});
