// Pieza del plató «monasterio»: ventana arqueada de muro grueso con cielo estrellado detrás, alféizar y postigos abiertos.
// Va en el hueco de la pared del fondo: origen = centro de la BASE del hueco, en el plano interior del muro (z = 0 es la cara interior).
// Opciones: ancho 1.2, alto 2.0 (con el arco incluido), grosor 0.5 (el del muro), postigos true, semilla 3.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const cielo = (semilla) => texturaPropia('monasterio-cielo:' + semilla, null, [512, 1024], (g, w, h, r) => {
  const d = g.createLinearGradient(0, 0, 0, h);
  d.addColorStop(0, '#07093a'); d.addColorStop(0.55, '#1a2480'); d.addColorStop(1, '#4a45b0');
  g.fillStyle = d; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 150; i++) {
    const x = r() * w, y = r() * h * 0.82, s = r() < 0.12 ? r.entre(3, 5) : r.entre(1.2, 2.6);
    g.fillStyle = r() < 0.2 ? '#ffe6a0' : '#ffffff'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    if (s > 3) { g.fillRect(x - s * 2.4, y - 0.8, s * 4.8, 1.6); g.fillRect(x - 0.8, y - s * 2.4, 1.6, s * 4.8); }
  }
  // tejados y cipreses de Roma, en silueta
  g.fillStyle = '#150f3c';
  g.beginPath(); g.moveTo(0, h);
  let x = 0; const ys = [0.9, 0.86, 0.88, 0.84, 0.89, 0.87];
  for (let i = 0; i < 9; i++) { const y = h * ys[i % ys.length], x2 = x + w / 9; g.lineTo(x, y); g.lineTo(x + (x2 - x) * 0.5, y - 14); g.lineTo(x2, y); x = x2; }
  g.lineTo(w, h); g.closePath(); g.fill();
  for (const cx of [w * 0.18, w * 0.8]) { g.beginPath(); g.moveTo(cx - 14, h * 0.9); g.quadraticCurveTo(cx, h * 0.7, cx + 14, h * 0.9); g.fill(); }
}, semilla);

registrar('monasterio_ventana', {
  mundo: 'comun',
  desc: 'Ventana arqueada de celda: cielo nocturno con estrellas al fondo del hueco, alféizar de piedra y dos postigos abiertos. Origen: centro de la base del hueco, cara interior del muro.',
  op: { ancho: 1.2, alto: 2.0, grosor: 0.5, postigos: true, semilla: 3 },
}, (o) => {
  const p = new Pieza('monasterio_ventana');
  const w = o.ancho, h = o.alto, G = o.grosor;
  p.plano({ tam: [w + 0.5, h + 0.5], en: [0, h / 2 + 0.1, -G + 0.03], textura: cielo(o.semilla), letrero: true, sombra: false });
  // alféizar de piedra que sobresale por dentro
  p.caja({ tam: [w + 0.3, 0.07, 0.3], en: [0, -0.02, -0.02], textura: tex.sillares({ color: '#d8c8b0', metros: 1 }) });
  // postigos de madera abiertos (bisagra en los bordes del hueco)
  if (o.postigos) for (const s of [-1, 1]) {
    const th = 72 * Math.PI / 180, ancho = w * 0.48, alto = h - w * 0.25;
    const bis = [s * (w / 2 + 0.02), 0.05, 0.02];
    const d = [-s * Math.cos(th), 0, Math.sin(th)];
    p.caja({ tam: [ancho, alto, 0.045], en: [bis[0] + d[0] * ancho / 2, bis[1], bis[2] + d[2] * ancho / 2], gira: [0, s * 72, 0], textura: tex.tablones({ color: '#8a4f28', metros: 1, tablas: 3 }) });
    p.caja({ tam: [ancho, 0.05, 0.07], en: [bis[0] + d[0] * ancho / 2, bis[1] + alto * 0.2, bis[2] + d[2] * ancho / 2], gira: [0, s * 72, 0], color: '#3a2a22', funde: true });
    p.caja({ tam: [ancho, 0.05, 0.07], en: [bis[0] + d[0] * ancho / 2, bis[1] + alto * 0.75, bis[2] + d[2] * ancho / 2], gira: [0, s * 72, 0], color: '#3a2a22', funde: true });
  }
  return p.fin();
});
