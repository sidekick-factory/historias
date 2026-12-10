// Desalinizadora de campaña averiada (3 m de ancho x 2,4 m de alto): tanque cilíndrico, caldera con chimenea, tubos, manómetro y válvula.
// partes: humo (columna de bocanadas que sube de la chimenea; visible), chispas (destellos en la junta de tubos; oculta: chispas.visible = true),
//         gotas (goteo del grifo y el charco), aguja (manómetro), volante (válvula). Todo se mueve solo con t.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, ruido1 } = util;

registrar('midway_desalinizadora', { mundo: 'comun', desc: 'Desalinizadora de campaña averiada (~3 x 1,6 x 2,4 m, mira a +Z): tanque de chapa, caldera con chimenea, tubos con goteo, manómetro en rojo y válvula. partes.humo (visible), partes.chispas (oculta; chispas.visible = true), partes.gotas, partes.aguja, partes.volante.', op: { humo: true, chispas: false, tanque: '#5f8fa8', caldera: '#b0502c' } }, (o) => {
  const p = new Pieza('midway_desalinizadora');
  const METAL = '#7a7f8a', COBRE = '#c8782e', OXIDO = '#8a4a2a';
  // bancada de hormigón
  p.caja({ tam: [3.2, 0.14, 1.7], en: [0, 0, 0], color: '#a9a69c' });
  // tanque
  const tx = -0.8;
  p.torno({ perfil: [[0.001, 0.14], [0.62, 0.14], [0.66, 0.2], [0.66, 1.8], [0.55, 2.02], [0.25, 2.14], [0.001, 2.16]], lados: 20, en: [tx, 0, 0], color: o.tanque });
  for (const y of [0.45, 1.0, 1.55]) p.cilindro({ radio: 0.675, alto: 0.07, en: [tx, y, 0], lados: 20, color: '#3d4b58' });
  for (let i = 0; i < 6; i++) { const a = -0.6 + i * 0.25; p.esfera({ radio: 0.025, en: [tx + Math.sin(a) * 0.675, 1.28, Math.cos(a) * 0.675], lados: 5, color: '#2e3a45' }); }
  p.caja({ tam: [0.42, 0.34, 0.05], en: [tx + 0.18, 1.45, 0.64], gira: [0, 12, 4], color: OXIDO });          // parche oxidado
  p.cilindro({ radio: 0.16, alto: 0.08, en: [tx - 0.25, 2.12, 0.1], lados: 12, color: '#3d4b58' });           // escotilla
  p.tubo({ puntos: [[tx + 0.4, 0.5, 0.64], [tx + 0.5, 0.75, 0.66], [tx + 0.42, 1.0, 0.64], [tx + 0.52, 1.2, 0.66]], radio: 0.012, curva: false, lados: 4, color: '#1d252c' }); // grieta
  // escalerilla
  for (const dx of [-0.07, 0.07]) p.cilindro({ radio: 0.015, alto: 1.9, en: [tx - 0.4 + dx, 0.15, 0.62], lados: 5, color: METAL });
  for (let i = 0; i < 6; i++) p.cilindro({ radio: 0.012, alto: 0.16, en: [tx - 0.47, 0.35 + i * 0.3, 0.62], gira: [0, 0, 90], centro: false, lados: 4, color: METAL });
  // caldera
  const cx = 0.8;
  p.cilindro({ radio: 0.5, alto: 1.5, en: [cx, 0.58, 0], gira: [0, 0, 90], centro: true, lados: 20, color: o.caldera });
  p.esfera({ radio: 0.5, en: [cx + 0.75, 0.58, 0], lados: 14, color: tono(o.caldera, 0.95) });
  p.esfera({ radio: 0.5, en: [cx - 0.75, 0.58, 0], lados: 14, color: tono(o.caldera, 0.9) });
  for (const x of [-0.4, 0.2, 0.65]) p.cilindro({ radio: 0.515, alto: 0.06, en: [cx + x, 0.58, 0], gira: [0, 0, 90], centro: true, lados: 20, color: '#3a2a22' });
  for (const x of [-0.45, 0.45]) p.caja({ tam: [0.14, 0.45, 0.8], en: [cx + x, 0.14, 0], color: '#3a2a22' });
  // boca del hogar con brasas
  p.cilindro({ radio: 0.2, alto: 0.06, en: [cx + 0.1, 0.5, 0.49], gira: [90, 0, 0], centro: true, lados: 14, color: '#2a2220' });
  p.cilindro({ radio: 0.15, alto: 0.06, en: [cx + 0.1, 0.5, 0.52], gira: [90, 0, 0], centro: true, lados: 14, emite: '#ff6a1f', fuerza: 1.5, tinta: false });
  // chimenea
  p.cilindro({ radio: 0.14, alto: 1.5, en: [cx + 0.35, 0.95, -0.1], lados: 10, color: '#3b3f48' });
  p.cilindro({ radio: 0.19, radio2: 0.14, alto: 0.12, en: [cx + 0.35, 2.33, -0.1], lados: 10, color: '#2b2f38' });
  // tubos entre tanque y caldera, con codo y junta
  p.tubo({ puntos: [[tx + 0.66, 1.5, 0.1], [0.0, 1.6, 0.15], [0.45, 1.4, 0.1], [cx - 0.1, 1.08, 0.1]], radio: 0.065, lados: 8, color: COBRE });
  p.tubo({ puntos: [[tx + 0.64, 0.4, 0.1], [-0.05, 0.3, 0.3], [0.35, 0.3, 0.45]], radio: 0.06, lados: 8, color: METAL });
  p.cilindro({ radio: 0.09, alto: 0.1, en: [0.0, 1.55, 0.15], gira: [0, 0, 90], centro: true, lados: 8, color: '#4a4f58' });  // junta
  p.tubo({ puntos: [[0.8, 1.08, 0.5], [1.4, 0.9, 0.7]], radio: 0.04, lados: 6, color: METAL });
  // grifo de salida que gotea
  p.tubo({ puntos: [[tx - 0.62, 0.8, 0.0], [tx - 0.95, 0.8, 0.1], [tx - 1.1, 0.65, 0.15]], radio: 0.035, lados: 6, color: COBRE });
  p.cilindro({ radio: 0.03, radio2: 0.045, alto: 0.1, en: [tx - 1.1, 0.5, 0.15], lados: 6, color: COBRE });
  p.cilindro({ radio: 0.42, alto: 0.015, en: [tx - 1.1, 0.0, 0.15], lados: 16, color: '#3d86c4', sombra: false, tinta: false });   // charco (pegado al suelo)
  // manómetro (en la cara del tanque)
  p.cilindro({ radio: 0.17, alto: 0.07, en: [tx + 0.1, 1.15, 0.66], gira: [90, 0, 0], centro: true, lados: 18, color: '#2e3338' });
  p.cilindro({ radio: 0.145, alto: 0.02, en: [tx + 0.1, 1.15, 0.7], gira: [90, 0, 0], centro: true, lados: 18, color: '#f4f0e0' });
  p.cilindro({ radio: 0.145, alto: 0.005, en: [tx + 0.1, 1.15, 0.715], gira: [90, 0, 0], centro: true, lados: 18, arco: 60, color: '#d9352b', tinta: false });
  const aguja = p.parte('aguja', { en: [tx + 0.1, 1.15, 0.73] });
  aguja.caja({ tam: [0.012, 0.12, 0.008], en: [0, 0, 0], color: '#111' });
  aguja.cilindro({ radio: 0.02, alto: 0.01, gira: [90, 0, 0], centro: true, lados: 8, color: '#111' });
  // válvula (volante rojo) en el tubo de la caldera
  p.cilindro({ radio: 0.04, alto: 0.3, en: [0.42, 1.38, 0.1], lados: 6, color: '#4a4f58' });
  const vol = p.parte('volante', { en: [0.42, 1.7, 0.1] });
  vol.tubo({ puntos: Array.from({ length: 13 }, (_, i) => [Math.cos((i / 12) * Math.PI * 2) * 0.15, 0, Math.sin((i / 12) * Math.PI * 2) * 0.15]), radio: 0.02, curva: false, tapas: false, lados: 5, color: '#d9352b' });
  vol.caja({ tam: [0.3, 0.02, 0.02], centro: true, color: '#d9352b' });
  vol.caja({ tam: [0.02, 0.02, 0.3], centro: true, color: '#d9352b' });
  // gotas (sueltas, caen del grifo)
  const gotas = p.parte('gotas', { en: [tx - 1.1, 0.5, 0.15] });
  for (let i = 0; i < 3; i++) gotas.parte('gota' + i).esfera({ radio: 0.025, achata: 1.5, lados: 6, color: '#7fd0ff', tinta: false, sombra: false });
  // humo
  const humo = p.parte('humo', { en: [cx + 0.35, 2.4, -0.1] });
  for (let i = 0; i < 5; i++) humo.parte('bocanada' + i).esfera({ radio: 0.24, lados: 8, color: i % 2 ? '#9a969e' : '#b9b5bc', tinta: false, sombra: false });
  // chispas
  const chis = p.parte('chispas', { en: [0.0, 1.55, 0.25] });
  for (let i = 0; i < 6; i++) chis.parte('chispa' + i).esfera({ radio: 0.03, lados: 4, emite: i % 2 ? '#ffd24a' : '#fff2a8', fuerza: 3, tinta: false, sombra: false });

  p.anima((t, g) => {
    const pa = g.userData.partes;
    if (pa.aguja) pa.aguja.rotation.z = -1.0 + 0.03 * Math.sin(t * 13) + (t % 3 < 0.2 ? 0.06 : 0);
    for (let i = 0; i < 3; i++) {
      const q = pa.gotas && pa.gotas.children.find((c) => c.name === 'gota' + i);
      if (!q) continue;
      const f = (t * 0.9 + i / 3) % 1;
      q.position.y = -f * f * 0.5; q.visible = f > 0.05 && f < 0.97;
    }
    for (let i = 0; i < 5; i++) {
      const q = pa.humo && pa.humo.children.find((c) => c.name === 'bocanada' + i);
      if (!q) continue;
      const f = (t * 0.28 + i / 5) % 1;
      const s = Math.sin(Math.PI * Math.min(1, f * 1.15)) * (0.5 + f * 1.5);
      q.position.set(Math.sin(f * 4 + i) * 0.15 + f * 0.6, f * 1.7, Math.cos(i) * 0.1);
      q.scale.setScalar(Math.max(0.001, s));
    }
    for (let i = 0; i < 6; i++) {
      const q = pa.chispas && pa.chispas.children.find((c) => c.name === 'chispa' + i);
      if (!q) continue;
      const n = Math.floor(t * 12);
      const vive = ruido1(n + i * 17, 5) > 0.35;
      const f = (t * 12) % 1;
      q.visible = vive;
      q.position.set((ruido1(n + i, 2) - 0.5) * 0.8 * f, 0.5 * f - 0.8 * f * f + 0.1, (ruido1(n + i, 3) - 0.3) * 0.5 * f);
    }
  });
  const g = p.fin();
  if (g.userData.partes.chispas) g.userData.partes.chispas.visible = !!o.chispas;
  if (g.userData.partes.humo) g.userData.partes.humo.visible = !!o.humo;
  return g;
});
