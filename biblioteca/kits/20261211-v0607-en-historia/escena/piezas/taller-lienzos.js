// taller_lienzos — pila de lienzos viejos apoyados contra una pared (la trasera en z = 0, los pies a +Z). Los hay con pintura
// vieja de cara y otros dados la vuelta (bastidor). `n` lienzos; ocupa ~0,3 × 1,3 m y se extiende a lo largo de X.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('taller_lienzos', { mundo: 'comun', desc: 'Lienzos viejos apilados contra la pared (n), unos con pintura oscura y otros del revés.', op: { n: 5 } }, (o) => {
  const p = new Pieza('taller_lienzos');
  const vieja = (k) => texturaPropia('taller_lienzos:v' + k, null, [256, 320], (c, w, h, r) => {
    const base = ['#9a7650', '#6d8a84', '#b08c60', '#8a7a6a'][k % 4];
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.fillStyle = r() < 0.5 ? 'rgba(40,24,18,0.14)' : 'rgba(240,220,170,0.12)'; c.fillRect(r() * w, r() * h, 6 + r() * 30, 4 + r() * 12); }
    c.fillStyle = 'rgba(40,30,32,0.35)'; c.fillRect(w * 0.15, h * 0.5, w * 0.7, h * 0.4);
    c.fillStyle = ['#c4452e', '#e8c14a', '#2f5fb5', '#f0e0c0'][(k + 1) % 4]; c.beginPath(); c.arc(w * 0.5, h * 0.35, w * 0.16, 0, 6.3); c.fill();
    c.strokeStyle = 'rgba(25,12,20,0.55)'; c.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) { let x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 4; s++) { x += (r() - 0.5) * 50; y += (r() - 0.5) * 50; c.lineTo(x, y); } c.stroke(); }
  });
  const hs = [1.15, 1.3, 0.95, 1.2, 1.05, 0.85], ws = [0.8, 0.9, 0.7, 0.85, 0.75, 0.65];
  for (let i = 0; i < o.n; i++) {
    const h = hs[i % 6], w = ws[i % 6], x = (i - (o.n - 1) / 2) * 0.27, inc = -(7 + (i % 3) * 2), z = 0.04 + (o.n - 1 - i) * 0.0;
    const g = [inc, (i % 2 ? 4 : -4), 0];
    if (i % 3 === 1) {
      // del revés: bastidor de madera y tela cruda
      p.caja({ tam: [w, h, 0.03], en: [x, 0, z + 0.02], gira: g, color: '#d8c8a2' });
      p.caja({ tam: [w, 0.05, 0.05], en: [x, 0, z + 0.04], gira: g, color: '#a9703c' });
      p.caja({ tam: [w, 0.05, 0.05], en: [x, h - 0.05, z + 0.04], gira: g, color: '#a9703c' });
      p.caja({ tam: [0.05, h, 0.05], en: [x - w / 2 + 0.025, 0, z + 0.04], gira: g, color: '#a9703c' });
      p.caja({ tam: [0.05, h, 0.05], en: [x + w / 2 - 0.025, 0, z + 0.04], gira: g, color: '#a9703c' });
    } else {
      p.caja({ tam: [w + 0.06, h + 0.06, 0.05], en: [x, 0, z + 0.02], gira: g, color: i % 2 ? '#7a4a2a' : '#c9962f' });
      p.plano({ tam: [w, h], en: [x, h / 2, z + 0.052], gira: g, textura: vieja(i), funde: true });
    }
  }
  return p.fin();
});
