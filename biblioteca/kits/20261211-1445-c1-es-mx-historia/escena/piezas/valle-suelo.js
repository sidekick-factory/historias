import { Pieza, registrar, texturaPropia, util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;

// Hierba escarchada: azul grisácea con color (manchas más claras y más oscuras, briznas de escarcha blanco azulada y
// unas pocas briznas de hierba seca amarillenta). Plano enorme que sustituye al suelo por defecto.
registrar('valle_suelo', {
  mundo: 'naturaleza',
  desc: 'Suelo de hierba escarchada azul grisácea (plano de `tam` m de lado, sin tinta). Úsalo con `suelo: false` en el plató.',
  op: { color: '#8fa7c4', tam: 600, metros: 3 },
}, (o) => {
  const p = new Pieza('valle_suelo', { tinta: 'suelo' });
  const t = texturaPropia(`valle_suelo:${o.color}:${o.metros}`, o.metros, 512, (g, w, h, r) => {
    g.fillStyle = o.color; g.fillRect(0, 0, w, h);
    const manchas = [tono(o.color, 1.12), tono(o.color, 0.88), mezclaColor(o.color, '#a79fc9', 0.35), mezclaColor(o.color, '#7f9fc8', 0.3)];
    for (let i = 0; i < 34; i++) {
      const x = r() * w, y = r() * h, rr = 30 + r() * 80;
      g.fillStyle = manchas[i % 4] + '66';
      for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) { g.beginPath(); g.ellipse(x + dx, y + dy, rr, rr * 0.7, r() * 3, 0, 7); g.fill(); }
    }
    g.lineCap = 'round';
    const cols = ['#dbe6f6', '#c4d4ec', '#e9f0fa', '#6f86ae', '#7a90b8', '#b5aa86'];
    for (let i = 0; i < 900; i++) {
      const x = r() * w, y = r() * h, l = 6 + r() * 14, a = -Math.PI / 2 + (r() - 0.5) * 0.9, k = r();
      g.strokeStyle = k < 0.45 ? cols[Math.floor(r() * 3)] : k < 0.9 ? cols[3 + Math.floor(r() * 2)] : cols[5];
      g.globalAlpha = k < 0.45 ? 0.75 : 0.55; g.lineWidth = 1.2 + r() * 1.6;
      for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) { g.beginPath(); g.moveTo(x + dx, y + dy); g.lineTo(x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l); g.stroke(); }
    }
    g.globalAlpha = 1;
  }, 5);
  p.plano({ suelo: true, tam: [o.tam, o.tam], en: [0, 0, 0], textura: t, sombra: false });
  return p.fin();
});
