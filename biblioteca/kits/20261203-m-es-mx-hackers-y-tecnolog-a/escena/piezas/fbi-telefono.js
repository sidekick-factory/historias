import { Pieza, registrar } from '../motor/src/motor.js';

// Teléfono de sobremesa rojo, de los de antes (0,26 m de ancho). Mira a +Z. Partes: `auricular` (el auricular, que vibra
// cuando suena) y `disco` (el disco de marcar). Con `suena: true` vibra a golpes de timbre (función pura de t).
const ROJO = '#e0152b', ROJO2 = '#a80f20', CREMA = '#f7ecd0', NEGRO = '#17131c';

registrar('fbi_telefono', {
  mundo: 'comun',
  desc: 'Teléfono rojo de sobremesa (26 cm): base, disco de marcar y auricular que vibra si `suena`. partes.auricular, partes.disco. Mira a +Z.',
  op: { color: ROJO, suena: true },
}, (o) => {
  const p = new Pieza('fbi_telefono');
  const c = o.color, c2 = ROJO2;
  // base ancha y baja, cuerpo con la cara del disco muy inclinada hacia la cámara
  p.caja({ tam: [0.27, 0.04, 0.22], en: [0, 0, 0], color: c });
  p.caja({ tam: [0.25, 0.1, 0.1], en: [0, 0.03, -0.045], color: c, funde: true });
  p.caja({ tam: [0.23, 0.05, 0.16], centro: true, en: [0, 0.085, 0.025], gira: [40, 0, 0], color: c2 });
  // disco de marcar sobre la cara inclinada
  const d = p.parte('disco', { en: [0, 0.112, 0.048], gira: [40, 0, 0] });
  d.cilindro({ radio: 0.078, alto: 0.016, lados: 22, color: CREMA });
  d.cilindro({ radio: 0.024, alto: 0.02, lados: 12, color: NEGRO });
  for (let i = 0; i < 10; i++) {
    const a = (i * 27 + 20) * Math.PI / 180;
    d.cilindro({ radio: 0.0105, alto: 0.019, lados: 8, en: [Math.cos(a) * 0.052, 0, -Math.sin(a) * 0.052], color: NEGRO });
  }
  // horquilla del auricular
  for (const sx of [-1, 1]) p.caja({ tam: [0.04, 0.045, 0.05], en: [sx * 0.1, 0.1, -0.07], color: c2 });
  // auricular arqueado, bien separado del cuerpo
  const a = p.parte('auricular', { en: [0, 0.16, -0.07] });
  a.tubo({ puntos: [[-0.115, 0, 0], [-0.06, 0.03, 0], [0.06, 0.03, 0], [0.115, 0, 0]], radio: 0.017, lados: 8, curva: true, color: c });
  for (const sx of [-1, 1]) {
    a.cilindro({ radio: 0.048, radio2: 0.04, alto: 0.07, lados: 14, en: [sx * 0.12, -0.065, 0], color: c });
    a.cilindro({ radio: 0.036, alto: 0.012, lados: 14, en: [sx * 0.12, -0.075, 0], color: NEGRO });
  }
  // cable rizado negro
  p.tubo({ puntos: [[-0.12, 0.09, -0.07], [-0.17, 0.06, -0.04], [-0.16, 0.025, 0.04], [-0.17, 0.012, 0.11], [-0.24, 0.01, 0.1], [-0.28, 0.01, 0.03]], radio: 0.007, lados: 6, color: NEGRO });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.03, 0.008, 0.03], en: [sx * 0.11, -0.006, sz * 0.085], color: NEGRO, tinta: false });
  if (o.suena) {
    p.anima((t, g) => {
      const fase = t % 2.0;                       // timbre: 1,2 s sonando, 0,8 s de pausa
      const on = fase < 1.2 ? 1 : 0;
      const v = Math.sin(t * 95) * on;
      const pa = g.userData.partes.auricular;
      pa.rotation.z = v * 0.045;
      pa.position.y += Math.abs(v) * 0.006;
      pa.rotation.x = Math.sin(t * 71) * on * 0.03;
      g.rotation.z += Math.sin(t * 83) * on * 0.018;
      g.position.x += Math.sin(t * 61) * on * 0.004;
    });
  }
  return p.fin();
});
