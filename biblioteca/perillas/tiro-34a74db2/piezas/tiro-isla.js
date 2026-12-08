// Plató «tiro»: el suelo de la isla detrás de las murallas (terrazas de piedra) y el muelle del puerto.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;

registrar('tiro_isla', {
  mundo: 'medieval',
  desc: 'Terrazas de la isla: cada bloque [x0, z0, x1, z1, y] es una plataforma de sillares de y = -1 a y, con su suelo de losas encima.',
  op: { bloques: [[-10, -20, 10, -1, 3]], color: '#d9b57a', suelo: '#ecd3a0' },
}, (o) => {
  const p = new Pieza('tiro_isla', { tinta: 'edificio' });
  const muro = tex.sillares({ color: o.color, filas: 3, columnas: 2, metros: 2.4, semilla: 4 });
  const losa = tex.adoquin({ color: o.suelo, junta: tono(o.suelo, 0.72), n: 5, metros: 3, semilla: 2 });
  for (const [x0, z0, x1, z1, y] of o.bloques) {
    const w = x1 - x0, d = z1 - z0;
    p.caja({ tam: [w, y + 1, d], en: [(x0 + x1) / 2, -1, (z0 + z1) / 2], textura: muro });
    p.plano({ suelo: true, tam: [w - 0.02, d - 0.02], en: [(x0 + x1) / 2, y + 0.015, (z0 + z1) / 2], textura: losa, funde: true, tinta: false });
  }
  return p.fin();
});

registrar('tiro_muelle', {
  mundo: 'medieval',
  desc: 'Muelle de piedra del puerto (largo × fondo, a `alto` sobre el agua) con bolardos y escalones; el borde de atraque mira a +Z.',
  op: { largo: 18, fondo: 8, alto: 1.2, color: '#cfae78' },
}, (o) => {
  const p = new Pieza('tiro_muelle', { tinta: 'edificio' });
  const t = tex.sillares({ color: o.color, filas: 2, columnas: 3, metros: 1.6, semilla: 7 });
  p.caja({ tam: [o.largo, o.alto + 1, o.fondo], en: [0, -1, -o.fondo / 2], textura: t });
  p.caja({ tam: [o.largo + 0.1, 0.18, 0.5], en: [0, o.alto, -0.2], color: tono(o.color, 1.08) });
  const n = Math.round(o.largo / 3.5);
  for (let i = 0; i < n; i++) {
    const x = -o.largo / 2 + ((i + 0.5) * o.largo) / n;
    p.cilindro({ radio: 0.18, radio2: 0.14, alto: 0.55, en: [x, o.alto + 0.18, -0.35], lados: 8, color: '#6e4a2c' });
    p.esfera({ radio: 0.2, en: [x, o.alto + 0.75, -0.35], achata: 0.6, lados: 8, color: '#6e4a2c', funde: true });
  }
  for (let k = 0; k < 4; k++) p.caja({ tam: [1.6, 0.3, 0.45], en: [o.largo / 2 - 1.2, o.alto - 0.3 * (k + 1), 0.22 + k * 0.45], color: tono(o.color, 0.95 - k * 0.04) });
  return p.fin();
});

registrar('tiro_espuma', {
  mundo: 'naturaleza',
  desc: 'Franja de espuma blanca que lame la base de un muro a lo largo de X (`largo`), pegada al agua; las manchas laten solas.',
  op: { largo: 12, ancho: 1.4, n: 14, semilla: 1 },
}, (o) => {
  const p = new Pieza('tiro_espuma', { tinta: 'suelo' });
  const r = util.azar(o.semilla);
  const ondas = [];
  for (let i = 0; i < o.n; i++) {
    const x = -o.largo / 2 + ((i + r()) * o.largo) / o.n, rad = r.entre(0.4, 0.9) * o.ancho;
    const h = p.parte('e' + i, { en: [x, 0.05, r.entre(0.1, 0.6)] });
    h.esfera({ radio: rad, achata: 0.06, lados: 10, color: '#f4fbff', tinta: false, sombra: false });
    h.esfera({ radio: rad * 0.55, achata: 0.08, en: [rad * 0.6, 0.02, rad * 0.5], lados: 8, color: '#ffffff', tinta: false, sombra: false });
    ondas.push([r() * 6.28, r.entre(0.7, 1.3)]);
  }
  p.anima((t, g) => {
    const ps = g.userData.partes;
    for (let i = 0; i < o.n; i++) {
      const [f, v] = ondas[i], k = 0.75 + 0.3 * Math.sin(t * 1.8 * v + f);
      const e = ps['e' + i]; if (e) e.scale.set(k, 1, k);
    }
  });
  return p.fin();
});

registrar('tiro_gaviotas', {
  mundo: 'naturaleza',
  desc: 'Bandada de `n` gaviotas blancas que dan vueltas despacio alrededor del origen (radio `radio`), batiendo las alas.',
  op: { n: 5, radio: 9, alto: 2.5, tam: 1, semilla: 2 },
}, (o) => {
  const p = new Pieza('tiro_gaviotas');
  const r = util.azar(o.semilla), datos = [];
  for (let i = 0; i < o.n; i++) {
    const b = p.parte('g' + i, { en: [0, 0, 0] });
    const s = o.tam * r.entre(0.8, 1.2);
    b.esfera({ radio: 0.16 * s, escala: [2.2, 1, 1], lados: 8, color: '#ffffff' });
    b.cilindro({ radio: 0.05 * s, radio2: 0, alto: 0.16 * s, centro: true, en: [0.4 * s, 0, 0], gira: [0, 0, -90], lados: 5, color: '#f2a531', funde: true });
    for (const lado of [1, -1]) {
      const a = b.parte('ala' + i + (lado > 0 ? 'd' : 'i'), { en: [0, 0.03, lado * 0.08 * s] });
      a.caja({ tam: [0.3 * s, 0.03, 0.75 * s], en: [0, 0, lado * 0.37 * s], color: '#f6f8ff' });
      a.caja({ tam: [0.2 * s, 0.035, 0.2 * s], en: [-0.04, 0, lado * 0.68 * s], color: '#3a3a4a', funde: true });
    }
    datos.push([r() * 6.28, r.entre(0.12, 0.22) * (r() < 0.3 ? -1 : 1), r.entre(0.6, 1) * o.radio, r.entre(-1, 1) * o.alto, r() * 6.28]);
  }
  p.anima((t, g) => {
    const ps = g.userData.partes;
    for (let i = 0; i < o.n; i++) {
      const [f, v, rr, y, fa] = datos[i], a = f + t * v;
      const b = ps['g' + i];
      b.position.set(Math.cos(a) * rr, y + Math.sin(t * 0.7 + f) * 0.4, Math.sin(a) * rr * 0.5);
      b.rotation.set(0, -a + (v > 0 ? -Math.PI / 2 : Math.PI / 2), 0);
      const aleteo = Math.sin(t * 7 + fa) * 0.5;
      ps['ala' + i + 'd'].rotation.x = aleteo; ps['ala' + i + 'i'].rotation.x = -aleteo;
    }
  });
  return p.fin();
});
