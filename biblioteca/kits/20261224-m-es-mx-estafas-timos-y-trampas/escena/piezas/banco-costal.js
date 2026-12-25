// banco_costal: costal de arpillera abierto, lleno de piedras brillantes (blancas, rojas y azules) que emiten (0,55 m de alto).
// partes.gemas: grupo con todas las piedras (se puede escalar o hacer pulsar); `brillo` (0..2) la fuerza de la luz que echan.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('banco_costal', { mundo: 'comun', desc: 'Costal de arpillera abierto con gemas blancas, rojas y azules que brillan (0,55 m). partes.gemas.', op: { alto: 0.55, brillo: 1, color: '#8f6a3a', luz: true } }, (o) => {
  const p = new Pieza('banco_costal');
  const h = o.alto; // el saco se ve algo caído: pivote inclinado

  const tela = tex.tela({ color: o.color });
  // cuerpo de saco panzudo y caído (torno), cuello estrecho y boca abierta enrollada hacia fuera
  const k = h / 0.5;
  p.torno({ perfil: [[0.0001, 0], [0.15 * k, 0.0], [0.25 * k, 0.07 * k], [0.27 * k, 0.17 * k], [0.21 * k, 0.28 * k], [0.15 * k, 0.37 * k], [0.14 * k, 0.41 * k], [0.19 * k, 0.45 * k], [0.215 * k, 0.43 * k]], lados: 9, textura: tela, plana: true, gira: [0, 0, 0] });
  // cuerda suelta alrededor del cuello, un remiendo y una costura
  p.cilindro({ radio: 0.145 * k, alto: 0.02, lados: 9, en: [0, 0.37 * k, 0], color: '#5a3a1c' });
  p.caja({ tam: [0.1, 0.09, 0.012], en: [0.06, 0.1, 0.26 * k], gira: [0, 0, 12], color: '#6a7a3a' });
  p.caja({ tam: [0.012, 0.2, 0.01], en: [-0.07, 0.07, 0.26 * k], gira: [0, 0, -6], color: '#5a3a1c' });
  // las piedras: montón que asoma de la boca
  const g = p.parte('gemas', { en: [0, 0.4 * k, 0] });
  const col = ['#f4fbff', '#ff2d4a', '#2f7bff', '#f4fbff', '#ff5a3c', '#46b8ff', '#ffffff'];
  let s = 7;
  const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 16; i++) {
    const a = az() * 6.28, r = az() * 0.12 * k;
    const c = col[i % col.length];
    g.esfera({ radio: 0.05 + az() * 0.035, lados: 5, achata: 0.8, en: [Math.cos(a) * r, 0.02 + az() * 0.11, Math.sin(a) * r], gira: [az() * 90, az() * 90, az() * 90], color: c, emite: c, fuerza: 1.05, plana: true });
  }
  // dos piedras que se han caído delante
  g.esfera({ radio: 0.04, lados: 5, achata: 0.8, en: [0.24 * k, -0.4 * k + 0.03, 0.2], color: '#ff2d4a', emite: '#ff2d4a', fuerza: 1.05, plana: true });
  g.esfera({ radio: 0.035, lados: 5, achata: 0.8, en: [-0.12, -0.4 * k + 0.03, 0.27], color: '#46b8ff', emite: '#46b8ff', fuerza: 1.05, plana: true });
  if (o.luz) p.luz({ en: [0, 0.65 * k, 0.12], color: '#dff3ff', fuerza: 1.0 * o.brillo, alcance: 3.2 });
  return p.fin();
});
