// Cortina metálica de garaje (persiana enrollable) cerrada, con su cajón arriba y guías pintadas de amarillo y negro.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const lamas = (color) => texturaPropia('mecanico-lamas-' + color, 0.6, 256, (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const y = (i / n) * h;
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(0, y, w, h / n * 0.25);
    g.fillStyle = 'rgba(10,10,30,0.35)'; g.fillRect(0, y + h / n * 0.8, w, h / n * 0.2);
  }
});

registrar('mecanico_persiana', {
  mundo: 'comun',
  desc: 'Cortina metálica de garaje cerrada (`ancho` × `alto`) con cajón de enrollar arriba y guías de peligro. Trasera en z = 0, base en el suelo; mira a +Z.',
  op: { ancho: 3, alto: 2.8, color: '#a9b3c4', guia: '#ffc21a' },
}, (o) => {
  const p = new Pieza('mecanico_persiana', { tinta: 'edificio' });
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, H, 0.04], en: [0, 0, 0.03], textura: lamas(o.color) });
  p.caja({ tam: [W + 0.3, 0.34, 0.32], en: [0, H, 0.16], color: '#5d6578' });
  p.caja({ tam: [W * 0.92, 0.1, 0.06], en: [0, 0, 0.07], color: '#4a5266', funde: true });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) p.caja({ tam: [0.14, H / 8, 0.1], en: [s * (W / 2 + 0.07), i * H / 8, 0.05], color: i % 2 ? '#1d1f28' : o.guia });
  }
  p.caja({ tam: [0.3, 0.05, 0.05], en: [0, 0.45, 0.07], color: '#2b2e3a' });
  return p.fin();
});
