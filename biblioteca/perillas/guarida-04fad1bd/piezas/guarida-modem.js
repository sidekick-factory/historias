// Módem de los ochenta: caja ancha con fila de pilotos que parpadean (partes.pilotos, partes.pilotos2) y el auricular
// del teléfono apoyado encima. En la parte trasera-derecha (x = +ancho/2, y = alto/2) está la entrada del cable.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('guarida_modem', {
  mundo: 'actual',
  desc: 'Módem con pilotos que parpadean y auricular encima. partes.pilotos / partes.pilotos2.',
  op: { color: '#d9d2bd', luz: true, fuerza: 1.0 },
}, (o) => {
  const p = new Pieza('guarida_modem');
  p.caja({ tam: [0.5, 0.11, 0.32], color: o.color });
  p.caja({ tam: [0.5, 0.02, 0.32], en: [0, 0.11, 0], color: '#a99d80', funde: true });
  p.caja({ tam: [0.42, 0.05, 0.012], en: [0, 0.03, 0.161], color: '#2a2a33', funde: true });
  const colores = ['#ff3b30', '#49ffa1', '#ffd23f', '#49ffa1', '#4db8ff', '#ff3b30'];
  colores.forEach((c, i) => p.caja({ tam: [0.03, 0.03, 0.012], en: [-0.17 + i * 0.07, 0.045, 0.168], emite: c, fuerza: 3.4, funde: true, sombra: false }));
  const a = p.parte('pilotos', { en: [0, 0, 0] }), b = p.parte('pilotos2', { en: [0, 0, 0] });
  [0, 2, 4].forEach((i) => a.caja({ tam: [0.04, 0.04, 0.012], en: [-0.17 + i * 0.07, 0.045, 0.175], emite: '#ffffff', fuerza: 3.8, funde: true, sombra: false }));
  [1, 3, 5].forEach((i) => b.caja({ tam: [0.04, 0.04, 0.012], en: [-0.17 + i * 0.07, 0.045, 0.175], emite: '#ffffff', fuerza: 3.8, funde: true, sombra: false }));
  // auricular encima
  p.caja({ tam: [0.36, 0.05, 0.08], en: [0, 0.13, 0.0], color: '#1d1d26' });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.065, alto: 0.05, lados: 12, en: [s * 0.2, 0.125, 0], color: '#1d1d26' });
  if (o.luz) p.luz({ en: [0, 0.3, 0.5], color: '#7fffc0', fuerza: o.fuerza, alcance: 2.5 });
  p.anima((t, g) => {
    const n = Math.floor(t * 11);
    g.userData.partes.pilotos.visible = util.ruido1(n, 5) > 0.35;
    g.userData.partes.pilotos2.visible = util.ruido1(n + 17, 9) > 0.45;
  });
  return p.fin();
});
