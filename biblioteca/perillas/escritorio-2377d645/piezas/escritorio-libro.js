// escritorio_libro — libro enorme abierto sobre una mesa (codex de copista, Alejandría 200).
// Origen: centro de la base (y = 0 = tablero). Mira a +Z (se lee desde la cámara). Inclinado `inclina` grados hacia el lector.
// Opciones: ancho 1.3 (las dos páginas), fondo 0.86, color (cubierta), inclina 12, fecha (la línea «FECHA: ______» en blanco
//   en la página derecha), semilla (cambia el texto), hoja (rotation.z inicial de la hoja volante: 0 = sobre la página derecha
//   (tapa la fecha); Math.PI = pasada a la izquierda (la fecha a la vista)).
// partes: hoja (pivote en el lomo; rotation.z de 0 a Math.PI la pasa de derecha a izquierda), libro (todo el libro inclinado).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const PAPEL = '#f6e6bd';

/** Una página de texto garabateado. `lado`: 'izq' | 'der' (el lomo queda a un lado, más oscuro). */
export const escrituraPagina = (o) => texturaPropia('escritorio-pagina:' + JSON.stringify(o), null, [512, 672], (g, w, h, r) => {
  g.fillStyle = PAPEL; g.fillRect(0, 0, w, h);
  const lomo = o.lado === 'izq' ? w : 0, d = o.lado === 'izq' ? -1 : 1;
  const gr = g.createLinearGradient(lomo, 0, lomo + d * 130, 0);
  gr.addColorStop(0, 'rgba(120,80,30,0.45)'); gr.addColorStop(1, 'rgba(120,80,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(150,100,40,0.35)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  const mx = 52, tinta = '#3a2616';
  // capital ornamentada
  if (!o.sinCapital) {
    const cx = o.lado === 'izq' ? w - mx - 62 : mx, cy = 70;
    g.fillStyle = '#c0392b'; g.fillRect(cx, cy, 62, 62); g.strokeStyle = '#d9a21b'; g.lineWidth = 6; g.strokeRect(cx + 3, cy + 3, 56, 56);
    g.fillStyle = '#f6e6bd'; g.fillRect(cx + 18, cy + 14, 8, 34); g.fillRect(cx + 18, cy + 14, 26, 8); g.fillRect(cx + 18, cy + 26, 22, 8);
  }
  const filas = 17, y0 = 60, paso = (h - 120) / filas;
  for (let i = 0; i < filas; i++) {
    const y = y0 + i * paso, sangria = (!o.sinCapital && i < 3) ? 80 : 0;
    const fin = i === filas - 1 ? r.entre(0.3, 0.6) : 1;
    let x = mx + (o.lado === 'izq' ? 0 : sangria);
    const xmax = w - mx - (o.lado === 'izq' ? sangria : 0);
    const lim = mx + (xmax - mx) * fin;
    while (x < lim - 20) {
      const len = Math.min(r.entre(26, 96), lim - x);
      g.fillStyle = tinta; g.globalAlpha = 0.88;
      g.fillRect(x, y + r.entre(-2, 2), len, 9);
      // astas (letras altas) a trechos
      for (let k = x + 10; k < x + len - 6; k += r.entre(14, 28)) g.fillRect(k, y - r.entre(2, 9), 4, 18);
      g.globalAlpha = 1;
      x += len + r.entre(12, 22);
    }
  }
  if (o.fecha) {
    const y = h * 0.52;
    g.fillStyle = '#ffe27a'; g.fillRect(mx - 16, y - 34, w - mx * 2 + 32, 70);
    g.strokeStyle = '#c0392b'; g.lineWidth = 6; g.strokeRect(mx - 16, y - 34, w - mx * 2 + 32, 70);
    g.fillStyle = '#c0392b'; g.font = '900 38px Nunito, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('FECHA:', mx, y + 2);
    g.strokeStyle = tinta; g.lineWidth = 5; g.setLineDash([18, 12]);
    g.beginPath(); g.moveTo(mx + 150, y + 20); g.lineTo(w - mx, y + 20); g.stroke(); g.setLineDash([]);
  }
}, o.semilla || 1);

registrar('escritorio_libro', {
  mundo: 'comun',
  desc: 'Libro enorme abierto (1,3 × 0,86 m) con páginas de texto; `fecha: true` pone la línea «FECHA: ____» en blanco en la página derecha. partes.hoja (rotation.z 0 → Math.PI pasa la hoja), partes.libro.',
  op: { ancho: 1.3, fondo: 0.86, color: '#7a2a1c', inclina: 12, fecha: false, semilla: 1, hoja: Math.PI },
}, (o) => {
  const p = new Pieza('escritorio_libro');
  const W = o.ancho, D = o.fondo, ped = 0.07, base = 0.035;
  // cuña oculta que sostiene el borde trasero
  p.caja({ tam: [W * 0.7, 0.14, 0.12], en: [0, 0, -D * 0.85], color: '#4a2f1c', tinta: false });
  const L = p.parte('libro', { en: [0, 0.015, D / 2], gira: [o.inclina, 0, 0] });
  const zc = -D / 2;
  L.caja({ tam: [W + 0.1, 0.04, D + 0.07], en: [0, 0, zc], color: o.color });
  for (const sx of [-1, 1]) L.caja({ tam: [W / 2 - 0.01, ped, D], en: [sx * (W / 4 + 0.005), 0.04, zc], color: '#efe0b4', funde: false });
  // cantos de las hojas (rayas)
  for (const sx of [-1, 1]) for (let k = 1; k < 4; k++) L.caja({ tam: [0.006, ped - 0.01, D + 0.004], en: [sx * (W / 2 - 0.02 * k), 0.045, zc], color: '#c9a86a', funde: true });
  // esquinas doradas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) L.caja({ tam: [0.1, 0.012, 0.1], en: [sx * (W / 2 + 0.02), 0.039, zc + sz * (D / 2 - 0.02)], color: '#e3a82a' });
  const y = 0.04 + ped + 0.004;
  L.plano({ suelo: true, tam: [W / 2 - 0.02, D - 0.02], en: [-(W / 4 + 0.005), y, zc], textura: escrituraPagina({ lado: 'izq', semilla: o.semilla + 3 }), letrero: true, sombra: false });
  L.plano({ suelo: true, tam: [W / 2 - 0.02, D - 0.02], en: [W / 4 + 0.005, y, zc], textura: escrituraPagina({ lado: 'der', semilla: o.semilla + 7, fecha: o.fecha }), letrero: true, sombra: false });
  // hoja volante: tapa la página derecha (lleva otro texto)
  const H = L.parte('hoja', { en: [0, y + 0.014, zc], gira: [0, 0, (o.hoja * 180) / Math.PI] });
  H.plano({ suelo: true, tam: [W / 2 - 0.03, D - 0.03], en: [W / 4 + 0.005, 0, 0], textura: escrituraPagina({ lado: 'der', semilla: o.semilla + 11, sinCapital: true }), letrero: true, sombra: false, dobleCara: true });
  return p.fin();
});
