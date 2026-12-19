// Libro grande de cubierta de cuero (0,44 x 0,62 m cerrado, 0,11 de grueso). Cerrado sobre la mesa; la parte `tapa` lo abre.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 0.44, D = 0.62, CUBIERTA = 0.02, H2 = 0.035, HM = CUBIERTA + H2;
const PW = 440, PH = 620;

function pergamino(g, w, h, giro) {
  const f = g.createLinearGradient(0, 0, w, h);
  f.addColorStop(0, '#fbeabc'); f.addColorStop(1, '#efcf88');
  g.fillStyle = f; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,70,20,0.35)'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
}

function lineasTexto(g, x0, x1, y0, n, paso, color = '#6a4a2a') {
  g.strokeStyle = color; g.lineWidth = 7; g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const largo = (i % 4 === 3) ? 0.62 : 1;
    g.beginPath(); g.moveTo(x0, y0 + i * paso); g.lineTo(x0 + (x1 - x0) * largo, y0 + i * paso); g.stroke();
  }
}

function sol(g, cx, cy, r) {
  g.fillStyle = '#ff9a00'; g.strokeStyle = '#a8400a'; g.lineWidth = 8; g.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 1.2, cy + Math.sin(a) * r * 1.2); g.lineTo(cx + Math.cos(a) * r * 1.75, cy + Math.sin(a) * r * 1.75); g.stroke();
  }
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = '#ffc61a'; g.fill(); g.lineWidth = 9; g.stroke();
  g.fillStyle = '#3a1a2e'; g.beginPath(); g.arc(cx - r * 0.33, cy - r * 0.15, r * 0.09, 0, Math.PI * 2); g.arc(cx + r * 0.33, cy - r * 0.15, r * 0.09, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a1a2e'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy + r * 0.05, r * 0.45, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
}

function cruz(g, cx, cy, r) {
  g.fillStyle = '#b3202c'; g.strokeStyle = '#4a0f14'; g.lineWidth = 8;
  const a = r * 0.3;
  g.beginPath();
  g.rect(cx - a / 2, cy - r * 1.15, a, r * 2.3); g.fill(); g.stroke();
  g.beginPath(); g.rect(cx - r * 0.85, cy - r * 0.55, r * 1.7, a); g.fill(); g.stroke();
}

function texPaginaDerecha() {
  return texturaPropia('scriptorio-libro-der', null, [PW, PH], (g, w, h) => {
    pergamino(g, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 150px Nunito, sans-serif';
    g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillText('354', w / 2 + 5, 118);
    g.fillStyle = '#b3202c'; g.fillText('354', w / 2, 112);
    g.strokeStyle = '#b3202c'; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 205); g.lineTo(w - 70, 205); g.stroke();
    // el sol y la cruz sobre la misma línea
    const ly = 340;
    sol(g, 130, ly, 52);
    cruz(g, w - 130, ly, 62);
    g.strokeStyle = '#3a1a2e'; g.lineWidth = 7; g.setLineDash([4, 16]);
    g.beginPath(); g.moveTo(205, ly); g.lineTo(w - 205, ly); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#3a1a2e'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, ly + 100); g.lineTo(w - 60, ly + 100); g.stroke();
    g.font = '900 64px Nunito, sans-serif';
    g.fillStyle = '#3a1a2e'; g.fillText('DEC 25', w / 2, ly + 160);
    lineasTexto(g, 60, w - 60, 520, 3, 28);
  });
}

function texPaginaIzquierda() {
  // se pinta girada 180º: la pieza la dobla boca abajo bajo la tapa y al abrirse queda derecha
  return texturaPropia('scriptorio-libro-izq', null, [PW, PH], (g, w, h) => {
    g.save(); g.translate(w, h); g.rotate(Math.PI);
    pergamino(g, w, h);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#b3202c'; g.font = '900 110px Nunito, sans-serif'; g.fillText('F', 90, 100);
    lineasTexto(g, 140, w - 60, 80, 3, 30);
    lineasTexto(g, 60, w - 60, 210, 9, 36);
    g.fillStyle = '#2f6fe0'; g.beginPath(); g.arc(w / 2, 560, 28, 0, Math.PI * 2); g.fill();
    g.restore();
  });
}

function texCubierta() {
  return texturaPropia('scriptorio-libro-cubierta', null, [PW, PH], (g, w, h, r) => {
    g.fillStyle = '#8a3f1a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.fillStyle = r() < 0.5 ? 'rgba(40,10,0,0.10)' : 'rgba(255,170,90,0.07)'; g.fillRect(r() * w, r() * h, 3 + r() * 14, 2 + r() * 8); }
    g.strokeStyle = '#f6c32c'; g.lineWidth = 9; g.strokeRect(22, 22, w - 44, h - 44);
    g.lineWidth = 4; g.strokeRect(40, 40, w - 80, h - 80);
    // medallón con el sol en oro
    g.fillStyle = '#f6c32c'; g.strokeStyle = '#f6c32c'; g.lineWidth = 9; g.lineCap = 'round';
    const cx = w / 2, cy = 230, rr = 62;
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * rr * 1.25, cy + Math.sin(a) * rr * 1.25); g.lineTo(cx + Math.cos(a) * rr * 1.75, cy + Math.sin(a) * rr * 1.75); g.stroke(); }
    g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#8a3f1a'; g.beginPath(); g.arc(cx, cy, rr * 0.72, 0, Math.PI * 2); g.fill();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffd84a'; g.font = '900 118px Nunito, sans-serif'; g.fillText('354', w / 2, 440);
    g.font = '900 44px Nunito, sans-serif'; g.fillText('CALENDAR', w / 2, 535);
  });
}

registrar('scriptorio_libro354', {
  mundo: 'antiguo',
  desc: 'Libro grande de cuero (0,44 x 0,62 m cerrado, 0,11 de alto; el lomo a la izquierda, la tapa mira a +Z... se ve desde arriba) con «354» en la cubierta. partes.tapa: rotation.z = π (o `abierto` en grados) la abre hacia la izquierda y deja ver, a la derecha, la página con un sol y una cruz en la misma línea y «354». Abierto mide 0,88 m de ancho. Pivote del libro: centro de la base.',
  op: { abierto: 0, cuero: '#8a3f1a' },
}, (o) => {
  const p = new Pieza('scriptorio_libro354');
  const cuero = o.cuero;
  const papeles = texturaPropia('scriptorio-paginas', [0.25, 0.012], 128, (g, w, h) => { g.fillStyle = '#f7e2ae'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9b777'; for (let i = 0; i < 4; i++) g.fillRect(0, i * h / 4, w, h / 14); });
  // tapa trasera, bloque de páginas inferior, lomo
  p.caja({ tam: [W, CUBIERTA, D], en: [0, 0, 0], color: cuero });
  p.caja({ tam: [W - 0.02, H2, D - 0.03], en: [0.005, CUBIERTA, 0], textura: papeles });
  p.caja({ tam: [0.03, HM, D + 0.01], en: [-W / 2 - 0.015, 0, 0], color: cuero });
  p.plano({ suelo: true, tam: [W - 0.04, D - 0.05], en: [0.005, HM + 0.002, 0], textura: texPaginaDerecha(), letrero: true, sombra: false });
  // tapa con las páginas de la izquierda: pivote en el lomo, a media altura
  const tapa = p.parte('tapa', { en: [-W / 2, HM, 0], gira: [0, 0, o.abierto] });
  tapa.caja({ tam: [W, CUBIERTA, D], en: [W / 2, H2, 0], color: cuero });
  tapa.caja({ tam: [W - 0.02, H2, D - 0.03], en: [W / 2 + 0.005, 0, 0], textura: papeles });
  tapa.plano({ suelo: true, tam: [W - 0.04, D - 0.05], en: [W / 2, H2 + CUBIERTA + 0.002, 0], textura: texCubierta(), letrero: true, sombra: false, funde: true });
  tapa.plano({ suelo: true, gira: [180, 0, 0], tam: [W - 0.04, D - 0.05], en: [W / 2 + 0.005, -0.002, 0], textura: texPaginaIzquierda(), letrero: true, sombra: false });
  tapa.caja({ tam: [0.03, H2 + CUBIERTA, D + 0.01], en: [-0.015, 0, 0], color: cuero });
  // esquineros dorados y cinta roja
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) tapa.caja({ tam: [0.05, 0.004, 0.05], en: [W / 2 + sx * (W / 2 - 0.03), H2 + CUBIERTA, sz * (D / 2 - 0.03)], color: '#f6c32c', tinta: false });
  return p.fin();
});
