// La isla de Tiro con su castillo y las olas que llegan por la derecha y rompen contra ella.
import { Pieza, hacer, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

// Isla: origen en el centro, a nivel del agua (y = 0); el montículo baja hasta el lecho (y = −5,5). Castillo entero encima.
registrar('arena_isla', { mundo: 'medieval', desc: 'Isla amurallada de Tiro: montículo rocoso (13 m en la base, 10 m a flor de agua, sube hasta +0,55 m) con corona de espuma, el castillo del kit (8 × 7 m, torres con bandera púrpura) y antorchas en la puerta. Origen en el centro, a nivel del agua; luz cálida en el portón.', op: { bandera: '#8e3fb0' } }, (o) => {
  const p = new Pieza('arena_isla', { tinta: 'edificio' });
  const r = azar(3);
  const tr = [[[6.9, -5.5], [6.2, -3.6]], [[6.2, -3.6], [5.6, -1.8]], [[5.6, -1.8], [5.3, -0.3], [5.1, 0.5]]];
  const cr = ['#6a3a9a', '#a04aa8', '#d0705a'];
  tr.forEach((seg, i) => p.torno({ perfil: [[0.001, seg[0][1]], ...seg, [0.001, seg[seg.length - 1][1]]], lados: 22, plana: true, color: cr[i], escala: [1, 1, 0.9] }));
  p.torno({ perfil: [[0.001, 0.52], [5.3, 0.52], [5.5, 0.34], [5.9, 0.02]], lados: 22, plana: true, color: '#f4d98c', funde: false, escala: [1, 1, 0.9] });
  // espuma a flor de agua
  p.esfera({ radio: 6.7, lados: 24, achata: 0.006, en: [0, 0.05, 0], escala: [1, 1, 0.9], color: '#e6f7ff', emite: '#9fd8ff', fuerza: 0.5, tinta: false, sombra: false });
  // rocas alrededor de la orilla
  for (let i = 0; i < 7; i++) {
    const a = r.entre(0, 6.28), rad = r.entre(5.2, 6.2);
    p.esfera({ radio: r.entre(0.35, 0.7), lados: 7, plana: true, en: [Math.cos(a) * rad, r.entre(-0.1, 0.2), Math.sin(a) * rad * 0.9], escala: [1.2, 0.8, 1], color: r() < 0.5 ? '#8a6aa8' : '#c28a5c' });
  }
  const castillo = hacer('castillo', { ancho: 26, fondo: 22, alto: 9, bandera: o.bandera, tejado: '#8e3fb0', color: '#d9d2c6' });
  p.pon(castillo, { en: [0, 0.55, -0.2], escala: 0.31 });
  // antorchas del portón (llama que emite) y luz cálida sobre la fachada
  for (const s of [-1, 1]) {
    p.cilindro({ radio: 0.05, alto: 1.2, en: [s * 1.1, 0.55, 3.6], color: '#5a3a24', lados: 6 });
    p.esfera({ radio: 0.17, lados: 8, en: [s * 1.1, 1.85, 3.6], color: '#ffd45a', emite: '#ffb030', fuerza: 2.8, tinta: false, sombra: false });
  }
  p.luz({ en: [0, 2.2, 5.0], color: '#ffb347', fuerza: 2.4, alcance: 11 });
  return p.fin();
});

// Olas: arcos de espuma centrados en la isla que se cierran hacia ella desde la derecha. Origen = centro de la isla.
const N = 6, R0 = 24;
registrar('arena_olas', { mundo: 'comun', desc: 'Seis crestas de espuma (arcos centrados en el origen, que va en la isla) que se estrechan hacia ella desde la derecha y rompen contra la orilla; solo hay olas a la derecha (el resto, agua en calma). Se mueven solas; partes.arco0..5 (escala x,z = radio/24; escala y = altura de la cresta) para dirigirlas con alFotograma.', op: { periodo: 4.2 } }, (o) => {
  const p = new Pieza('arena_olas', { tinta: 'suelo' });
  const r = azar(9);
  for (let i = 0; i < N; i++) {
    const h = p.parte('arco' + i, { en: [0, 0, 0] });
    const pts = [], aplas = [];
    for (let k = 0; k <= 16; k++) {
      const th = ((-66 + (k / 16) * (66 + 22)) * Math.PI) / 180;
      pts.push([Math.cos(th) * R0, 0.1 + 0.09 * Math.sin(k * 1.7 + i), Math.sin(th) * R0]);
    }
    h.tubo({ puntos: pts, radio: 0.5, lados: 8, color: '#58b8ff', emite: '#3f98ff', fuerza: 0.7, sombra: false });
    h.tubo({ puntos: pts.map(([x, y, z]) => [x, y + 0.3, z]), radio: 0.26, lados: 8, color: '#f6fdff', emite: '#cdeeff', fuerza: 1.2, sombra: false });
    // grumos de espuma sueltos sobre la cresta
    for (let k = 0; k < 7; k++) {
      const q = pts[Math.floor(r() * pts.length)];
      h.esfera({ radio: r.entre(0.3, 0.5), lados: 7, en: [q[0], q[1] + 0.55, q[2]], achata: 0.6, color: '#ffffff', tinta: false, sombra: false });
    }
  }
  p.anima((t, g) => {
    for (let i = 0; i < N; i++) {
      const u = (((t / o.periodo + i / N) % 1) + 1) % 1;
      const s = (24 - 17 * u) / R0;                         // el radio baja de 24 a 7 m
      const alto = Math.min(1, u / 0.08) * Math.min(1, (1 - u) / 0.14);   // nace y se deshace al romper
      g.userData.partes['arco' + i].scale.set(s, Math.max(0.001, alto), s);
    }
  });
  return p.fin();
});
