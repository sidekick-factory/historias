// Caseta de jardín (2,4 × 1,6 m, 2,5 m en la fachada) con tejado a un agua, puerta de dos hojas, cartel pintado a mano
// torcido, y dentro una bombilla desnuda y una telaraña. Centro de la planta en el origen; la puerta mira a +Z.
import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 2.4, D = 1.6, HF = 2.5, HB = 2.1;       // ancho, fondo, alto delante y detrás
const PW = 1.0, PH = 1.85;                         // hueco de la puerta

function cartelAMano(texto, fondo, color) {
  return texturaPropia('fachadas_cartel_mano:' + texto + fondo + color, null, [512, 160], (g, w, h, r) => {
    g.fillStyle = '#3a2417'; g.fillRect(0, 0, w, h);
    g.fillStyle = fondo; g.fillRect(8, 8, w - 16, h - 16);
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(8, 8, w - 16, (h - 16) * 0.4);
    // letras pintadas a brocha: cada una con su altura y su inclinación
    const letras = [...texto], paso = (w - 70) / letras.length;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    letras.forEach((l, i) => {
      const x = 35 + paso * (i + 0.5), y = h / 2 + 4 + (i % 2 ? 7 : -7) + r.entre(-4, 4), t = r.entre(-0.14, 0.14);
      g.save(); g.translate(x, y); g.rotate(t);
      g.font = `900 ${Math.round(h * r.entre(0.62, 0.72))}px Nunito, sans-serif`;
      g.lineWidth = 7; g.strokeStyle = 'rgba(0,0,0,0.35)'; g.strokeText(l, 2, 3);
      g.fillStyle = color; g.fillText(l, 0, 0);
      // chorreón de pintura
      if (i % 2 === 0) { g.fillRect(-4, h * 0.22, 7, r.entre(14, 30)); }
      g.restore();
    });
  });
}

function telarana(p, c, plano, dir) {
  // c = esquina [x, y, z]; plano 'fondo' (pared de atrás, ejes x,y) o 'lado' (pared lateral, ejes z,y); dir = ±1 hacia dentro del ancho
  const pt = (a, d) => {
    const u = Math.cos(a) * d * dir, v = -Math.sin(a) * d;
    return plano === 'fondo' ? [c[0] + u, c[1] + v, c[2]] : [c[0], c[1] + v, c[2] + u];
  };
  const radios = [0, 0.3, 0.6, 0.95, 1.25, 1.5];
  const R = 0.75;
  for (const a of radios) p.tubo({ puntos: [pt(a, 0), pt(a, R)], radio: 0.004, curva: false, color: '#f2f4ff', emite: '#dfe6ff', fuerza: 0.8, sombra: false, tinta: false, funde: true });
  for (const d of [0.2, 0.38, 0.56, 0.75]) {
    const pts = radios.map((a) => pt(a, d * (a === radios[0] || a === radios[radios.length - 1] ? 1 : 0.9)));
    p.tubo({ puntos: pts, radio: 0.0035, curva: false, color: '#f2f4ff', emite: '#dfe6ff', fuerza: 0.8, sombra: false, tinta: false, funde: true });
  }
}

registrar('fachadas_caseta', {
  mundo: 'comun',
  desc: 'Caseta de jardín de 2,4 × 1,6 m (2,5 m de alto) con tejado a un agua, puerta de dos hojas (partes.puerta con hoja_izq / hoja_der: rotation.y negativa la izquierda y positiva la derecha abren hacia fuera; `abierta` en grados), cartel pintado a mano torcido (partes.cartel, se mece), bombilla desnuda (partes.bombilla) y telaraña dentro. La puerta mira a +Z.',
  op: { texto: 'QUANTA', pared: '#e8d79c', puerta: '#1f8f93', tejado: '#9b3a2b', abierta: 0, fondoCartel: '#d93a2b', colorCartel: '#fff6dc', luz: true, viento: 0.045 },
}, (o) => {
  const p = new Pieza('fachadas_caseta', { tinta: 'edificio' });
  const madera = tex.tablones({ color: o.pared, junta: '#8a6a40', tablas: 5, metros: 1.2 });
  const suelo = tex.tablones({ color: '#a8794a', junta: '#3a2418', tablas: 6, metros: 1.5, vertical: false });
  // zócalo de ladrillos
  p.caja({ tam: [W + 0.14, 0.12, D + 0.14], en: [0, 0, 0], color: '#8d8a86' });
  // suelo interior
  p.caja({ tam: [W - 0.1, 0.06, D - 0.1], en: [0, 0.1, 0], textura: suelo, funde: true });
  // pared de delante con el hueco de la puerta
  p.muro({ tam: [W, HF, 0.1], en: [0, 0.12, D / 2 - 0.05], huecos: [{ x: 0, y: 0, ancho: PW, alto: PH }], textura: madera });
  // pared del fondo
  p.caja({ tam: [W, HB, 0.08], en: [0, 0.12, -D / 2 + 0.04], textura: madera, tinte: '#9c8e72' });
  // paredes laterales (trapecio: más alta delante)
  for (const s of [-1, 1]) p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [D / 2, HF], [-D / 2, HB]], fondo: 0.08, en: [s * (W / 2 - 0.04), 0.12, 0], gira: -90 * 1, textura: madera, tinte: '#a89a7c' });
  // esquinas y jambas
  for (const s of [-1, 1]) p.caja({ tam: [0.1, HF, 0.14], en: [s * (W / 2 - 0.02), 0.12, D / 2 - 0.05], color: '#b9945a' });
  p.caja({ tam: [PW + 0.2, 0.1, 0.14], en: [0, 0.12 + PH, D / 2 - 0.02], color: '#b9945a' });
  // tejado a un agua: delante más alto, con alero
  const a = Math.atan((HF - HB) / D);
  p.caja({ tam: [W + 0.4, 0.07, D + 0.5], centro: true, en: [0, (HF + HB) / 2 + 0.16, 0.04], gira: [-(a * 180) / Math.PI, 0, 0], textura: tex.chapa({ color: o.tejado, junta: '#4a1c16', paneles: 6, metros: 1.2 }) });
  p.caja({ tam: [W + 0.46, 0.09, 0.08], en: [0, HF + 0.04 + 0.12, D / 2 + 0.3], color: '#6e271d' });
  // barra de la canaleta y tubo de bajada
  p.cilindro({ radio: 0.035, alto: HB + 0.1, lados: 8, en: [W / 2 + 0.2, 0, -D / 2 - 0.05], color: '#707887' });
  // interior: viga y tablas
  p.caja({ tam: [W - 0.1, 0.07, 0.07], en: [0, 0.12 + HB - 0.12, -0.2], color: '#6e4a2c', sombra: false });
  // telaraña en el rincón del fondo, a la izquierda, y en la pared lateral
  telarana(p, [-W / 2 + 0.08, 0.12 + HB - 0.1, -D / 2 + 0.09], 'fondo', 1);
  telarana(p, [-W / 2 + 0.09, 0.12 + HB - 0.1, -D / 2 + 0.09], 'lado', 1);
  // araña colgando de un hilo
  const ax = -0.5, ay = 1.45, az = -0.55;
  p.tubo({ puntos: [[ax, 0.12 + HB - 0.1, az], [ax, ay + 0.05, az]], radio: 0.0035, curva: false, color: '#f2f4ff', emite: '#dfe6ff', fuerza: 0.8, sombra: false, tinta: false });
  p.esfera({ radio: 0.045, en: [ax, ay, az], color: '#1d1a24', lados: 8 });
  p.esfera({ radio: 0.03, en: [ax, ay + 0.045, az], color: '#1d1a24', lados: 8, funde: true });
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
    const dz = (k - 1.5) * 0.025;
    p.tubo({ puntos: [[ax, ay, az + dz], [ax + s * 0.06, ay + 0.045, az + dz + 0.01], [ax + s * 0.11, ay - 0.04, az + dz + 0.02]], radio: 0.004, color: '#1d1a24', lados: 4, funde: true, sombra: false });
  }
  p.esfera({ radio: 0.012, en: [ax - 0.018, ay + 0.012, az + 0.04], emite: '#ff6b6b', fuerza: 1.5, lados: 6, sombra: false });
  p.esfera({ radio: 0.012, en: [ax + 0.018, ay + 0.012, az + 0.04], emite: '#ff6b6b', fuerza: 1.5, lados: 6, sombra: false });

  // bombilla desnuda
  const b = p.parte('bombilla', { en: [0.18, 0.12 + HB - 0.1, -0.1] });
  b.tubo({ puntos: [[0, 0, 0], [0, -0.42, 0]], radio: 0.008, curva: false, color: '#1b1b22' });
  b.cilindro({ radio: 0.025, alto: 0.07, en: [0, -0.5, 0], lados: 8, color: '#2e2e38' });
  b.esfera({ radio: 0.09, en: [0, -0.6, 0], emite: '#fffbe0', fuerza: 9, lados: 12, sombra: false, tinta: false });
  if (o.luz) p.luz({ en: [0.18, 1.45, 0.05], color: '#ffe0a0', fuerza: 1.1, alcance: 4.2 });
  p.anima((t, g) => { const bo = g.userData.partes.bombilla; if (bo) bo.rotation.z = Math.sin(t * 1.7) * 0.05; });

  // puerta de dos hojas (pivotes en las jambas, bisagras fuera)
  const puerta = p.parte('puerta', { en: [0, 0.12, D / 2 - 0.02] });
  const hoja = (nombre, s) => {
    const h = puerta.parte(nombre, { en: [s * PW / 2, 0, 0] });
    const lw = PW / 2 - 0.01;
    h.caja({ tam: [lw, PH - 0.02, 0.05], en: [-s * lw / 2, 0.01, 0], textura: tex.tablones({ color: o.puerta, junta: '#0e3f44', tablas: 3, metros: 1.1 }) });
    h.caja({ tam: [lw - 0.04, 0.08, 0.02], en: [-s * lw / 2, 0.2, 0.03], color: '#14585d', funde: true });
    h.caja({ tam: [lw - 0.04, 0.08, 0.02], en: [-s * lw / 2, PH - 0.3, 0.03], color: '#14585d', funde: true });
    h.caja({ tam: [lw - 0.06, 0.07, 0.02], en: [-s * lw / 2, PH / 2 - 0.04, 0.03], gira: [0, 0, s * 52], color: '#14585d', funde: true });
    h.esfera({ radio: 0.03, en: [-s * (lw - 0.07), 0.95, 0.045], color: '#f1c24a', lados: 8 });
    h.caja({ tam: [0.14, 0.03, 0.02], en: [-s * 0.07, 0.12 + PH * 0.2, 0.04], color: '#2a2a33', funde: true });
    h.caja({ tam: [0.14, 0.03, 0.02], en: [-s * 0.07, 0.12 + PH * 0.8, 0.04], color: '#2a2a33', funde: true });
    return h;
  };
  hoja('hoja_izq', -1); hoja('hoja_der', 1);
  p.anima((t, g) => {
    const pa = g.userData.partes, r = (o.abierta * Math.PI) / 180;
    if (r && pa.hoja_izq) { pa.hoja_izq.rotation.y = -r; pa.hoja_der.rotation.y = r * 0.92; }
  });

  // cartel pintado a mano, torcido, colgado de un solo clavo en su extremo izquierdo
  const cw = 1.7, ch = 0.5;
  const c = p.parte('cartel', { en: [-cw / 2 - 0.0, 0.12 + HF - 0.1 - 0.02, D / 2 + 0.07] });
  c.caja({ tam: [cw + 0.06, ch + 0.06, 0.04], en: [cw / 2, -ch - 0.03, -0.0], color: '#6a4528' });
  c.plano({ tam: [cw, ch], en: [cw / 2, -ch / 2 - 0.03, 0.026], textura: cartelAMano(o.texto, o.fondoCartel, o.colorCartel), letrero: true, sombra: false });
  c.esfera({ radio: 0.025, en: [0.02, -0.03, 0.04], color: '#2a2a33', lados: 6 });
  c.cilindro({ radio: 0.012, alto: 0.2, en: [cw - 0.06, -ch - 0.05, -0.02], lados: 6, color: '#2a2a33', funde: true, gira: [0, 0, 0] });
  p.anima((t, g) => { const ca = g.userData.partes.cartel; if (ca) ca.rotation.z = -0.1 + Math.sin(t * 2.3) * o.viento + Math.sin(t * 5.1) * o.viento * 0.3; });
  return p.fin();
});
