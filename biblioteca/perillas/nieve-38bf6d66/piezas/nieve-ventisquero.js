// Ventisquero: nieve amontonada contra una valla que corre a lo largo de X en z = 0. El montón se acumula DETRÁS (hacia −Z):
// alto junto a la valla y suave hacia el fondo. Origen = la base, en el eje de la valla, así que `scale` crece desde el pie.
// Para que crezca: piezas.ventisquero.scale.set(1, k, 0.35 + 0.65 * k)  (k de 0.12 a 1; alto final = `alto`).
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar, tono } = util;

const nieveT = () => texturaPropia('nieve-monton-t', 4, 512, (g, w, h, r) => {
  g.fillStyle = '#f1f5ff'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) {
    const x = r() * w, y = r() * h, rad = r.entre(40, 120);
    for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      gr.addColorStop(0, r() < 0.5 ? 'rgba(140,150,245,0.22)' : 'rgba(200,150,240,0.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  for (let i = 0; i < 22; i++) {
    const x = r() * w, y = r() * h, L = r.entre(60, 150);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = r.entre(2, 4); g.lineCap = 'round';
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 8, x + L, y); g.stroke();
  }
  for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(255,255,255,0.95)'; const s = r.entre(1.5, 3); g.fillRect(r() * w, r() * h, s, s); }
}, 11);

registrar('nieve_ventisquero', {
  mundo: 'naturaleza',
  desc: 'Ventisquero de nieve contra una valla (eje X en z=0), acumulado hacia −Z. Origen en la base del eje de la valla: `scale` lo hace crecer desde el pie. Opciones: largo (m a lo largo de X), alto (m máx.), fondo (m hacia −Z).',
  op: { largo: 8.4, alto: 1.2, fondo: 3.4, semilla: 4 },
}, (o) => {
  const p = new Pieza('nieve_ventisquero', { tinta: 'objeto' });
  const r = azar(o.semilla), L = o.largo, H = o.alto, D = o.fondo;
  const t = nieveT();
  // loma principal pegada a la valla (una sola media elipse: sin pliegues de saco)
  p.esfera({ radio: 1, media: true, lados: 28, en: [0, 0, -0.45], escala: [L * 0.52, H, D * 0.3], textura: t });
  // cola larga y baja hacia el fondo, y dos lomas que la rompen
  p.esfera({ radio: 1, media: true, lados: 26, en: [0.2, 0, -D * 0.5], escala: [L * 0.5, H * 0.5, D * 0.5], textura: t, funde: true });
  p.esfera({ radio: 1, media: true, lados: 20, en: [-L * 0.28, 0, -D * 0.28], escala: [L * 0.22, H * 0.86, D * 0.26], textura: t, funde: true });
  p.esfera({ radio: 1, media: true, lados: 20, en: [L * 0.3, 0, -D * 0.22], escala: [L * 0.2, H * 0.8, D * 0.2], textura: t, funde: true });
  // cornisa de viento sobre la valla y bultos sueltos en el frente
  p.esfera({ radio: 1, media: true, lados: 16, en: [L * 0.05, 0, -0.1], escala: [L * 0.34, H * 0.72, 0.8], textura: t, funde: true });
  for (let i = 0; i < 4; i++) p.esfera({ radio: 1, media: true, lados: 10, en: [r.entre(-L * 0.45, L * 0.45), 0, r.entre(0.45, 1.1)], escala: [r.entre(0.45, 0.9), r.entre(0.1, 0.22), r.entre(0.3, 0.5)], textura: t, funde: true });
  return p.fin();
});
