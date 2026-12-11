// taller_horno — horno de pintor/panadero de ladrillo con puerta de hierro, brasas que emiten, chimenea y termómetro «100°».
// Base en el suelo, frente a +Z. Tamaño 1,7 × 1,35 × 1,1 m. La puerta (partes.puerta) tiene la bisagra a la DERECHA:
// rotation.y positiva (radianes) la abre hacia la cámara; `abierta` en grados la deja abierta de entrada.
// partes.brasas = las brasas del fondo (visible sí/no). La luz de dentro parpadea.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taller_horno', { mundo: 'comun', desc: 'Horno de ladrillo con puerta de hierro (partes.puerta, bisagra a la derecha), brasas (partes.brasas), chimenea, termómetro con cartel de grados y leña.', op: { abierta: 100, grados: '100°', techo: 3.4, lena: true, luz: true, fuerza: 2.4 } }, (o) => {
  const p = new Pieza('taller_horno');
  const W = 1.7, H = 1.35, D = 1.1;
  const ladr = tex.ladrillo({ color: '#c2563a', junta: '#6a3a30', metros: 1.1 });
  const hierro = '#454a66', hollin = '#24120f';
  // peana
  p.caja({ tam: [W + 0.14, 0.12, D + 0.14], en: [0, 0, 0], color: '#6d6a78' });
  // cuerpo en cuatro bloques alrededor de la boca (0,95 × 0,75; base a 0,35)
  const y0 = 0.12, alto = H - y0;
  p.caja({ tam: [0.375, alto, 0.8], en: [-0.6625, y0, -0.05], textura: ladr });
  p.caja({ tam: [0.375, alto, 0.8], en: [0.6625, y0, -0.05], textura: ladr });
  p.caja({ tam: [0.95, 0.23, 0.8], en: [0, y0, -0.05], textura: ladr });
  p.caja({ tam: [0.95, 0.25, 0.8], en: [0, 1.10, -0.05], textura: ladr });
  p.caja({ tam: [W, alto, 0.1], en: [0, y0, -0.5], textura: ladr });
  // pared frontal con su hueco
  p.muro({ tam: [W, alto, 0.2], en: [0, y0, 0.45], huecos: [{ x: 0, y: 0.23, ancho: 0.95, alto: 0.75 }], textura: ladr });
  // remate de piedra
  p.caja({ tam: [W + 0.1, 0.07, D + 0.1], en: [0, H, 0], color: '#7b7788' });
  // forro de hollín dentro de la boca y fondo en llamas
  p.caja({ tam: [0.02, 0.75, 0.8], en: [-0.46, 0.35, -0.05], color: hollin, tinta: false });
  p.caja({ tam: [0.02, 0.75, 0.8], en: [0.46, 0.35, -0.05], color: hollin, tinta: false });
  p.caja({ tam: [0.95, 0.02, 0.8], en: [0, 1.08, -0.05], color: hollin, tinta: false });
  p.caja({ tam: [0.95, 0.03, 0.8], en: [0, 0.35, -0.05], color: '#3a1a14', tinta: false });
  p.plano({ tam: [0.95, 0.73], en: [0, 0.72, -0.44], emite: '#ff6a1c', fuerza: 1.5, tinta: false, sombra: false });
  // marco de hierro de la boca
  p.caja({ tam: [0.07, 0.86, 0.04], en: [-0.51, 0.31, 0.56], color: hierro });
  p.caja({ tam: [0.07, 0.86, 0.04], en: [0.51, 0.31, 0.56], color: hierro });
  p.caja({ tam: [1.09, 0.07, 0.04], en: [0, 1.1, 0.56], color: hierro });
  p.caja({ tam: [1.09, 0.07, 0.04], en: [0, 0.31, 0.56], color: hierro });
  // cartel de grados sobre la boca
  p.caja({ tam: [0.62, 0.22, 0.02], en: [0, 1.15, 0.57], color: '#2a2433' });
  p.cartel({ texto: o.grados, tam: [0.56, 0.17], fondo: '#f4efe0', colorTexto: '#d62f2f', borde: '#2a1a2e', en: [0, 1.255, 0.585] });
  // termómetro de columna roja a la derecha
  p.caja({ tam: [0.07, 0.62, 0.025], en: [0.69, 0.25, 0.575], color: '#f4efe0' });
  p.caja({ tam: [0.03, 0.42, 0.012], en: [0.69, 0.34, 0.595], color: '#d62f2f', tinta: false });
  p.esfera({ radio: 0.052, en: [0.69, 0.27, 0.595], color: '#d62f2f', tinta: false });
  // chimenea
  p.cilindro({ radio: 0.14, alto: Math.max(0.5, o.techo - H - 0.07), en: [0, H + 0.07, -0.25], color: hierro, lados: 14 });
  p.cilindro({ radio: 0.19, alto: 0.07, en: [0, H + 0.07, -0.25], color: '#2e3147', lados: 14 });
  p.cilindro({ radio: 0.18, alto: 0.06, en: [0, H + 0.95, -0.25], color: '#2e3147', lados: 14 });
  // leña apilada a la derecha
  if (o.lena) {
    const cols = ['#8a5a33', '#a9703c', '#7a4a2a'];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - r; k++) {
      const x = 1.2 + k * 0.17 + r * 0.085, y = 0.085 + r * 0.15;
      p.cilindro({ radio: 0.085, alto: 0.5, en: [x, y, 0.0 + (k % 2) * 0.02], gira: [90, 0, 0], centro: true, color: cols[(k + r) % 3], lados: 10 });
    }
  }
  // brasas (emiten)
  const br = p.parte('brasas', { en: [0, 0.38, -0.05] });
  const pos = [[-0.3, -0.12], [-0.12, 0.1], [0.08, -0.2], [0.26, 0.05], [-0.22, 0.2], [0.34, -0.15], [0.0, 0.0], [-0.38, -0.02], [0.18, 0.24], [-0.05, -0.3]];
  pos.forEach(([x, z], i) => {
    br.esfera({ radio: 0.07 + (i % 3) * 0.015, achata: 0.55, en: [x, 0.04, z], emite: i % 3 === 0 ? '#ffd34a' : '#ff5a14', fuerza: i % 3 === 0 ? 2.3 : 1.9, tinta: false, sombra: false, lados: 10 });
  });
  br.caja({ tam: [0.5, 0.05, 0.12], en: [0.02, 0.03, 0.15], gira: 18, color: '#4a2a1e' });
  // puerta de hierro (bisagra a la derecha: pivote en x = +0,52)
  const pu = p.parte('puerta', { en: [0.52, 0.33, 0.6] });
  pu.caja({ tam: [1.06, 0.82, 0.05], en: [-0.53, 0, 0], color: '#5a5f7d' });
  pu.caja({ tam: [0.95, 0.07, 0.02], en: [-0.53, 0.06, 0.04], color: '#3a3e56' });
  pu.caja({ tam: [0.95, 0.07, 0.02], en: [-0.53, 0.68, 0.04], color: '#3a3e56' });
  pu.caja({ tam: [0.08, 0.3, 0.07], en: [-0.95, 0.26, 0.05], color: '#cfd3e6' });
  pu.esfera({ radio: 0.045, en: [-0.95, 0.56, 0.08], color: '#cfd3e6' });
  for (const rx of [-0.08, -0.98]) for (const ry of [0.12, 0.7]) pu.esfera({ radio: 0.022, en: [rx, ry, 0.04], color: '#2a2d44', lados: 8 });
  // luz de las brasas
  if (o.luz) p.luz({ en: [0, 0.8, 0.5], color: '#ff8a3a', fuerza: o.fuerza, alcance: 6.5, parpadea: 0.25 });
  const g = p.fin();
  if (g.userData.partes.puerta) g.userData.partes.puerta.rotation.y = (o.abierta * Math.PI) / 180;
  return g;
});
