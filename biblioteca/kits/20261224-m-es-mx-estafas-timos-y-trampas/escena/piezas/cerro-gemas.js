// cerro_gemas: un corro de piedras preciosas diminutas esparcidas por el suelo (blancas, rojas, azules, verdes) que emiten,
// con destellos en cruz. `n` gemas en `zona` [ancho, fondo] centrado en `en`. partes.d0..d(n-1): los destellos, que titilan solos.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('cerro-gemas', { mundo: 'comun', desc: 'Corro de gemas pequeñas que brillan sobre el suelo (n gemas en zona [ancho, fondo]); destellos que titilan (partes.d0...).', op: { n: 22, zona: [3, 2], semilla: 1, tam: 1, destellos: 7 } }, (o) => {
  const p = new Pieza('cerro-gemas', { tinta: 'objeto' });
  const r = azar(o.semilla);
  const COL = [['#ffffff', '#e6f6ff'], ['#ff2a44', '#ff6070'], ['#3a7dff', '#7fb0ff'], ['#2fe0a0', '#8cffd8'], ['#ffffff', '#fff6d0'], ['#ff2a44', '#ff8c9a']];
  const ptos = [];
  for (let i = 0; i < o.n; i++) {
    const x = r.entre(-0.5, 0.5) * o.zona[0], z = r.entre(-0.5, 0.5) * o.zona[1], q = r.entre(0.02, 0.04) * o.tam, c = COL[i % COL.length];
    p.esfera({ radio: q, lados: 5, plana: true, en: [x, q * 0.5, z], escala: [1, 0.85, 1], gira: [r.entre(-20, 20), r() * 360, r.entre(-20, 20)], color: c[0], emite: c[0], fuerza: 1.9, tinta: false });
    p.esfera({ radio: q * 0.4, lados: 4, plana: true, en: [x - q * 0.2, q * 0.95, z + q * 0.3], color: '#ffffff', emite: c[1], fuerza: 2.6, tinta: false, sombra: false });
    ptos.push([x, q, z, c]);
  }
  for (let i = 0; i < o.destellos; i++) {
    const [x, q, z, c] = ptos[Math.floor(r() * ptos.length)];
    const L = r.entre(0.16, 0.3) * o.tam;
    const d = p.parte('d' + i, { en: [x, q + L * 0.5, z + 0.05] });
    d.caja({ tam: [L, 0.012 * o.tam, 0.003], centro: true, en: [0, 0, 0], color: '#ffffff', emite: c[1], fuerza: 2.4, tinta: false, sombra: false });
    d.caja({ tam: [0.012 * o.tam, L, 0.003], centro: true, en: [0, 0, 0], color: '#ffffff', emite: c[1], fuerza: 2.4, tinta: false, sombra: false });
  }
  const nd = o.destellos;
  p.anima((t, g) => {
    const P = g.userData.partes; if (!P) return;
    for (let i = 0; i < nd; i++) { const d = P['d' + i]; if (!d) continue; const s = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.6 + i * 2.1)); d.scale.set(s, s, s); }
  });
  return p.fin();
});
