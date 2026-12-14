// Pieza compartida «bueyfuego»: un buey de dibujos (2,6 m de largo, 1,6 m a la cruz, mira y corre hacia +X) con un haz de leña atado a
// cada cuerno. `llama: true` enciende los dos haces (emisivos que parpadean, SIN luz puntual: nunca gastan las 10 del plató).
//   ['bueyfuego', { en, gira, id, llama: true, anda: 0 }]   anda = zancadas por segundo (0 = quieto; 2.2 = galope)
//   `leña: false` lo deja sin haces (para el buey tranquilo del final). partes: cabeza, haz_i, haz_d, llama_i, llama_d, pata0..3
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('bueyfuego', { mundo: 'medieval', desc: 'Buey de dibujos con haces de leña (y llamas) en los cuernos, mira a +X; patas que andan con `anda`.', op: { llama: true, lena: true, anda: 0, color: '#b86b34', mancha: '#fff3dc', fase: 0 } }, (o) => {
  const p = new Pieza('bueyfuego');
  const c = o.color, m = o.mancha;
  p.esfera({ radio: 1, en: [0, 1.08, 0], escala: [0.98, 0.5, 0.42], lados: 18, color: c });
  p.esfera({ radio: 0.36, en: [0.52, 1.38, 0], escala: [1, 0.85, 0.95], lados: 12, color: c, funde: true });
  p.esfera({ radio: 0.4, en: [-0.62, 1.12, 0], escala: [1, 1.05, 1], lados: 12, color: c, funde: true });
  for (const s of [-1, 1]) {
    p.esfera({ radio: 0.26, en: [-0.2, 1.14, s * 0.36], escala: [1.3, 0.9, 0.35], lados: 10, color: m, funde: true });
    p.esfera({ radio: 0.17, en: [0.32, 0.95, s * 0.35], escala: [1.2, 0.9, 0.35], lados: 10, color: m, funde: true });
  }
  const cab = p.parte('cabeza', { en: [0.85, 1.28, 0] });
  cab.esfera({ radio: 0.3, en: [0.05, 0.02, 0], escala: [1.15, 0.95, 0.9], lados: 12, color: c });
  cab.esfera({ radio: 0.3, en: [0.42, -0.06, 0], escala: [1.05, 0.9, 0.82], lados: 12, color: c, funde: true });
  cab.esfera({ radio: 0.2, en: [0.68, -0.14, 0], escala: [0.9, 0.85, 1.05], lados: 12, color: '#f2a990' });
  for (const s of [-1, 1]) {
    cab.esfera({ radio: 0.04, en: [0.84, -0.12, s * 0.08], lados: 6, color: '#3a1e1e', funde: true });
    cab.esfera({ radio: 0.075, en: [0.46, 0.09, s * 0.2], lados: 10, color: '#ffffff' });
    cab.esfera({ radio: 0.042, en: [0.5, 0.09, s * 0.255], lados: 8, color: '#15101a', funde: true });
    cab.esfera({ radio: 0.13, en: [0.2, 0.12, s * 0.33], escala: [0.6, 0.35, 1], gira: [s * 20, 0, 0], lados: 8, color: m });
    cab.tubo({ puntos: [[0.3, 0.2, s * 0.14], [0.28, 0.33, s * 0.33], [0.42, 0.5, s * 0.42], [0.58, 0.58, s * 0.36]], radio: 0.05, lados: 6, color: '#f6ecd2' });
    if (o.lena) {
      const haz = cab.parte(s < 0 ? 'haz_i' : 'haz_d', { en: [0.58, 0.58, s * 0.36] });
      // haz de leña seca (tres palos cruzados) atado a la punta del cuerno
      haz.cilindro({ radio: 0.045, alto: 0.5, en: [0, -0.02, 0], gira: [0, 0, 8], lados: 6, color: '#7a4a24' });
      haz.cilindro({ radio: 0.04, alto: 0.46, en: [0.04, -0.02, 0.04], gira: [10, 0, -14], lados: 6, color: '#8a5a33' });
      haz.cilindro({ radio: 0.04, alto: 0.44, en: [-0.04, -0.02, -0.04], gira: [-10, 0, 14], lados: 6, color: '#6a4020' });
      haz.cilindro({ radio: 0.07, alto: 0.05, en: [0, 0.12, 0], lados: 8, color: '#2c1f24' });
      if (o.llama) {
        const ll = cab.parte(s < 0 ? 'llama_i' : 'llama_d', { en: [0.58, 0.82, s * 0.36] });
        ll.cilindro({ radio: 0.17, radio2: 0, alto: 0.48, en: [0, -0.06, 0], lados: 7, color: '#ff8a1c', emite: '#ff7a10', fuerza: 2.4, tinta: false, sombra: false });
        ll.cilindro({ radio: 0.12, radio2: 0, alto: 0.34, en: [0.13, -0.06, 0.05], gira: [0, 0, -18], lados: 6, color: '#ff6a10', emite: '#ff5a08', fuerza: 2.2, tinta: false, sombra: false });
        ll.cilindro({ radio: 0.11, radio2: 0, alto: 0.3, en: [-0.13, -0.06, -0.04], gira: [0, 0, 20], lados: 6, color: '#ff6a10', emite: '#ff5a08', fuerza: 2.2, tinta: false, sombra: false });
        ll.cilindro({ radio: 0.1, radio2: 0, alto: 0.3, en: [0, -0.04, 0.02], lados: 6, color: '#ffe066', emite: '#ffd23f', fuerza: 3, tinta: false, sombra: false });
      }
    }
  }
  const patas = [[0.6, 0.2], [0.6, -0.2], [-0.62, 0.2], [-0.62, -0.2]];
  patas.forEach(([x, dz], i) => {
    const pa = p.parte(`pata${i}`, { en: [x, 0.9, dz] });
    pa.cilindro({ radio: 0.11, radio2: 0.13, alto: 0.84, en: [0, -0.84, 0], lados: 8, color: c });
    pa.cilindro({ radio: 0.12, alto: 0.12, en: [0, -0.9, 0], lados: 8, color: '#2c1f24', funde: true });
  });
  p.tubo({ puntos: [[-0.95, 1.38, 0], [-1.08, 1.1, 0], [-1.06, 0.72, 0]], radio: 0.03, lados: 5, color: c });
  p.esfera({ radio: 0.08, en: [-1.06, 0.66, 0], escala: [0.8, 1.3, 0.8], lados: 8, color: '#2c1f24', funde: true });
  p.anima((t, g) => {
    const pt = g.userData.partes;
    const w = (t + o.fase) * Math.PI * 2 * o.anda;
    if (o.anda > 0) {
      patas.forEach((_, i) => { pt['pata' + i].rotation.z = 0.5 * Math.sin(w + (i === 0 || i === 3 ? 0 : Math.PI)); });
      g.position.y += 0;            // sin salto: el sitio lo manda el plano
      pt.cabeza.rotation.z = -0.1 + 0.08 * Math.sin(w * 2);
    }
    for (const n of ['llama_i', 'llama_d']) {
      if (!pt[n]) continue;
      const k = 1 + 0.18 * Math.sin(t * 17 + (n === 'llama_i' ? 0 : 2)) + 0.1 * Math.sin(t * 29);
      pt[n].scale.set(k, 0.9 + 0.3 * Math.sin(t * 13 + 1) + 0.15, k);
    }
  });
  return p.fin();
});
