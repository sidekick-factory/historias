// Vida del corte: algas, coral, peces, burbujas y el bajío (la franja clara que se ve sobre la barra desde arriba).
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar, tono } from '../motor/src/util.js';

registrar('arena_alga', { mundo: 'naturaleza', desc: 'Mata de algas (n hojas de tubo que se mecen). `alto` 1,4 m; origen en la base; partes.hoja0..n.', op: { alto: 1.4, n: 4, color: '#2fc99a', semilla: 1 } }, (o) => {
  const p = new Pieza('arena_alga', { tinta: 'objeto' });
  const r = azar(o.semilla), fase = [];
  for (let i = 0; i < o.n; i++) {
    const h = p.parte('hoja' + i, { en: [(i - (o.n - 1) / 2) * 0.16, 0, r.entre(-0.1, 0.1)] });
    const H = o.alto * r.entre(0.7, 1.1), lean = r.entre(-0.35, 0.35);
    const pts = [[0, 0, 0], [lean * 0.3, H * 0.35, 0], [-lean * 0.2, H * 0.7, 0], [lean * 0.6, H, 0]];
    h.tubo({ puntos: pts, radio: 0.065, lados: 6, color: tono(o.color, r.entre(0.85, 1.12)) });
    fase.push(r.entre(0, 6.28));
  }
  p.anima((t, g) => { fase.forEach((f, i) => { g.userData.partes['hoja' + i].rotation.z = Math.sin(t * 1.3 + f) * 0.14; }); });
  return p.fin();
});

registrar('arena_coral', { mundo: 'naturaleza', desc: 'Coral ramificado de ~0,8 m (ramas de tubo con punta redonda). Origen en la base.', op: { color: '#ff5d8f', alto: 0.8, semilla: 1 } }, (o) => {
  const p = new Pieza('arena_coral', { tinta: 'objeto' });
  const r = azar(o.semilla);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.28 + r.entre(-0.3, 0.3), H = o.alto * r.entre(0.6, 1.0), d = r.entre(0.12, 0.3);
    p.tubo({ puntos: [[0, 0, 0], [Math.cos(a) * d * 0.5, H * 0.5, Math.sin(a) * d * 0.5], [Math.cos(a) * d, H, Math.sin(a) * d]], radio: 0.075, lados: 6, color: tono(o.color, r.entre(0.9, 1.1)) });
    p.esfera({ radio: 0.11, lados: 7, en: [Math.cos(a) * d, H + 0.05, Math.sin(a) * d], color: tono(o.color, 1.2) });
  }
  p.esfera({ radio: 0.3, lados: 8, media: true, en: [0, -0.02, 0], color: tono(o.color, 0.8) });
  return p.fin();
});

// Pez de dibujos que nada de un lado a otro de su tramo (x ± amplitud); mira a +X cuando va a la derecha.
registrar('arena_pez', { mundo: 'naturaleza', desc: 'Pez de 0,45 m que nada solo de un lado a otro (amplitud en x), con vaivén; origen = centro de su recorrido. `amplitud`, `periodo` s, `fase`. partes.pez.', op: { color: '#ff9f2e', color2: '#ffffff', amplitud: 2.5, periodo: 9, fase: 0, tam: 1 } }, (o) => {
  const p = new Pieza('arena_pez', { tinta: 'objeto' });
  const h = p.parte('pez', { en: [0, 0, 0] });
  const s = o.tam;
  h.esfera({ radio: 0.22 * s, lados: 12, escala: [1.5, 0.85, 0.4], color: o.color });
  h.esfera({ radio: 0.08 * s, lados: 8, en: [0.05 * s, 0, 0], escala: [0.7, 1.6, 0.5], color: o.color2, funde: true });
  h.extrusion({ forma: [[0, 0], [-0.26 * s, 0.17 * s], [-0.26 * s, -0.17 * s]], fondo: 0.05, en: [-0.3 * s, 0, 0], color: tono(o.color, 0.85) });
  h.esfera({ radio: 0.045 * s, lados: 8, en: [0.22 * s, 0.05 * s, 0.1 * s], color: '#ffffff', funde: true });
  h.esfera({ radio: 0.022 * s, lados: 6, en: [0.24 * s, 0.05 * s, 0.13 * s], color: '#1a1030', funde: true, tinta: false });
  p.anima((t, g) => {
    const w = ((t / o.periodo) + o.fase) * 6.2832, c = Math.cos(w);
    const q = g.userData.partes.pez;
    q.position.x = Math.sin(w) * o.amplitud;
    q.position.y = Math.sin(w * 3) * 0.12;
    q.rotation.y = c >= 0 ? 0 : Math.PI;
    q.rotation.z = Math.sin(w * 6) * 0.06;
  });
  return p.fin();
});

registrar('arena_burbujas', { mundo: 'naturaleza', desc: 'Columna de burbujas que suben solas (n burbujas, hasta `alto` m desde el origen).', op: { n: 7, alto: 3.2, semilla: 1 } }, (o) => {
  const p = new Pieza('arena_burbujas', { tinta: 'objeto' });
  const r = azar(o.semilla), datos = [];
  for (let i = 0; i < o.n; i++) {
    const h = p.parte('b' + i, { en: [0, 0, 0] });
    h.esfera({ radio: r.entre(0.05, 0.11), lados: 8, color: '#e4f8ff', emite: '#bfe8ff', fuerza: 0.5, sombra: false });
    datos.push({ x: r.entre(-0.25, 0.25), z: r.entre(-0.2, 0.2), f: i / o.n, v: r.entre(0.7, 1.1) });
  }
  p.anima((t, g) => {
    datos.forEach((d, i) => {
      const u = (((t * 0.22 * d.v + d.f) % 1) + 1) % 1;
      g.userData.partes['b' + i].position.set(d.x + Math.sin(u * 14 + i) * 0.1, u * o.alto, d.z);
    });
  });
  return p.fin();
});

// Bajío: franja turquesa translúcida pegada a la superficie del agua, con la forma de la barra, que se ve desde arriba.
registrar('arena_bajio', { mundo: 'comun', desc: 'Franja turquesa translúcida sobre el agua (pegada a y = +0,04) que marca desde arriba dónde está la barra: de x = −9 a +5,6 y 5,4 m de ancho, punta redondeada hacia +X. Origen en el eje de la barra.', op: { color: '#58f0d4', opacidad: 0.28 } }, (o) => {
  const p = new Pieza('arena_bajio', { tinta: 'suelo' });
  const forma = [];
  for (let k = 0; k <= 20; k++) { const a = Math.PI / 2 - (k / 20) * Math.PI; forma.push([5.4 + Math.cos(a) * 2.7 * 0.8, Math.sin(a) * 2.7]); }
  forma.push([-9, -2.7], [-9, 2.7]);
  const f2 = forma.map(([x, y]) => [x, y]);
  p.extrusion({ forma: f2, fondo: 0.02, en: [0, 0.04, 0], gira: [-90, 0, 0], color: o.color, cristal: o.opacidad, sombra: false });
  return p.fin();
});
