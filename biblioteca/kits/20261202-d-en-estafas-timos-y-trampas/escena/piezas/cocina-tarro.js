// Tarro de galletas de cristal (plató cocina): 0,47 m de alto con la tapa, lleno de galletas redondas.
//   ['cocina-tarro', { en: [x, alturaEncimera, z], id: 'tarro' }]
// Partes: tapa (pivote en el centro de la boca, y = 0,37: position.y la levanta, rotation.z la ladea).
import { Pieza, registrar, tex } from '../motor/src/motor.js';
import { galleta } from './cocina-galleta.js';

registrar('cocina-tarro', { mundo: 'comun', desc: 'Tarro de cristal con galletas y tapa (0,47 m de alto, radio 0,16). partes.tapa.', op: { radio: 0.16, tapa: '#ffc93c', etiqueta: 'COOKIES', galletas: true } }, (o) => {
  const p = new Pieza('cocina-tarro');
  const R = o.radio, H = 0.31;
  // galletas dentro: tres capas, de pie y ladeadas, mirando a cámara
  if (o.galletas) {
    const capas = [
      [0.075, [[-0.075, -0.04, 12], [0.07, -0.05, -10], [0, 0.04, 4]]],
      [0.158, [[-0.06, 0.0, -18], [0.075, 0.02, 15], [0.005, -0.06, -4]]],
      [0.236, [[-0.07, 0.03, 22], [0.065, -0.02, -14], [0.0, 0.05, 8]]],
    ];
    const tonos = ['#f5b955', '#eba443', '#ffc866'];
    capas.forEach(([y, fila], k) => fila.forEach(([x, z, rz], i) => galleta(p, { en: [x, y, z], gira: [-8 + i * 6, 0, rz], radio: 0.066, color: tonos[(i + k) % 3] })));
  }
  // fondo grueso de cristal y cuerpo transparente
  p.cilindro({ radio: R, alto: 0.025, lados: 28, color: '#bfe6f2' });
  p.cilindro({ radio: R, alto: H - 0.025, lados: 28, en: [0, 0.025, 0], color: '#eefaff', cristal: 0.12, abierto: true });
  // contorno del cristal: aro de abajo, hombro y cuello (llevan tinta: dibujan la silueta)
  p.torno({ perfil: [[R, H - 0.03], [R * 0.98, H - 0.005], [R * 0.84, H + 0.012], [R * 0.8, H + 0.03]], lados: 28, color: '#e6f8ff' });
  p.cilindro({ radio: R * 0.82, alto: 0.035, lados: 28, en: [0, H + 0.025, 0], color: '#d6f2ff' });
  // brillos verticales del cristal
  for (const [a, w] of [[-40, 0.012]]) {
    const r = (a * Math.PI) / 180;
    p.caja({ tam: [w, H * 0.5, 0.004], en: [Math.sin(r) * (R + 0.003), 0.13, Math.cos(r) * (R + 0.003)], gira: a, color: '#ffffff', tinta: false, sombra: false });
  }
  // etiqueta curva
  if (o.etiqueta) {
    const t = tex.cartel({ texto: o.etiqueta, color: '#7a3b12', fondo: '#fff3c4', borde: '#e23b3b', ancho: 512, alto: 160, marco: 12 });
    p.cilindro({ radio: R + 0.004, alto: 0.075, lados: 12, arco: 100, abierto: true, en: [0, 0.035, 0], gira: -50, textura: t, letrero: true, tinta: false });
  }
  // tapa
  const tapa = p.parte('tapa', { en: [0, H + 0.06, 0] });
  tapa.cilindro({ radio: R * 0.92, radio2: R * 0.86, alto: 0.05, lados: 28, color: o.tapa });
  tapa.cilindro({ radio: R * 0.6, radio2: R * 0.5, alto: 0.02, lados: 20, en: [0, 0.05, 0], color: o.tapa, funde: true });
  tapa.esfera({ radio: 0.03, en: [0, 0.075, 0], lados: 12, color: '#e23b3b' });
  return p.fin();
});
