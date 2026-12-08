// corte_peces: un banco de peces de colores de dibujos que nadan solos (anima, función pura de t). Cada pez es una parte
// (`pez1` …) con su cola (`pez1_cola`) que coletea. Coordenadas del mundo relativas al origen de la pieza.
//   modo 'vaiven': van y vienen dentro de `zona` (x0..x1) y se dan la vuelta en los extremos (para los lados de la cresta).
//   modo 'cruza':  cruzan de x0 a x1 (o al revés si `vel` < 0) y vuelven a salir por el otro lado.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar, tono, mezclaColor } = util;
const mod = (a, b) => ((a % b) + b) % b;

registrar('corte_peces', {
  mundo: 'comun',
  desc: 'Banco de peces de colores que nadan solos a lo largo de X (vaivén o cruzando). `n`, `zona: [x0, x1]`, `alto: [y0, y1]`, `hondo: [z0, z1]`, `tam` (largo de un pez).',
  op: { n: 4, zona: [-4, 4], alto: [0, 1], hondo: [-0.5, 0.5], tam: 0.5, vel: 0.9, modo: 'vaiven', colores: ['#ff8a1f', '#ffd23f', '#3fd0c9', '#ff5fa2', '#9b6bff'], semilla: 1 },
}, (o) => {
  const p = new Pieza('corte_peces');
  const r = azar(o.semilla);
  const peces = [];
  for (let i = 0; i < o.n; i++) {
    const s = o.tam * r.entre(0.75, 1.2);
    const col = o.colores[Math.floor(r() * o.colores.length) % o.colores.length];
    const aleta = mezclaColor(col, '#ffffff', 0.35);
    const y = r.entre(o.alto[0], o.alto[1]), z = r.entre(o.hondo[0], o.hondo[1]);
    const pez = p.parte(`pez${i + 1}`, { en: [0, y, z] });
    // cuerpo, tripa clara, aletas y ojos (a los dos lados)
    pez.esfera({ radio: s * 0.5, lados: 14, en: [0, 0, 0], escala: [1, 0.62, 0.4], color: col });
    pez.esfera({ radio: s * 0.36, lados: 10, en: [s * 0.04, -s * 0.1, 0], escala: [1, 0.45, 0.5], color: mezclaColor(col, '#fff6d8', 0.55), funde: true, sombra: false });
    if (r() < 0.55) for (const dx of [-0.08, 0.14]) pez.cilindro({ radio: s * 0.27, alto: s * 0.07, lados: 12, en: [dx * s, 0, 0], gira: [0, 0, 90], escala: [1, 1, 0.82], centro: true, color: '#ffffff', funde: true, sombra: false });
    pez.extrusion({ forma: [[-s * 0.12, s * 0.27], [s * 0.18, s * 0.27], [-s * 0.22, s * 0.48]], fondo: s * 0.05, color: aleta });
    for (const lado of [1, -1]) {
      pez.esfera({ radio: s * 0.1, lados: 8, en: [s * 0.27, s * 0.06, lado * s * 0.16], color: '#ffffff', tinta: false, sombra: false });
      pez.esfera({ radio: s * 0.055, lados: 6, en: [s * 0.3, s * 0.06, lado * s * 0.2], color: '#14101e', tinta: false, sombra: false });
    }
    const cola = pez.parte(`pez${i + 1}_cola`, { en: [-s * 0.45, 0, 0] });
    cola.extrusion({ forma: [[0.02 * s, 0], [-s * 0.34, s * 0.26], [-s * 0.26, 0], [-s * 0.34, -s * 0.26]], fondo: s * 0.06, color: aleta });
    peces.push({ nombre: `pez${i + 1}`, y, f: r() * 6.283, k: r.entre(0.8, 1.2), u: r() });
  }
  const [x0, x1] = o.zona, c = (x0 + x1) / 2, A = Math.max(0.1, (x1 - x0) / 2 - o.tam * 0.5), L = x1 - x0;
  const animar = (t, gr) => {
    for (const pz of peces) {
      const pt = gr.userData.partes[pz.nombre], cola = gr.userData.partes[pz.nombre + '_cola'];
      if (!pt) continue;
      let x, dir;
      if (o.modo === 'cruza') {
        x = x0 + mod(o.vel * pz.k * t + pz.u * L, L);
        dir = o.vel >= 0 ? 1 : -1;
      } else {
        const w = (o.vel * pz.k) / A, a = w * t + pz.f;
        x = c + A * Math.sin(a);
        dir = Math.cos(a) >= 0 ? 1 : -1;
      }
      pt.position.x = x;
      pt.position.y = pz.y + 0.07 * Math.sin(t * 1.7 + pz.f);
      pt.rotation.y = dir > 0 ? 0 : Math.PI;
      pt.rotation.z = 0.08 * Math.sin(t * 1.7 + pz.f + 1.2);
      if (cola) cola.rotation.y = 0.45 * Math.sin(t * 9 * pz.k + pz.f);
    }
  };
  p.anima(animar);
  return p.fin();
});
