// La Torre Eiffel de dibujos: cuatro patas de celosía con sus arcos, dos plataformas, el fuste y la aguja.
// Pieza compartida por los platós torre, hotel (maqueta y ventana), chatarreria y calle. Se registra UNA vez aquí:
//   import '../piezas/torre-eiffel.js';   y luego   ['torre-eiffel', { en: [0, 0, -40], alto: 60, id: 'torre' }]
// Opciones: alto (m, toda la torre con la aguja), color, luces (bombillas que brillan, para la noche), oxido (manchas).
import { Pieza, tex, texturaPropia, registrar, THREE } from '../motor/src/motor.js';

const celosia = (color, H) => texturaPropia('torre-eiffel-celosia-' + color + '-' + H, H / 26, 256, (g, w, h) => {
  const c = new THREE.Color(color);
  const css = (k) => `rgb(${Math.round(Math.min(1, c.r * k) * 255)},${Math.round(Math.min(1, c.g * k) * 255)},${Math.round(Math.min(1, c.b * k) * 255)})`;
  g.fillStyle = css(1.0); g.fillRect(0, 0, w, h);
  // cruces de San Andrés (celosía) y montantes, más oscuros
  g.strokeStyle = css(0.55); g.lineWidth = w * 0.07;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke();
  g.lineWidth = w * 0.09; g.strokeRect(0, 0, w, h);
  g.fillStyle = css(1.25); g.fillRect(w * 0.47, h * 0.47, w * 0.06, h * 0.06);
});

const Y = new THREE.Vector3(0, 1, 0), _q = new THREE.Quaternion(), _q45 = new THREE.Quaternion().setFromAxisAngle(Y, Math.PI / 4), _e = new THREE.Euler();
const grados = (r) => (r * 180) / Math.PI;
/** Un tramo de 4 caras (pirámide truncada) entre dos puntos, con las caras alineadas a los ejes. */
function tramo(p, a, b, ra, rb, textura, extra = {}) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  _q.setFromUnitVectors(Y, d.clone().normalize()).multiply(_q45);
  _e.setFromQuaternion(_q, 'YXZ');
  const m = A.clone().add(B).multiplyScalar(0.5);
  p.cilindro({ radio: ra * Math.SQRT2, radio2: rb * Math.SQRT2, alto: L, lados: 4, centro: true, en: m.toArray(), gira: [grados(_e.x), grados(_e.y), grados(_e.z)], textura, ...extra });
}

registrar('torre-eiffel', {
  mundo: 'comun',
  desc: 'Torre Eiffel de dibujos (alto total con aguja; 60 m por defecto): cuatro patas de celosía con arcos, dos plataformas, fuste y aguja. Mira a +Z. `luces` enciende bombillas doradas (noche). Para maqueta: alto 0.7.',
  op: { alto: 60, color: '#c0703c', luces: false, oxido: false },
}, (o) => {
  const H = o.alto, p = new Pieza('torre-eiffel', { tinta: 'edificio' });
  const t = celosia(o.color, H); // celdas de H/26 m
  const oscuro = new THREE.Color(o.color).multiplyScalar(0.62).getStyle();
  const B = 0.2 * H, h1 = 0.2 * H, b1 = 0.115 * H, h2 = 0.39 * H, b2 = 0.062 * H, h3 = 0.88 * H, b3 = 0.016 * H;
  const rp1 = 0.026 * H, rp1b = 0.02 * H; // grosor de las patas abajo/arriba
  const w = (y) => b1 + (B - b1) * Math.pow(Math.max(0, 1 - y / h1), 1.5); // media anchura de la torre a la altura y (curva)
  // 1) las cuatro patas de abajo, que se curvan hacia dentro (cuatro tramos)
  const ys = [0, 0.3, 0.58, 0.82, 1].map((k) => k * h1);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    for (let i = 0; i < ys.length - 1; i++) {
      const r = (k) => rp1 + (rp1b - rp1) * (ys[k] / h1);
      tramo(p, [sx * w(ys[i]), ys[i], sz * w(ys[i])], [sx * w(ys[i + 1]), ys[i + 1], sz * w(ys[i + 1])], r(i), r(i + 1), t, i ? { funde: true } : {});
    }
    p.caja({ tam: [rp1 * 3.2, 0.012 * H, rp1 * 3.2], en: [sx * B, 0, sz * B], color: '#d9cdb8' });
  }
  // 2) los arcos de las cuatro caras, en el plano inclinado de cada cara, de pata a pata
  const nArco = 16, yA = 0.07 * H, yB = 0.168 * H;
  for (const [sx, sz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    const pts = [];
    for (let i = 0; i <= nArco; i++) {
      const ang = (-1 + (2 * i) / nArco) * Math.PI / 2, y = yA + (yB - yA) * Math.cos(ang);
      const lado = Math.sin(ang) * (w(y) - rp1 * 1.3), cara = w(y) + rp1 * 0.4;
      pts.push(sz ? [lado, y, sz * cara] : [sx * cara, y, lado]);
    }
    p.tubo({ puntos: pts, radio: 0.0055 * H, color: oscuro, lados: 6 });
  }
  // 3) primera plataforma con su barandilla de celosía
  p.caja({ tam: [b1 * 2.5, 0.022 * H, b1 * 2.5], en: [0, h1 - 0.006 * H, 0], color: oscuro });
  p.caja({ tam: [b1 * 2.34, 0.05 * H, b1 * 2.34], en: [0, h1 + 0.012 * H, 0], textura: t });
  // 4) las cuatro patas del segundo tramo
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) tramo(p, [sx * b1 * 0.88, h1 + 0.05 * H, sz * b1 * 0.88], [sx * b2, h2, sz * b2], rp1b * 0.8, rp1b * 0.55, t);
  // 5) segunda plataforma
  p.caja({ tam: [b2 * 2.6, 0.016 * H, b2 * 2.6], en: [0, h2 - 0.004 * H, 0], color: oscuro });
  p.caja({ tam: [b2 * 2.4, 0.034 * H, b2 * 2.4], en: [0, h2 + 0.01 * H, 0], textura: t });
  // 6) el fuste, que se estrecha hasta arriba (las cuatro aristas se juntan)
  tramo(p, [0, h2 + 0.04 * H, 0], [0, h3, 0], b2 * 0.95, b3, t);
  // 7) la cabina de arriba, la linterna y la aguja
  p.caja({ tam: [b3 * 3.2, 0.018 * H, b3 * 3.2], en: [0, h3 - 0.004 * H, 0], color: oscuro });
  p.cilindro({ radio: b3 * 1.05, radio2: b3 * 0.7, alto: 0.04 * H, lados: 8, en: [0, h3 + 0.01 * H, 0], color: o.color });
  p.cilindro({ radio: b3 * 0.45, radio2: b3 * 0.12, alto: 0.08 * H, lados: 6, en: [0, h3 + 0.048 * H, 0], color: oscuro });
  // 8) manchas de óxido (opcional)
  if (o.oxido) {
    for (const [x, y, z, s] of [[B * 0.8, 0.08, B * 0.82, 0.05], [-b1 * 1.0, 0.3, b1 * 0.95, 0.04], [b2 * 0.6, 0.55, b2 * 0.7, 0.03], [-B * 0.72, 0.13, B * 0.7, 0.045]]) {
      p.esfera({ radio: s * H * 0.5, achata: 0.35, en: [x, y * H, z + s * H * 0.05], color: '#7a3a1e', tinta: false, sombra: false });
    }
  }
  // 9) bombillas doradas (de noche): por las aristas del fuste y las plataformas
  if (o.luces) {
    const bomb = { emite: '#ffd36b', fuerza: 2.4, tinta: false, sombra: false };
    for (let i = 0; i <= 18; i++) {
      const k = i / 18, y = h2 + 0.04 * H + k * (h3 - h2 - 0.04 * H), r = b2 * 0.95 + (b3 - b2 * 0.95) * k + 0.004 * H;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.esfera({ radio: 0.006 * H, en: [sx * r, y, sz * r], ...bomb });
    }
    for (const [hh, bb] of [[h1 + 0.062 * H, b1 * 1.18], [h2 + 0.044 * H, b2 * 1.21]]) {
      for (let i = 0; i < 8; i++) {
        const u = -1 + (2 * i + 1) / 8;
        for (const [x, z] of [[u * bb, bb], [u * bb, -bb], [bb, u * bb], [-bb, u * bb]]) p.esfera({ radio: 0.0045 * H, en: [x, hh, z], ...bomb });
      }
    }
    p.esfera({ radio: 0.008 * H, en: [0, H * 0.995, 0], emite: '#fff1c2', fuerza: 3, tinta: false, sombra: false });
  }
  return p.fin();
});
