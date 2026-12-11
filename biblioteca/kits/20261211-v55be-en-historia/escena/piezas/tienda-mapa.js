import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

// Mapa de campaña extendido sobre la mesa (el origen es el punto del tablero: ponlo a y = 0,75).
function texMapa() {
  return texturaPropia('tienda-mapa', null, [640, 320], (g, w, h, r) => {
    g.fillStyle = '#e9d3a0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(150,105,50,${r.entre(0.03, 0.09)})`; g.beginPath(); g.ellipse(r() * w, r() * h, r.entre(20, 80), r.entre(10, 40), r() * 3, 0, 7); g.fill(); }
    // colinas: curvas de nivel (la meseta de Pratzen, al centro)
    for (let k = 0; k < 5; k++) {
      g.strokeStyle = `rgba(120,70,30,${0.9 - k * 0.12})`; g.lineWidth = 3;
      g.beginPath(); g.ellipse(w * 0.55, h * 0.48, 150 - k * 28, 70 - k * 12, -0.15, 0, 7); g.stroke();
    }
    // arroyo azul serpenteante
    g.strokeStyle = '#2f78c8'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(20, h * 0.8);
    for (let x = 20; x < w; x += 40) g.lineTo(x, h * 0.78 + Math.sin(x * 0.03) * 22); g.stroke();
    g.strokeStyle = '#2f78c8'; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.28, 0); g.bezierCurveTo(w * 0.3, h * 0.3, w * 0.22, h * 0.55, w * 0.3, h * 0.79); g.stroke();
    // caminos y flechas de avance
    g.setLineDash([12, 9]); g.strokeStyle = '#7a3a1c'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(40, h * 0.22); g.quadraticCurveTo(w * 0.4, h * 0.05, w * 0.92, h * 0.3); g.stroke(); g.setLineDash([]);
    const flecha = (x0, y0, x1, y1, c) => {
      g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 11; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1 + Math.cos(a) * 26, y1 + Math.sin(a) * 26);
      g.lineTo(x1 + Math.cos(a + 2.5) * 24, y1 + Math.sin(a + 2.5) * 24); g.lineTo(x1 + Math.cos(a - 2.5) * 24, y1 + Math.sin(a - 2.5) * 24); g.fill();
    };
    flecha(w * 0.8, h * 0.62, w * 0.62, h * 0.5, '#b8322a');
    flecha(w * 0.78, h * 0.3, w * 0.64, h * 0.4, '#b8322a');
    flecha(w * 0.12, h * 0.55, w * 0.3, h * 0.45, '#2347a6');
    // pueblitos
    g.fillStyle = '#5b3a29'; for (const [x, y] of [[0.12, 0.2], [0.82, 0.78], [0.45, 0.85], [0.9, 0.14]]) g.fillRect(w * x, h * y, 22, 16);
    g.strokeStyle = '#5b3a29'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    g.strokeStyle = '#c28a2a'; g.lineWidth = 3; g.strokeRect(16, 16, w - 32, h - 32);
  });
}

registrar('tienda_mapa', { mundo: 'comun', desc: 'Mapa de campaña de 1,7 × 0,85 m tumbado sobre una mesa (origen en el tablero), con fichas azules, rojas y blancas. id sugerido: mapa.', op: { largo: 1.7, ancho: 0.85 } }, (o) => {
  const p = new Pieza('tienda_mapa');
  p.caja({ tam: [o.largo, 0.012, o.ancho], en: [0, 0.002, 0], color: '#c9a45a', sombra: false });
  p.plano({ suelo: true, tam: [o.largo - 0.02, o.ancho - 0.02], en: [0, 0.0145, 0], textura: texMapa(), sombra: false, funde: true });
  const ficha = (x, z, c) => { p.caja({ tam: [0.1, 0.05, 0.05], en: [x, 0.012, z], color: c }); p.caja({ tam: [0.1, 0.012, 0.05], en: [x, 0.062, z], color: '#f6eedb', funde: true }); };
  for (const [x, z] of [[-0.62, 0.12], [-0.5, 0.2], [-0.62, 0.28], [-0.7, -0.1]]) ficha(x, z, '#2347a6');
  for (const [x, z] of [[0.45, 0.2], [0.58, 0.05], [0.45, -0.1], [0.62, 0.3]]) ficha(x, z, '#b8322a');
  for (const [x, z] of [[0.12, -0.2], [0.26, -0.28]]) ficha(x, z, '#f1ede0');
  // un compás de latón y un banderín clavado
  p.cilindro({ radio: 0.01, alto: 0.26, lados: 6, en: [0.05, 0.012, 0.2], color: '#6b4a2a' });
  p.caja({ tam: [0.12, 0.07, 0.01], en: [0.11, 0.2, 0.2], color: '#e8b830' });
  return p.fin();
});
