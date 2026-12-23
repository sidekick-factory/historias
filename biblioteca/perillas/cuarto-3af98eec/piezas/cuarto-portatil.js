// Portátil del joven analista con CUATRO pantallas apiladas en el mismo sitio; solo se ve la de la `fase`.
//   fase 0: tienda de dominios con el nombre de garabatos, «$10» y el botón «COMPRAR»
//   fase 1: código con la línea larga `iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com` resaltada
//   fase 2: la tienda con el letrero «DISPONIBLE · $10»
//   fase 3: «¡COMPRADO!»
// Desde un plano: `piezas.portatil.userData.fase(2)` (o `partes.pant0..pant3.visible`). Vuelve sola a la fase de montaje.
import { Pieza, texturaPropia, util, registrar } from '../motor/src/motor.js';

const NOMBRE = 'iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com';
const SANS = 'Nunito, "Trebuchet MS", sans-serif';
const MONO = '"DejaVu Sans Mono", "Courier New", monospace';

function redondo(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
}
function texto(g, s, x, y, tam, color, { fuente = SANS, peso = 900, alinea = 'left', max = 0 } = {}) {
  g.textAlign = alinea; g.textBaseline = 'middle'; g.fillStyle = color;
  let t = tam; g.font = `${peso} ${t}px ${fuente}`;
  while (max && g.measureText(s).width > max && t > 8) { t -= 1; g.font = `${peso} ${t}px ${fuente}`; }
  g.fillText(s, x, y);
}

function pintaTienda(g, w, h, estado) {
  g.fillStyle = '#f3f5fb'; g.fillRect(0, 0, w, h);
  // barra del navegador
  g.fillStyle = '#cfd6e6'; g.fillRect(0, 0, w, 58);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 34, 29, 11, 0, 7); g.fill(); });
  g.fillStyle = '#ffffff'; redondo(g, 170, 11, w - 220, 36, 18); g.fill();
  texto(g, 'dominios-ya.com/comprar', 200, 30, 24, '#5a6280', { peso: 700 });
  // cabecera
  g.fillStyle = '#4b2fd0'; g.fillRect(0, 58, w, 78);
  texto(g, 'DOMINIOS·YA', 36, 98, 48, '#ffffff');
  texto(g, 'tu nombre en internet', w - 36, 98, 26, '#cfc6ff', { alinea: 'right', peso: 700 });
  // buscador con el nombre de garabatos
  g.fillStyle = '#ffffff'; redondo(g, 36, 162, w - 72, 84, 20); g.fill();
  g.lineWidth = 6; g.strokeStyle = '#4b2fd0'; redondo(g, 36, 162, w - 72, 84, 20); g.stroke();
  g.fillStyle = '#4b2fd0'; g.beginPath(); g.arc(88, 204, 17, 0, 7); g.lineWidth = 6; g.strokeStyle = '#4b2fd0'; g.stroke();
  g.beginPath(); g.moveTo(100, 217); g.lineTo(118, 235); g.stroke();
  texto(g, NOMBRE, 140, 205, 36, '#1b1b3a', { fuente: MONO, peso: 700, max: w - 190 });

  if (estado === 'comprado') {
    g.fillStyle = '#12b886'; g.fillRect(0, 278, w, 256);
    // confeti
    const col = ['#ffd43b', '#ff3d7f', '#ffffff', '#4dabf7', '#7048e8'];
    const r = util.azar(7);
    for (let i = 0; i < 60; i++) { const cx = r.entre(10, w - 10), cy = r.entre(285, 525); if (cx > 240 && cy > 330 && cy < 510) continue; g.save(); g.translate(cx, cy); g.rotate(r.entre(0, 6)); g.fillStyle = col[i % col.length]; g.fillRect(-9, -5, 18, 10); g.restore(); }
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(150, 406, 74, 0, 7); g.fill();
    g.strokeStyle = '#12b886'; g.lineWidth = 24; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(112, 408); g.lineTo(142, 440); g.lineTo(196, 372); g.stroke();
    texto(g, '¡COMPRADO!', 268, 394, 118, '#ffffff', { max: w - 300 });
    texto(g, 'ya es tuyo · $10', 272, 482, 38, '#d3fff0', { peso: 800 });
    g.fillStyle = '#ffffff'; redondo(g, 36, 556, w - 72, 56, 14); g.fill();
    texto(g, 'Gracias por tu compra. Recibo enviado.', 66, 585, 28, '#4b4f6b', { peso: 700 });
    return;
  }
  if (estado === 'disponible') {
    g.fillStyle = '#12b886'; redondo(g, 36, 278, w - 72, 128, 24); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(112, 342, 40, 0, 7); g.fill();
    g.strokeStyle = '#12b886'; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(92, 344); g.lineTo(108, 362); g.lineTo(138, 322); g.stroke();
    texto(g, 'DISPONIBLE · $10', 176, 344, 84, '#ffffff', { max: w - 240 });
    g.fillStyle = '#ff2d7a'; redondo(g, 36, 436, w - 72, 150, 28); g.fill();
    texto(g, 'COMPRAR', w / 2, 511, 100, '#ffffff', { alinea: 'center' });
    return;
  }
  // venta: el precio grande y el botón
  g.fillStyle = '#ffffff'; redondo(g, 36, 278, w - 72, 300, 26); g.fill();
  g.lineWidth = 5; g.strokeStyle = '#d8dcf0'; redondo(g, 36, 278, w - 72, 300, 26); g.stroke();
  texto(g, 'Precio por 1 año', 70, 322, 30, '#6a6f94', { peso: 700 });
  texto(g, '$10', 70, 445, 190, '#1b1b3a');
  g.fillStyle = '#ff2d7a'; redondo(g, 500, 340, 456, 200, 34); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.22)'; redondo(g, 500, 340, 456, 74, 34); g.fill();
  texto(g, 'COMPRAR', 728, 442, 92, '#ffffff', { alinea: 'center', max: 420 });
}

function pintaCodigo(g, w, h) {
  g.fillStyle = '#0d1230'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1c2350'; g.fillRect(0, 0, w, 56);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(30 + i * 34, 28, 11, 0, 7); g.fill(); });
  g.fillStyle = '#0d1230'; redondo(g, 170, 12, 300, 44, 10); g.fill();
  texto(g, 'muestra_virus.py', 190, 36, 26, '#9fb0ff', { fuente: MONO, peso: 700 });
  const cols = ['#5cf2c2', '#ffd166', '#ff7eb6', '#74c0fc', '#e6e6f0', '#b197fc'];
  const r = util.azar(3);
  let n = 1;
  for (let i = 0; i < 6; i++) {
    const y = 90 + i * 38;
    texto(g, String(n), 52, y, 22, '#4a5490', { fuente: MONO, peso: 700, alinea: 'right' });
    let x = 82 + (i % 3 === 1 ? 40 : 0);
    const k = 2 + Math.floor(r() * 4);
    for (let j = 0; j < k; j++) { const l = r.entre(40, 160); g.fillStyle = cols[Math.floor(r() * cols.length)]; redondo(g, x, y - 9, l, 18, 5); g.fill(); x += l + 14; if (x > w - 260) break; }
    n++;
  }
  // línea larga resaltada (fila 6)
  const yR = 90 + 6 * 38 + 22;
  g.fillStyle = 'rgba(255,214,10,0.22)'; g.fillRect(0, yR - 36, w, 72);
  g.fillStyle = '#ffd60a'; g.fillRect(0, yR - 36, 10, 72);
  g.strokeStyle = '#ffd60a'; g.lineWidth = 3; g.strokeRect(70, yR - 33, w - 90, 66);
  texto(g, '7', 52, yR, 22, '#ffd60a', { fuente: MONO, peso: 700, alinea: 'right' });
  texto(g, 'host = "' + NOMBRE + '"', 86, yR, 34, '#ffffff', { fuente: MONO, peso: 700, max: w - 120 });
  // flecha
  g.fillStyle = '#ff3d7f'; g.beginPath(); g.moveTo(w - 30, yR - 68); g.lineTo(w - 70, yR - 108); g.lineTo(w - 30, yR - 108); g.closePath(); g.fill();
  n = 8;
  for (let i = 7; i < 14; i++) {
    const y = 90 + i * 38 + 36;
    if (y > h - 60) break;
    texto(g, String(n), 52, y, 22, '#4a5490', { fuente: MONO, peso: 700, alinea: 'right' });
    let x = 82 + (i % 2 ? 40 : 0);
    const k = 2 + Math.floor(r() * 3);
    for (let j = 0; j < k; j++) { const l = r.entre(40, 160); g.fillStyle = cols[Math.floor(r() * cols.length)]; redondo(g, x, y - 9, l, 18, 5); g.fill(); x += l + 14; if (x > w - 260) break; }
    n++;
  }
  g.fillStyle = '#1c2350'; g.fillRect(0, h - 40, w, 40);
  texto(g, 'si consulta la dirección → no ataca', 24, h - 20, 22, '#ff7eb6', { fuente: MONO, peso: 700 });
}

const FASES = [
  ['venta', (g, w, h) => pintaTienda(g, w, h, 'venta')],
  ['codigo', pintaCodigo],
  ['disponible', (g, w, h) => pintaTienda(g, w, h, 'disponible')],
  ['comprado', (g, w, h) => pintaTienda(g, w, h, 'comprado')],
];

registrar('cuarto_portatil', {
  mundo: 'actual',
  desc: 'Portátil de 36 cm (úsalo con escala ≈1,3) con cuatro pantallas en el mismo sitio: fase 0 tienda con $10 y COMPRAR, 1 código con la línea de garabatos resaltada, 2 tienda con DISPONIBLE · $10, 3 ¡COMPRADO!. `userData.fase(n)` cambia; `partes.pant0..pant3`.',
  op: { fase: 0, color: '#c5cad4', abierto: 108, luz: true, colorLuz: '#8fc2ff', fuerza: 1.2 },
}, (o) => {
  const p = new Pieza('cuarto_portatil');
  p.caja({ tam: [0.36, 0.018, 0.25], color: o.color });
  p.caja({ tam: [0.31, 0.004, 0.12], en: [0, 0.018, -0.035], color: '#3a3d49', funde: true });
  p.caja({ tam: [0.1, 0.003, 0.06], en: [0, 0.018, 0.075], color: util.tono(o.color, 0.86), funde: true });
  const tapa = p.parte('tapa', { en: [0, 0.018, -0.123], gira: [-(o.abierto - 90), 0, 0] });
  tapa.caja({ tam: [0.36, 0.24, 0.012], en: [0, 0, -0.006], color: o.color });
  FASES.forEach(([nombre, pinta], i) => {
    const t = texturaPropia('cuarto_pantalla_' + nombre, null, [1024, 640], (g, w, h) => pinta(g, w, h));
    const q = tapa.parte('pant' + i, { en: [0, 0.122, 0.001] });
    q.plano({ tam: [0.33, 0.205], textura: t, emite: true, fuerza: 1.7 });
  });
  if (o.luz) p.luz({ en: [0, 0.25, 0.35], color: o.colorLuz, fuerza: o.fuerza, alcance: 3.5 });
  const g = p.fin();
  const ver = (n) => FASES.forEach((_, i) => { g.userData.partes['pant' + i].visible = i === n; });
  ver(o.fase);
  g.userData.fase = ver;
  return g;
});
