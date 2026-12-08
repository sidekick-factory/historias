// Brulote: barco incendiario ennegrecido con llamas que bailan y un charco de luz naranja.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

function llama(q, k) {
  const perfil = (s) => [[0, 0], [0.22 * s, 0.08 * s], [0.26 * s, 0.25 * s], [0.16 * s, 0.5 * s], [0.06 * s, 0.7 * s], [0, 0.85 * s]];
  q.torno({ perfil: perfil(k), lados: 8, emite: '#ff3d0a', fuerza: 1.9, tinta: false, sombra: false });
  q.torno({ perfil: perfil(k * 0.62), lados: 7, en: [0.12 * k, 0, 0.05 * k], emite: '#ff8a14', fuerza: 2.0, tinta: false, sombra: false });
  q.torno({ perfil: perfil(k * 0.4), lados: 6, en: [-0.1 * k, 0, -0.05 * k], emite: '#ffc12e', fuerza: 2.2, tinta: false, sombra: false });
}

registrar('espigon_brulote', { mundo: 'medieval', desc: 'Barco incendiario (8,5 m, proa a +X): casco y vela chamuscados con llamas altas que bailan (partes.llama1..4) y luz naranja. `luz: false` la quita.', op: { largo: 8.5, calado: 0.5, luz: true, fuerza: 3, alcance: 16 } }, (o) => {
  const p = new Pieza('espigon_brulote');
  p.pon(hacer('barco', { largo: o.largo, manga: 2.9, color: '#6b3f26', vela: '#4a3a34', color2: '#2b2224', calado: o.calado, escudos: false }));
  const yc = 0.87 - o.calado + 0.35;
  const sitios = [[-2.4, yc, 0, 2.2], [-0.6, yc, 0.4, 3.0], [1.4, yc, -0.3, 2.2], [0.5, yc + 3.4, 0.1, 2.6]];
  sitios.forEach(([x, y, z, k], i) => {
    p.esfera({ radio: 0.5, achata: 0.4, en: [x, y - 0.05, z], lados: 8, emite: '#ff6a1f', fuerza: 2.4, tinta: false, sombra: false });
    llama(p.parte('llama' + (i + 1), { en: [x, y, z] }), k);
  });
  if (o.luz) p.luz({ en: [0, 4, 0.5], color: '#ff8a3c', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.3 });
  p.anima((t, g) => {
    for (let i = 1; i <= 4; i++) {
      const l = g.userData.partes['llama' + i]; if (!l) continue;
      l.scale.set(1 + 0.1 * Math.sin(t * 17 + i), 1 + 0.2 * Math.sin(t * 11 + i * 1.7), 1 + 0.1 * Math.sin(t * 13 + i));
      l.rotation.z = 0.1 * Math.sin(t * 9 + i * 2);
    }
  });
  return p.fin();
});
