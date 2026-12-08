// Suelo de nieve de noche: llano con sastrugi (ondas del viento) en violeta y azul, brillos y rastros. Pegado a y = 0.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const nieveTex = () => texturaPropia('nieve-campo-t', 10, 1024, (g, w, h, r) => {
  g.fillStyle = '#e4ecff'; g.fillRect(0, 0, w, h);
  // manchas anchas azules y violetas (sombras suaves del terreno)
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = r() * h, rad = r.entre(60, 190);
    const col = r() < 0.5 ? 'rgba(120,130,235,0.20)' : 'rgba(170,120,230,0.17)';
    for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  // ondas de viento: arcos largos, un lado claro y otro azul
  for (let i = 0; i < 46; i++) {
    const x = r() * w, y = r() * h, L = r.entre(120, 320), a = r.entre(0.012, 0.035) * h;
    for (const dx of [0, -w, w]) {
      g.strokeStyle = 'rgba(95,105,215,0.34)'; g.lineWidth = r.entre(3, 7); g.lineCap = 'round';
      g.beginPath(); g.moveTo(x + dx, y); g.quadraticCurveTo(x + dx + L / 2, y - a, x + dx + L, y + a * 0.2); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = r.entre(2, 5);
      g.beginPath(); g.moveTo(x + dx, y - 6); g.quadraticCurveTo(x + dx + L / 2, y - a - 6, x + dx + L, y + a * 0.2 - 6); g.stroke();
    }
  }
  // chispas de cristal
  for (let i = 0; i < 380; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.95)' : 'rgba(170,215,255,0.9)';
    const s = r.entre(1.5, 3.4); g.fillRect(r() * w, r() * h, s, s);
  }
}, 7);

registrar('nieve_campo', { mundo: 'naturaleza', desc: 'Campo de nieve llano (pegado a y=0) de `ancho` x `fondo` m, centrado en `en`.', op: { ancho: 240, fondo: 240 } }, (o) => {
  const p = new Pieza('nieve_campo', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, 0.01, 0], textura: nieveTex() });
  return p.fin();
});
