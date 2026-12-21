// Montaña de cajas de cartón con el rótulo «44» a rotulador, hasta ~2,6 m, con polvo y telarañas.
// Origen: centro de la base. Ocupa x ∈ [-1.5, 1.7], z ∈ [-0.9, 1.0] (la cara buena mira a +Z).
import { Pieza, texturaPropia, util, registrar } from '../motor/src/motor.js';

const { azar, tono } = util;
const FUENTE = 'Nunito';

// rótulo A: etiqueta crema con «44» negro y borde rojo
function rotuloA() {
  return texturaPropia('garaje-rotulo44-a', null, [320, 240], (g, w, h) => {
    g.fillStyle = '#3a1d0e'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff3cf'; g.fillRect(8, 8, w - 16, h - 16);
    g.strokeStyle = '#d62f2f'; g.lineWidth = 10; g.strokeRect(22, 22, w - 44, h - 44);
    g.fillStyle = '#16100c'; g.font = `900 176px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('44', w / 2, h / 2 + 8);
  });
}
// rótulo B: «44» pintado a brocha directamente en el cartón (fondo transparente, recortado por alfa)
function rotuloB() {
  return texturaPropia('garaje-rotulo44-b', null, [320, 240], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.07);
    g.fillStyle = '#1a1210'; g.font = `900 200px ${FUENTE}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('44', 0, 8);
    g.strokeStyle = '#1a1210'; g.lineWidth = 12; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-100, 104); g.lineTo(104, 96); g.stroke();
    g.restore();
  });
}
// telaraña blanca sobre fondo transparente
function telarana() {
  return texturaPropia('garaje-telarana', null, [512, 512], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#ffffff'; g.lineCap = 'round';
    const cx = 0, cy = 0; // esquina superior izquierda: el origen del abanico
    const rayos = 7;
    g.lineWidth = 5;
    for (let i = 0; i <= rayos; i++) {
      const a = (i / rayos) * Math.PI / 2;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(Math.cos(a) * w * 1.05, Math.sin(a) * h * 1.05); g.stroke();
    }
    g.lineWidth = 4;
    for (let k = 1; k <= 6; k++) {
      const r = (k / 6) * w * 0.98;
      g.beginPath();
      for (let i = 0; i <= rayos; i++) {
        const a = (i / rayos) * Math.PI / 2;
        const rr = r * (1 - 0.08 * Math.sin(i * 2.1 + k));
        const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
        if (i) g.quadraticCurveTo(Math.cos(a - Math.PI / 4 / rayos * 2) * rr * 0.9, Math.sin(a - Math.PI / 4 / rayos * 2) * rr * 0.9, x, y); else g.moveTo(x, y);
      }
      g.stroke();
    }
  });
}

registrar('garaje_cajas44', {
  mundo: 'actual',
  desc: 'Montaña de cajas de cartón con el rótulo «44» (hasta ~2,6 m), polvo y telarañas. 3 m de ancho; la cara buena a +Z.',
  op: { semilla: 7, altura: 1.0 },
}, (o) => {
  const p = new Pieza('garaje_cajas44');
  const r = azar(o.semilla);
  const A = rotuloA(), B = rotuloB(), W = telarana();
  const CARTONES = ['#d9964e', '#e0a45c', '#cf8a42', '#e6b06a', '#c97f3a'];

  // una caja: centro (cx, base y, cz), tamaño, giro en Y; con rótulo al frente (y a la derecha si `lado`)
  const caja = (cx, y, cz, w, h, d, yaw, rot, lado, cubierta) => {
    const col = r.elige(CARTONES);
    p.caja({ tam: [w, h, d], en: [cx, y + h / 2, cz], gira: [0, yaw, 0], centro: true, color: col });
    const s = Math.sin(yaw * Math.PI / 180), c = Math.cos(yaw * Math.PI / 180);
    // cinta de embalar en la tapa y juntura de las solapas al frente
    p.caja({ tam: [0.08, 0.012, d + 0.004], en: [cx, y + h + 0.002, cz], gira: [0, yaw, 0], centro: true, color: '#efd9a3', funde: true });
    if (cubierta) p.plano({ suelo: true, tam: [w * 0.94, d * 0.9], en: [cx, y + h + 0.01, cz], gira: [0, yaw, 0], color: '#d9cdb8', funde: true, sombra: false });
    const fz = d / 2 + 0.006;
    p.plano({ tam: [w * 0.96, 0.025], en: [cx + s * fz, y + h * 0.9, cz + c * fz], gira: [0, yaw, 0], color: tono(col, 0.62), funde: true, sombra: false });
    if (rot === 'A') {
      const tw = Math.min(w * 0.72, 0.5), th = tw * 0.75;
      const f2 = d / 2 + 0.012;
      p.plano({ tam: [tw, th], en: [cx + s * f2, y + h * 0.5 - 0.01, cz + c * f2], gira: [0, yaw + r.entre(-2, 2), 0], textura: A, funde: true, sombra: false });
    } else if (rot === 'B') {
      const tw = Math.min(w * 0.86, 0.6), th = tw * 0.75;
      const f2 = d / 2 + 0.012;
      p.plano({ tam: [tw, th], en: [cx + s * f2, y + h * 0.5 - 0.01, cz + c * f2], gira: [0, yaw, 0], textura: B, alfa: 0.4, funde: true, sombra: false });
    }
    if (lado) {
      const f3 = w / 2 + 0.012, th = Math.min(d * 0.6, h * 0.82);
      p.plano({ tam: [th * 1.33, th], en: [cx + c * f3, y + h * 0.5, cz - s * f3], gira: [0, yaw + 90, 0], textura: B, alfa: 0.4, funde: true, sombra: false });
    }
    return col;
  };

  // columnas: fila de atrás (más alta) y fila de delante (escalonada)
  const xs = [-1.12, -0.56, 0, 0.56, 1.12];
  const traseras = [5, 5, 4, 4, 3];
  const delanteras = [4, 3, 3, 2, 1];
  const rotulos = ['A', 'B', 'A', 'A', 'B', 'A', 'B'];
  let n = 0;
  const fila = (cuantas, cz, d, tope) => {
    for (let i = 0; i < xs.length; i++) {
      let y = 0;
      for (let k = 0; k < cuantas[i]; k++) {
        const h = r.entre(0.46, 0.56) * o.altura, w = r.entre(0.54, 0.6);
        const yaw = r.entre(-5, 5) * (1 + k * 0.25);
        const rot = rotulos[n++ % rotulos.length];
        const arriba = k === cuantas[i] - 1;
        caja(xs[i] + r.entre(-0.03, 0.03), y, cz + r.entre(-0.03, 0.05), w, h, d, yaw, tope || k >= 0 ? rot : null, i === xs.length - 1 || (i === xs.length - 2 && k >= 2), arriba);
        y += h + 0.003;
      }
    }
  };
  fila(traseras, -0.38, 0.85, true);
  fila(delanteras, 0.42, 0.8, true);

  // cajas sueltas a los pies de la montaña
  caja(1.64, 0, 0.5, 0.6, 0.46, 0.7, -14, 'B', true, true);
  caja(1.5, 0, -0.35, 0.6, 0.5, 0.8, 8, 'A', true, true);
  // una caja abierta con cables y papeles asomando
  const ab = { x: -0.5, z: 0.98 };
  p.caja({ tam: [0.56, 0.34, 0.5], en: [ab.x, 0.17, ab.z], gira: [0, 12, 0], centro: true, color: '#d9964e' });
  for (const [dx, dz, c] of [[-0.12, 0.02, '#f6f1e2'], [0.1, -0.04, '#eadfc4'], [0.02, 0.1, '#fff8e8']]) p.caja({ tam: [0.28, 0.02, 0.2], en: [ab.x + dx, 0.36 + dz * 0.2, ab.z + dz], gira: [0, 40 * dx * 10, 6], centro: true, color: c });
  p.tubo({ puntos: [[ab.x - 0.1, 0.34, ab.z + 0.1], [ab.x - 0.25, 0.3, ab.z + 0.3], [ab.x - 0.1, 0.02, ab.z + 0.42], [ab.x + 0.2, 0.02, ab.z + 0.5]], radio: 0.013, lados: 5, color: '#1a1a22' });
  p.plano({ tam: [0.45, 0.17], en: [ab.x + 0.04 * 0, 0.22, ab.z + 0.265], gira: [0, 12, 0], textura: B, alfa: 0.4, funde: true, sombra: false });

  // polvo en el suelo alrededor
  p.plano({ suelo: true, tam: [3.4, 2.4], en: [0.1, 0.012, 0.2], color: '#c9a67c', sombra: false, tinta: false });

  // telarañas: en lo alto contra la pared del fondo y colgando del borde de la pila
  const web = (x, y, z, s, gx, gy, gz) => p.plano({ tam: [s, s], en: [x, y, z], gira: [gx, gy, gz], textura: W, alfa: 0.35, dobleCara: true, sombra: false, tinta: false });
  web(-1.15, 2.62, 0.12, 0.9, -8, 0, 0);
  web(0.55, 2.1, 0.2, 0.7, -12, 0, 90);
  web(1.2, 1.45, 0.78, 0.55, 0, -12, 180);
  web(-0.15, 1.08, 0.88, 0.45, 0, 0, 0);
  web(-1.35, 1.35, 0.7, 0.5, -10, 80, 20);
  return p.fin();
});
