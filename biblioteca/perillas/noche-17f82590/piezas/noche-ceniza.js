// Pieza del plató «noche»: montón de cenizas apagadas con tres pelotas azules (pintadas) medio enterradas y alguna brasa.
// Origen: centro del montón en el suelo (radio ~0,7 m, alto ~0,22 m). Las pelotas asoman: la lupa del pintor mira ahí.
import { Pieza, hacer, registrar } from '../motor/src/motor.js';
import './pelota.js';

registrar('noche_ceniza', {
  mundo: 'comun',
  desc: 'Montón de cenizas grises (radio 0,7 m) con tres pelotas azules medio enterradas y brasas rojas. Pegado al suelo.',
  op: { color: '#565b74' },
}, (o) => {
  const p = new Pieza('ceniza');
  p.esfera({ radio: 0.62, achata: 0.3, en: [0, 0, 0], lados: 12, color: o.color, plana: true });
  p.esfera({ radio: 0.42, achata: 0.7, en: [-0.15, 0.02, 0.05], lados: 10, color: '#7b8099', plana: true, funde: true });
  p.esfera({ radio: 0.3, achata: 0.7, en: [0.3, 0.0, 0.18], lados: 9, color: '#575c73', plana: true });
  p.esfera({ radio: 0.2, achata: 0.5, en: [0.05, 0.0, -0.33], lados: 8, color: '#8a8fa8', plana: true });
  // cenizas esparcidas alrededor
  for (const [x, z, s] of [[0.75, 0.2, 0.14], [-0.8, 0.0, 0.1], [0.3, 0.6, 0.12], [-0.4, 0.55, 0.09], [-0.55, -0.45, 0.12]])
    p.esfera({ radio: s, achata: 0.18, en: [x, 0.0, z], lados: 7, color: '#585d74', plana: true, tinta: false });
  // pelotas medio enterradas, ennegrecidas por abajo
  for (const [x, y, z, n] of [[-0.12, 0.13, 0.4, 4], [0.28, 0.11, 0.32, 6], [-0.42, 0.1, 0.12, 9]])
    p.pon(hacer('pelota', { n, radio: 0.14, pintada: true }), { en: [x, y, z] });
  // brasas
  for (const [x, y, z, s] of [[0.0, 0.2, -0.1, 0.05], [0.35, 0.12, 0.28, 0.04], [-0.35, 0.11, 0.25, 0.045], [0.12, 0.2, 0.2, 0.035]])
    p.esfera({ radio: s, achata: 0.6, en: [x, y, z], lados: 6, emite: '#ff5a1a', fuerza: 2.6, tinta: false, sombra: false });
  return p.fin();
});
export default 'noche_ceniza';
