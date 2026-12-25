// Pieza compartida: el Puente de Brooklyn (estilizado). El puente corre a lo largo de Z: la cámara, en el paseo (+Z),
// mira hacia −Z y ve la torre de piedra con sus arcos apuntados, los cables y las péndolas. El TABLERO está en y = 0
// (las torres bajan `bajo` m por debajo para tocar el agua). Torre 1 en z = 0, torre 2 en z = −vano.
// En el muelle se pone de lado con gira: 90, lejos y a escala pequeña, subida `bajo` m para que las pilas toquen el suelo.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

const PIEDRA = '#c9b08d', ACERO = '#4a4f66', CABLE = '#2f3347';

// arco apuntado: polígono (en el plano XY) centrado en x0, base en y0, ancho w, arranque s, flecha a
function arco(x0, y0, w, s, a, n = 9) {
  const R = (w * w / 4 + a * a) / w, phiMax = Math.asin(Math.min(1, a / R));
  const izq = [], der = [];
  for (let i = 0; i <= n; i++) {
    const f = phiMax * (i / n);
    izq.push([x0 - w / 2 + R - R * Math.cos(f), y0 + s + R * Math.sin(f)]);
    der.push([x0 + w / 2 - R + R * Math.cos(f), y0 + s + R * Math.sin(f)]);
  }
  // sentido antihorario: base izq → base der → arco derecho (sube) → apice → arco izquierdo (baja)
  return [[x0 - w / 2, y0], [x0 + w / 2, y0], ...der, ...izq.reverse().slice(1)];
}

registrar('puente_brooklyn', {
  mundo: 'comun',
  desc: 'Puente de Brooklyn estilizado: dos torres de piedra con arcos apuntados, cables, péndolas y tablero (y = 0), a lo largo de Z; la torre 1 en z = 0 y la 2 en z = −vano. `bajo`: cuánto bajan las torres bajo el tablero.',
  op: { alto: 30, ancho: 19, vano: 70, bajo: 16, largo: 62, ancho_tablero: 15, piedra: PIEDRA },
}, (o) => {
  const p = new Pieza('puente_brooklyn', { tinta: 'edificio' });
  const H = o.alto, W = o.ancho, D = 5.2, B = o.bajo, V = o.vano, L = o.largo, TW = o.ancho_tablero;
  const sill = tex.sillares({ color: o.piedra, columnas: 4 });

  // ---- torres (silueta con tres arcos apuntados y dos ventanas altas)
  const torre = (z) => {
    const agu = [
      arco(0, 0, 3.6, 4.6, 2.8),           // paso del paseo peatonal (centro)
      arco(-5.6, 0, 5.2, 5.2, 4.0),         // calzada izquierda
      arco(5.6, 0, 5.2, 5.2, 4.0),          // calzada derecha
      arco(-5.6, H - 11, 2.0, 2.2, 1.6),    // ventanas altas
      arco(5.6, H - 11, 2.0, 2.2, 1.6),
      arco(0, H - 11, 2.0, 2.2, 1.6),
    ];
    p.extrusion({ forma: [[-W / 2, -B], [W / 2, -B], [W / 2, H], [-W / 2, H]], agujeros: agu, fondo: D, en: [0, 0, z], textura: sill });
    p.caja({ tam: [W + 1.0, 1.0, D + 1.0], en: [0, H, z], textura: sill });                 // cornisa
    p.caja({ tam: [W + 0.6, 0.6, D + 0.6], en: [0, H - 5, z], color: '#b59a76' });         // imposta
    p.caja({ tam: [W + 0.6, 0.6, D + 0.6], en: [0, H - 14.5, z], color: '#b59a76' });
    for (const sx of [-1, 1]) p.caja({ tam: [1.4, 1.6, 1.4], en: [sx * (W / 2 - 0.4), H + 1.0, z], textura: sill });  // remates
  };
  torre(0); torre(-V);

  // ---- tablero
  const z0 = L, z1 = -(V + L), len = z0 - z1, zc = (z0 + z1) / 2;
  p.caja({ tam: [TW, 0.5, len], en: [0, -0.5, zc], textura: tex.adoquin({ color: '#8f8a88' }), tinta: false });
  p.caja({ tam: [4.2, 0.12, len], en: [0, 0.0, zc], textura: tex.tablones({ color: '#a9703c', tablas: 5, metros: 3 }), tinta: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.9, 1.7, len], en: [sx * (TW / 2 + 0.2), -1.7, zc], color: ACERO });
  // barandilla del paseo
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.14, 0.12, len], en: [sx * (TW / 2 - 0.2), 1.0, zc], color: ACERO, tinta: false });
    for (let z = z0; z > z1; z -= 4) p.caja({ tam: [0.1, 1.0, 0.1], en: [sx * (TW / 2 - 0.2), 0, z], color: ACERO, tinta: false });
  }

  // ---- cables principales (catenaria entre torres; hacia el viandante, tramo de anclaje)
  const sy = H - 1.2, xc = W / 2 - 1.1;
  for (const sx of [-1, 1]) {
    const x = sx * xc, pts = [];
    for (let i = 0; i <= 14; i++) {                    // vano central
      const k = i / 14, z = -V * k, y = 5.5 + (sy - 5.5) * Math.pow(2 * k - 1, 2);
      pts.push([x + (TW / 2 - 0.2 - xc) * sx * (1 - Math.pow(2 * k - 1, 2)) * -0.0, y, z]);
    }
    p.tubo({ puntos: pts, radio: 0.2, color: CABLE, lados: 6 });
    const ant = [];
    for (let i = 0; i <= 10; i++) { const k = i / 10, z = k * L; ant.push([x + (sx * (TW / 2 - 0.2) - x) * k, sy - (sy - 2.5) * Math.pow(k, 1.4), z]); }
    p.tubo({ puntos: ant, radio: 0.2, color: CABLE, lados: 6 });
    const ant2 = [];
    for (let i = 0; i <= 10; i++) { const k = i / 10, z = -V - k * L; ant2.push([x + (sx * (TW / 2 - 0.2) - x) * k, sy - (sy - 2.5) * Math.pow(k, 1.4), z]); }
    p.tubo({ puntos: ant2, radio: 0.2, color: CABLE, lados: 6 });
    // péndolas verticales del vano central
    for (let z = -4; z > -V + 3; z -= 4.5) {
      const k = -z / V, y = 5.5 + (sy - 5.5) * Math.pow(2 * k - 1, 2);
      p.caja({ tam: [0.06, y, 0.06], en: [x, 0.5, z], color: CABLE, tinta: false });
    }
    // abanico de tirantes desde la cabeza de cada torre (el dibujo clásico del puente)
    for (const zt of [0, -V]) for (const dir of [1, -1]) for (let j = 1; j <= 7; j++) {
      const zz = zt + dir * j * 7.0;
      if (zz > L || zz < z1) continue;
      if (zt === 0 && dir === -1 && zz < -V + 4) continue;
      if (zt === -V && dir === 1 && zz > -4) continue;
      p.tubo({ puntos: [[x, sy - 0.8, zt], [sx * (TW / 2 - 0.2), 0.7, zz]], radio: 0.045, color: CABLE, curva: false, lados: 4, tapas: false, tinta: false });
    }
  }
  return p.fin();
});
