// joyeria_costal: saco de arpillera abierto (0,5 m) rebosante de gemas talladas que brillan, con unas cuantas caídas al pie. Sobre un mostrador.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';

const COL = ['#ff2d55', '#2f6bff', '#35e58f', '#ffffff', '#b45cff', '#ffd23f', '#7fe9ff', '#ff2d55', '#2f6bff', '#ffffff'];

export function gema(p, x, y, z, r, color, fuerza = 1.9) {
  p.cilindro({ radio: 0.004, radio2: r, alto: r * 0.8, lados: 6, en: [x, y, z], plana: true, color, emite: color, fuerza });
  p.cilindro({ radio: r, radio2: r * 0.55, alto: r * 0.42, lados: 6, en: [x, y + r * 0.8, z], plana: true, color: util.mezclaColor(color, '#ffffff', 0.45), emite: color, fuerza: fuerza + 0.3, funde: true });
}

registrar('joyeria_costal', { mundo: 'comun', desc: 'Costal de arpillera abierto (0,5 m) lleno de gemas que brillan, con algunas caídas delante. partes.gemas (el montón). `luz` da un charco de luz de joya.', op: { color: '#c7a265', luz: true, n: 34, semilla: 3 } }, (o) => {
  const p = new Pieza('joyeria_costal');
  let s = o.semilla * 9301 + 49297; const az = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const arp = tex.tela({ color: o.color, metros: 0.5 });
  p.torno({ perfil: [[0.04, 0], [0.19, 0.012], [0.265, 0.1], [0.27, 0.22], [0.235, 0.34], [0.215, 0.4], [0.255, 0.47], [0.285, 0.52]], lados: 14, textura: arp });
  p.cilindro({ radio: 0.25, alto: 0.01, lados: 14, en: [0, 0.4, 0], color: '#2b1a3a', tinta: false });
  p.tubo({ puntos: Array.from({ length: 10 }, (_, i) => [Math.cos((i / 10) * 6.283) * 0.222, 0.36, Math.sin((i / 10) * 6.283) * 0.222]), cerrado: true, radio: 0.014, color: '#7a5a2a', tramos: 20 });
  const m = p.parte('gemas');
  m.esfera({ radio: 0.22, en: [0, 0.42, 0], achata: 0.55, media: true, lados: 12, color: '#2b1a3a' });
  for (let i = 0; i < o.n; i++) {
    const a = az() * 6.283, d = Math.sqrt(az()) * 0.2, y = 0.42 + Math.sqrt(Math.max(0, 0.04 - d * d)) * 0.5 + 0.01;
    gema(m, Math.cos(a) * d, y, Math.sin(a) * d, 0.035 + az() * 0.03, COL[i % COL.length]);
  }
  // gemas caídas al pie del costal (sobre el mostrador)
  const caidas = [[0.33, 0.2, 0.04, '#ff2d55'], [0.2, 0.34, 0.035, '#2f6bff'], [-0.3, 0.26, 0.038, '#ffffff'], [0.42, 0.04, 0.03, '#35e58f'], [-0.12, 0.38, 0.032, '#ffd23f'], [-0.4, 0.05, 0.03, '#b45cff']];
  for (const [x, z, r, c] of caidas) gema(p, x, 0.004, z, r, c, 1.7);
  if (o.luz) p.luz({ en: [0, 0.8, 0.35], color: '#fff2ff', fuerza: 1.3, alcance: 3.2 });
  return p.fin();
});
