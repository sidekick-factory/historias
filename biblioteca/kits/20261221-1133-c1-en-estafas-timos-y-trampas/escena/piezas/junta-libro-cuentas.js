// junta_libro_cuentas: libro mayor gigante (0,9 m abierto) apoyado inclinado hacia la cámara, páginas llenas de columnas de
// cifras minúsculas e ilegibles. Origen: borde inferior del libro, centrado (apóyalo sobre una mesa).
// partes.tapa = la mitad izquierda (portada + hojas): rotation.z = 0 abierto, -Math.PI cerrado (se cierra sobre la derecha).
// partes.cuerpo = todo el libro (para inclinarlo más o menos). Cerrado enseña «ACCOUNTS 1870» en oro.
import { Pieza, tex, registrar, texturaPropia } from '../motor/src/motor.js';

const SERIF = '"Times New Roman", Georgia, "DejaVu Serif", serif';

function pagina(lado) {
  return texturaPropia('junta:libro:pagina:' + lado, null, [520, 740], (g, w, h, r) => {
    g.fillStyle = '#f1e3bb'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,80,30,${r() * 0.07})`; g.fillRect(r() * w, r() * h, 2 + r() * 10, 2 + r() * 10); }
    // sombra del lomo
    const gr = g.createLinearGradient(lado ? 0 : w, 0, lado ? 70 : w - 70, 0); gr.addColorStop(0, 'rgba(60,35,10,0.35)'); gr.addColorStop(1, 'rgba(60,35,10,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // reglas horizontales
    g.strokeStyle = 'rgba(40,70,140,0.45)'; g.lineWidth = 1;
    for (let y = 70; y < h - 20; y += 17) { g.beginPath(); g.moveTo(14, y); g.lineTo(w - 14, y); g.stroke(); }
    // columnas con doble filete rojo-pardo
    const cols = [18, 70, 150, 240, 330, 420, 500];
    g.strokeStyle = 'rgba(150,40,40,0.7)'; g.lineWidth = 2;
    for (const x of cols) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, h - 16); g.stroke(); }
    g.beginPath(); g.moveTo(14, 40); g.lineTo(w - 14, 40); g.stroke();
    g.fillStyle = '#2a2018'; g.font = `700 12px ${SERIF}`;
    // cifras diminutas, ilegibles
    for (let y = 82; y < h - 22; y += 17) {
      for (let c = 1; c < cols.length; c++) {
        if (r() < 0.12) continue;
        const n = (Math.floor(r() * 9000000) + 100000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + (10 + Math.floor(r() * 89));
        g.textAlign = 'right'; g.fillText(c === 1 ? String(1 + Math.floor(r() * 99)) : n, cols[c] - 4 + (c === 1 ? 0 : 0), y);
      }
    }
    // cabecera minúscula
    g.textAlign = 'center'; g.font = `900 15px ${SERIF}`; g.fillText('ACCOUNTS  \u00b7  CONTRACTS  \u00b7  CHAIRS  \u00b7  PLASTER', w / 2, 28);
    // tachones, manchas de tinta y garabatos
    g.strokeStyle = 'rgba(25,25,70,0.75)'; g.lineWidth = 2;
    for (let k = 0; k < 9; k++) {
      const y = 90 + Math.floor(r() * 36) * 17;
      g.beginPath(); g.moveTo(cols[1 + Math.floor(r() * 4)], y - 4); g.bezierCurveTo(200 + r() * 60, y - 14, 300 + r() * 60, y + 8, 440 + r() * 60, y - 5); g.stroke();
    }
    for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(20,20,80,${0.25 + r() * 0.3})`; g.beginPath(); g.ellipse(40 + r() * 440, 60 + r() * 640, 5 + r() * 14, 4 + r() * 10, r() * 3, 0, 7); g.fill(); }
  }, lado ? 3 : 7);
}

function portada() {
  return texturaPropia('junta:libro:portada', null, [520, 740], (g, w, h) => {
    g.fillStyle = '#2d5a45'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#e0b030'; g.lineWidth = 8; g.strokeRect(24, 24, w - 48, h - 48);
    g.lineWidth = 3; g.strokeRect(44, 44, w - 88, h - 88);
    g.fillStyle = '#e0b030'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 62px ${SERIF}`; g.fillText('ACCOUNTS', w / 2, h * 0.38);
    g.font = `900 92px ${SERIF}`; g.fillText('1870', w / 2, h * 0.52);
    g.fillRect(90, h * 0.62, w - 180, 5);
    g.font = `700 34px ${SERIF}`; g.fillText('COUNTY BOARD', w / 2, h * 0.7);
  });
}

registrar('junta_libro_cuentas', { mundo: 'comun', desc: 'Libro mayor gigante abierto (0,9 m), inclinado hacia cámara, páginas de cifras ilegibles; partes.tapa (rotation.z 0 abierto, -π cerrado) y partes.cuerpo.', op: { ancho: 0.9, largo: 0.62, inclina: 62, cuero: '#2d5a45', oro: '#e0b030' } }, (o) => {
  const p = new Pieza('junta_libro_cuentas');
  const W2 = o.ancho / 2, L = o.largo, t = 0.07, c = 0.014, zc = -L / 2 - 0.01;
  const cu = p.parte('cuerpo', { en: [0, 0.02, 0], gira: [o.inclina, 0, 0] });
  // calzo escondido detrás
  p.caja({ tam: [0.5, 0.44, 0.05], en: [0, 0.0, -0.27], color: '#3a2a1c' });
  // mitad derecha (fija)
  cu.caja({ tam: [W2 + 0.03, c, L + 0.03], en: [(W2 - 0.03) / 2 + 0.0, 0, zc], color: o.cuero });
  cu.caja({ tam: [W2, t, L], en: [W2 / 2, c, zc], color: '#efe3c0' });
  cu.caja({ tam: [W2 - 0.01, 0.003, L - 0.01], en: [W2 / 2, c + t * 0.5, zc], color: '#c9b583', funde: true });
  cu.plano({ tam: [W2 - 0.02, L - 0.03], suelo: true, en: [W2 / 2 + 0.003, c + t + 0.002, zc], textura: pagina(1), letrero: true, sombra: false });
  cu.caja({ tam: [0.06, c + t - 0.004, L + 0.03], en: [-0.0, 0, zc], color: o.cuero });          // lomo, a ras de las hojas
  // esquineras doradas de la derecha
  for (const sz of [-1, 1]) cu.caja({ tam: [0.07, c + 0.004, 0.07], en: [W2 - 0.02, 0, zc + sz * (L / 2 - 0.02)], color: o.oro, funde: true });
  // mitad izquierda = tapa (bisagra en el lomo, a la altura de las hojas)
  const ty = c + t;
  const tp = cu.parte('tapa', { en: [0, ty, 0] });
  tp.caja({ tam: [W2, t, L], en: [-W2 / 2, -t, zc], color: '#efe3c0' });
  tp.caja({ tam: [W2 - 0.01, 0.003, L - 0.01], en: [-W2 / 2, -t * 0.5, zc], color: '#c9b583', funde: true });
  tp.caja({ tam: [W2 + 0.03, c, L + 0.03], en: [-(W2 - 0.03) / 2 - 0.0, -t - c, zc], color: o.cuero });
  tp.plano({ tam: [W2 - 0.02, L - 0.03], suelo: true, en: [-W2 / 2 - 0.003, 0.002, zc], textura: pagina(0), letrero: true, sombra: false });
  tp.plano({ tam: [W2 + 0.03, L + 0.03], suelo: true, en: [-(W2 - 0.03) / 2, -t - c - 0.003, zc], gira: [180, 0, 0], textura: portada(), letrero: true, sombra: false });
  for (const sz of [-1, 1]) tp.caja({ tam: [0.07, c + 0.004, 0.07], en: [-W2 + 0.02, -t - c - 0.002, zc + sz * (L / 2 - 0.02)], color: o.oro, funde: true });
  return p.fin();
});
