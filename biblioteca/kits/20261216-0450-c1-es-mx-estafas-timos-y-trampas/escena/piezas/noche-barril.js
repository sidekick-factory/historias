// Pieza del plató «noche»: bidón metálico abierto con fuego dentro y tres pelotas azules (pintadas) ardiendo entre las brasas.
// Origen: centro de la base (alto 0,95 m, radio 0,36). partes.llama (se mece sola); luz cálida que parpadea.
// El montador puede añadir los efectos `fuego` / `humo` en la marca `barril` (boca del bidón: y = 0,95).
import { Pieza, hacer, registrar } from '../motor/src/motor.js';
import './pelota.js';

const FUEGO = '#ff7a1c';
function llama(q, k) {
  const perfil = (s) => [[0, 0], [0.13 * s, 0.05 * s], [0.14 * s, 0.14 * s], [0.1 * s, 0.26 * s], [0.045 * s, 0.38 * s], [0.0, 0.46 * s]];
  q.torno({ perfil: perfil(k), lados: 8, emite: '#ff5a14', fuerza: 2.1, tinta: false, sombra: false });
  q.torno({ perfil: perfil(k * 0.62), lados: 7, en: [0.14 * k, 0, 0.05 * k], emite: '#ff9a2a', fuerza: 2.2, tinta: false, sombra: false });
  q.torno({ perfil: perfil(k * 0.5), lados: 7, en: [-0.13 * k, 0, -0.06 * k], emite: '#ffc84a', fuerza: 2.4, tinta: false, sombra: false });
  q.torno({ perfil: perfil(k * 0.45), lados: 7, en: [0.02 * k, 0, 0.14 * k], emite: '#ff7a22', fuerza: 2.2, tinta: false, sombra: false });
}

registrar('noche_barril', {
  mundo: 'comun',
  desc: 'Bidón metálico abierto (0,95 m) con fuego y tres pelotas azules pintadas entre las brasas. partes.llama; luz cálida.',
  op: { color: '#a8402c', luz: true, fuerza: 1.5, alcance: 11, pelotas: true },
}, (o) => {
  const p = new Pieza('barril');
  const r = 0.36, h = 0.95;
  p.torno({ perfil: [[0.001, 0], [r * 0.96, 0], [r, 0.04], [r, h - 0.02], [r * 1.03, h], [r * 0.98, h + 0.01], [r - 0.03, h - 0.02], [r - 0.03, h - 0.2], [0.001, h - 0.2]], lados: 16, color: o.color });
  for (const y of [0.28, 0.62]) p.cilindro({ radio: r * 1.035, alto: 0.06, en: [0, y, 0], lados: 16, color: '#5a2a22', funde: true });
  // hollín en la boca y óxido en la base
  p.cilindro({ radio: r * 1.01, alto: 0.1, en: [0, 0, 0], lados: 16, color: '#7d3a28', funde: true });
  // brasas
  p.esfera({ radio: r - 0.05, achata: 0.22, en: [0, h - 0.2, 0], lados: 12, emite: '#ff4a14', fuerza: 2.6, tinta: false, sombra: false });
  p.esfera({ radio: 0.2, achata: 0.5, en: [0.08, h - 0.15, -0.06], lados: 8, emite: '#ffb347', fuerza: 3, tinta: false, sombra: false });
  // pelotas azules entre las llamas (ardiendo: pintadas, pesadas)
  if (o.pelotas) {
    for (const [x, y, z, n] of [[-0.2, h - 0.04, 0.14, 4], [0.2, h - 0.02, 0.12, 6], [0.0, h + 0.03, 0.26, 9]])
      p.pon(hacer('pelota', { n, radio: 0.11, pintada: true }), { en: [x, y, z] });
  }
  llama(p.parte('llama', { en: [0, h - 0.12, -0.1] }), 1.5);
  p.cilindro({ radio: 0.03, radio2: 0.01, alto: 0.1, en: [0.25, h, 0.2], lados: 5, color: '#2a1a14' });
  if (o.luz) p.luz({ en: [0, h + 1.0, 0.8], color: '#ff9a45', fuerza: o.fuerza, alcance: o.alcance, parpadea: 0.25 });
  p.anima((t, g) => {
    const l = g.userData.partes.llama; if (!l) return;
    l.scale.set(1 + 0.08 * Math.sin(t * 17), 1 + 0.15 * Math.sin(t * 11 + 1), 1 + 0.08 * Math.sin(t * 13));
    l.rotation.z = 0.08 * Math.sin(t * 9);
  });
  return p.fin();
});
export default 'noche_barril';
