// Plató «mapa»: el dique visto desde el cielo: una franja recta de piedra de 4 m de ancho a lo largo de Z, con escollera
// de rocas a los dos lados y antorchas alternas. Origen = su centro (a nivel del agua). `largo` hacia los dos lados en Z.
// partes.llamas: las llamas de las antorchas; se encienden solas de noche (cuando las luces puntuales cuentan enteras).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono, azar } = util;

registrar('mapa_dique', {
  mundo: 'medieval',
  desc: 'Dique de piedra del mapa cenital: franja de `ancho` m a lo largo de Z (`largo`), con escollera y antorchas (partes.llamas, solo de noche).',
  op: { largo: 66.7, ancho: 4, alto: 1.0, color: '#b8a27a', antorchas: 13 },
}, (o) => {
  const p = new Pieza('mapa_dique', { tinta: 'edificio' });
  const r = azar(8), L = o.largo, W = o.ancho, A = o.alto;
  p.caja({ tam: [W, A + 0.6, L], en: [0, -0.6, 0], textura: tex.sillares({ color: o.color, metros: 1.3, filas: 3, semilla: 3 }) });
  p.plano({ suelo: true, tam: [W - 0.9, L - 0.3], en: [0, A + 0.015, 0], textura: tex.tierra({ color: '#dcc79c', metros: 3, piedras: 30 }), tinta: false, funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.3, 0.16, L], en: [s * (W / 2 - 0.25), A, 0], color: tono(o.color, 0.86), funde: true });
  // escollera
  for (const s of [-1, 1]) for (let z = -L / 2 + 0.4; z < L / 2 - 0.2; z += 1.25) {
    for (const fila of [0, 1]) {
      const x = s * (W / 2 + 0.35 + fila * 0.9 + r.entre(-0.15, 0.2));
      p.esfera({ radio: r.entre(0.45, 0.8) * (fila ? 0.85 : 1), achata: 0.6, en: [x, fila ? 0.05 : 0.3, z + r.entre(-0.4, 0.4) + fila * 0.6], lados: 6, plana: true, color: tono('#a8926c', r.entre(0.82, 1.12)) });
    }
  }
  // montoncitos de piedra y sacos de la obra, encima
  for (const [x, z] of [[0.6, L / 2 - 6], [-0.7, L / 2 - 14], [0.5, -L / 2 + 9]]) {
    for (let k = 0; k < 4; k++) p.esfera({ radio: r.entre(0.25, 0.4), achata: 0.7, en: [x + r.entre(-0.35, 0.35), A + 0.15, z + r.entre(-0.5, 0.5)], lados: 6, plana: true, color: tono('#9d8a68', r.entre(0.9, 1.1)) });
  }
  // antorchas alternas
  const llamas = p.parte('llamas');
  const n = o.antorchas;
  for (let i = 0; i < n; i++) {
    const z = -L / 2 + 2 + (i * (L - 4)) / (n - 1), s = i % 2 ? 1 : -1, x = s * (W / 2 - 0.25);
    p.cilindro({ radio: 0.09, alto: 1.7, en: [x, A, z], lados: 5, color: '#5a3a22' });
    p.cilindro({ radio: 0.16, radio2: 0.24, alto: 0.25, en: [x, A + 1.7, z], lados: 6, color: '#4a4a60', funde: true });
    llamas.esfera({ radio: 0.5, en: [x, A + 2.15, z], lados: 8, emite: '#ff9a3a', fuerza: 3.6, tinta: false, sombra: false });
    llamas.esfera({ radio: 0.26, en: [x, A + 2.35, z], lados: 6, emite: '#fff1b0', fuerza: 4.2, tinta: false, sombra: false, funde: true });
    llamas.cilindro({ radio: 1.3, alto: 0.03, en: [x * 0.45, A + 0.03, z], lados: 16, emite: '#ff9a3a', fuerza: 0.45, color: '#5a3a20', tinta: false, sombra: false, funde: true });
  }
  const ref = p.luz({ en: [0, A + 4, 0], color: '#ffb35a', fuerza: 3, alcance: 16 });
  p.luz({ en: [0, A + 4, L / 2 - 9], color: '#ffb35a', fuerza: 3, alcance: 16, parpadea: 0.2 });
  p.luz({ en: [0, A + 4, -L / 2 + 9], color: '#ffb35a', fuerza: 3, alcance: 16, parpadea: 0.2 });
  p.anima((t, g) => {
    const k = ref.userData.fuerza ? ref.intensity / ref.userData.fuerza : 1;
    g.userData.partes.llamas.visible = k > 0.7;
  });
  return p.fin();
});
