// El pasillo que se ve por la puerta de la cocina: suelo, tres paredes de papel pintado de rayas y techo.
// El origen es el centro de la cara exterior de la pared donde está la puerta; el pasillo se mete hacia −Z.
//   ['cocina-pasillo', { en: [xPuerta, 0, zCaraExterior] }]
import { Pieza, registrar, tex, texturaPropia } from '../motor/src/motor.js';

const papel = (c1, c2) => texturaPropia('cocina-papel:' + c1 + c2, 0.5, 256, (g, w, h) => {
  g.fillStyle = c1; g.fillRect(0, 0, w, h);
  g.fillStyle = c2; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4 + w / 16, 0, w / 10, h);
  g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * w / 4 + w / 8 + w / 16 + 6, j * h / 4 + ((i % 2) * h) / 8 + 10, 5, 0, Math.PI * 2); g.fill(); }
});

registrar('cocina-pasillo', { mundo: 'comun', desc: 'Pasillo detrás de una puerta (ancho × fondo × alto): suelo, tres paredes de papel pintado y techo. Se mete hacia −Z desde z = 0.', op: { ancho: 2.2, fondo: 1.6, alto: 2.7, pared: '#ff9f80', rayas: '#ffb79c', suelo: '#c98d55' } }, (o) => {
  const p = new Pieza('cocina-pasillo', { tinta: 'suelo' });
  const W = o.ancho, F = o.fondo, H = o.alto, t = papel(o.pared, o.rayas);
  p.plano({ suelo: true, tam: [W, F], en: [0, 0, -F / 2], textura: tex.tablones({ color: o.suelo }), sombra: false });
  p.caja({ tam: [W, H, 0.1], en: [0, 0, -F - 0.05], textura: t, sombra: false });
  for (const s of [-1, 1]) p.caja({ tam: [0.1, H, F], en: [s * (W / 2 + 0.05), 0, -F / 2], textura: t, sombra: false });
  p.caja({ tam: [W + 0.2, 0.12, 0.03], en: [0, 0, -F + 0.015], color: '#fff3e0', sombra: false });
  p.plano({ suelo: true, tam: [W + 0.2, F], en: [0, H, -F / 2], gira: [180, 0, 0], color: '#fff3e0', sombra: false });
  return p.fin();
});
