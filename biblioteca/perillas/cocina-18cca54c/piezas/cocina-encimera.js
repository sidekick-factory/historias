// Plató «cocina»: tramo de muebles bajos de cocina con encimera, fregadero con grifo y estufa con horno.
// Origen = centro de la base, con la trasera en z = 0 (pegada a la pared); el frente mira a +Z. Encimera a 0,94 m.
//   ['cocina_encimera', { en, largo: 7.8, fregadero: -1.2, estufa: 1.6, color: '#e2574c' }]
//   `fregadero` y `estufa`: x local de su centro (null = no lleva).
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('cocina_encimera', { mundo: 'comun', desc: 'Muebles bajos de cocina con encimera, fregadero, grifo y estufa con horno (alto 0,94; fondo 0,64). Trasera en z = 0, frente a +Z.', op: { largo: 4, fondo: 0.64, color: '#e2574c', encimera: '#f2ede2', tirador: '#dfe8f2', fregadero: null, estufa: null, modulo: 0.6 } }, (o) => {
  const p = new Pieza('cocina_encimera');
  const L = o.largo, D = o.fondo, H = 0.9, zf = D - 0.02;
  // zócalo oscuro metido
  p.caja({ tam: [L, 0.1, D - 0.08], en: [0, 0, (D - 0.08) / 2], color: '#3b3346' });
  // cuerpo
  p.caja({ tam: [L, H - 0.1, D - 0.04], en: [0, 0.1, (D - 0.04) / 2], color: o.color, funde: true });
  // encimera
  p.caja({ tam: [L + 0.02, 0.045, D + 0.02], en: [0, H, (D + 0.02) / 2], textura: tex.marmol({ color: o.encimera }) });
  // frentes: puertas y cajones por módulos (la estufa ocupa su módulo con el horno)
  const n = Math.max(1, Math.round(L / o.modulo)), w = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + w * (i + 0.5);
    if (o.estufa !== null && Math.abs(x - o.estufa) < w * 0.6) continue;
    const bajo = o.fregadero !== null && Math.abs(x - o.fregadero) < w * 0.9;
    // cajón arriba (no bajo el fregadero)
    if (!bajo) {
      p.caja({ tam: [w - 0.04, 0.17, 0.025], en: [x, H - 0.2, zf], color: o.color });
      p.caja({ tam: [0.16, 0.022, 0.03], en: [x, H - 0.13, zf + 0.025], color: o.tirador, funde: true });
    }
    const alto = bajo ? H - 0.15 : H - 0.37;
    p.caja({ tam: [w - 0.04, alto, 0.025], en: [x, 0.12, zf], color: o.color });
    p.caja({ tam: [w - 0.14, alto - 0.12, 0.004], en: [x, 0.18, zf + 0.014], color: '#f07a62', funde: true, tinta: false });
    p.caja({ tam: [0.022, 0.16, 0.03], en: [x + (i % 2 ? -1 : 1) * (w / 2 - 0.07), 0.12 + alto - 0.24, zf + 0.025], color: o.tirador, funde: true });
  }
  // fregadero: cubeta metida en la encimera y grifo cromado
  if (o.fregadero !== null) {
    const x = o.fregadero;
    p.caja({ tam: [0.8, 0.008, 0.46], en: [x, H + 0.045, D / 2 + 0.03], color: '#c7d0dc' });
    p.caja({ tam: [0.7, 0.006, 0.36], en: [x, H + 0.054, D / 2 + 0.03], color: '#6f7a8c', funde: true, tinta: false });
    p.cilindro({ radio: 0.03, alto: 0.03, en: [x, H + 0.045, 0.1], color: '#dfe8f2' });
    p.tubo({ puntos: [[x, H + 0.07, 0.1], [x, H + 0.36, 0.1], [x, H + 0.4, 0.2], [x, H + 0.3, 0.3]], radio: 0.018, color: '#dfe8f2', lados: 8 });
    for (const s of [-1, 1]) p.cilindro({ radio: 0.022, alto: 0.06, en: [x + s * 0.14, H + 0.045, 0.1], color: s < 0 ? '#e85a5a' : '#4d8fe8', lados: 8 });
  }
  // estufa: placa con cuatro quemadores, mandos y horno con ventana y tirador (y un trapo colgado)
  if (o.estufa !== null) {
    const x = o.estufa, wf = w - 0.02;
    p.caja({ tam: [wf, H - 0.1, 0.03], en: [x, 0.1, zf], color: '#e9ecf2' });
    p.caja({ tam: [wf - 0.1, 0.36, 0.01], en: [x, 0.26, zf + 0.03], color: '#232634', funde: true });
    p.caja({ tam: [wf - 0.2, 0.2, 0.004], en: [x, 0.34, zf + 0.036], color: '#ff9a3c', emite: '#ff7a1c', fuerza: 0.6, funde: true, tinta: false });
    p.cilindro({ radio: 0.016, alto: wf - 0.14, gira: [0, 0, 90], centro: true, en: [x, 0.7, zf + 0.08], color: '#dfe8f2', lados: 8 });
    for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.03, 0.06], en: [x + s * (wf / 2 - 0.1), 0.685, zf + 0.04], color: '#dfe8f2', funde: true });
    for (let k = 0; k < 4; k++) p.cilindro({ radio: 0.025, alto: 0.03, gira: [90, 0, 0], centro: true, en: [x - 0.21 + k * 0.14, 0.8, zf + 0.045], color: '#2c2f3c', lados: 10 });
    // trapo a cuadros colgado del tirador
    p.caja({ tam: [0.2, 0.34, 0.012], en: [x + 0.12, 0.38, zf + 0.1], textura: tex.tela({ color: '#ffd23f', metros: 0.25 }), gira: [0, 0, -3] });
    // placa
    p.caja({ tam: [wf, 0.012, D - 0.06], en: [x, H + 0.045, D / 2], color: '#1f2230' });
    const q = [[-0.13, 0.16], [0.13, 0.16], [-0.13, 0.44], [0.13, 0.44]];
    for (const [dx, dz] of q) {
      p.cilindro({ radio: 0.085, alto: 0.012, en: [x + dx, H + 0.057, dz], color: '#3a3e50', lados: 16 });
      p.cilindro({ radio: 0.05, alto: 0.008, en: [x + dx, H + 0.07, dz], color: '#555b70', lados: 12, funde: true });
    }
  }
  return p.fin();
});
