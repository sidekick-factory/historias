// Pórtico romano: hilera de columnas con arquitrabe y tejado, y detrás una pared de ladrillo con arcos oscuros (basílica).
// A lo largo de X, centrado; la fachada (columnas) a +Z y la pared de fondo en z = -fondo. Con `arcadas` solo hay pared con arcos.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('foro_portico', {
  mundo: 'antiguo', desc: 'Pórtico de columnas con arquitrabe y tejado sobre una pared de ladrillo con arcos (largo × alto × fondo). Fachada a +Z.',
  op: { largo: 16, alto: 5.6, fondo: 3.2, columnas: 6, color: '#f4e8cf', ladrillo: '#c4633f', tejado: '#c8573a', arcadas: false },
}, (o) => {
  const p = new Pieza('foro_portico', { tinta: 'edificio' });
  const L = o.largo, H = o.alto, D = o.fondo, c = o.color;
  const nArcos = Math.max(2, Math.round(L / 3.2)), paso = L / nArcos;
  const huecos = []; for (let i = 0; i < nArcos; i++) huecos.push({ x: -L / 2 + paso * (i + 0.5), y: 0, ancho: paso * 0.56, alto: H * 0.68, arco: true });
  p.muro({ tam: [L, H + 1.4, 0.9], en: [0, 0, -D], textura: tex.ladrillo({ color: o.ladrillo, junta: tono(o.ladrillo, 0.6), metros: 2 }), huecos });
  for (const h of huecos) p.caja({ tam: [h.ancho, h.alto - h.ancho / 2 + 0.2, 0.1], en: [h.x, 0, -D - 0.2], color: '#3a2646', tinta: false });
  const piedra = tex.marmol({ color: c, veta: '#cfa57a', metros: 3 });
  p.caja({ tam: [L + 0.6, 0.3, D + 1.2], en: [0, 0, -D / 2], textura: piedra });
  if (!o.arcadas) {
    const n = o.columnas;
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + 0.7 + (i * (L - 1.4)) / (n - 1);
      p.caja({ tam: [1.1, 0.25, 1.1], en: [x, 0.3, 0.2], color: tono(c, 0.9) });
      p.cilindro({ radio: 0.44, radio2: 0.38, alto: H - 0.9, en: [x, 0.55, 0.2], lados: 14, color: c });
      p.caja({ tam: [1.15, 0.35, 1.15], en: [x, H - 0.35, 0.2], color: tono(c, 0.95) });
    }
    p.caja({ tam: [L + 0.4, 0.8, 1.5], en: [0, H, -0.05], color: tono(c, 0.95) });
    p.caja({ tam: [L + 0.4, 0.3, 1.8], en: [0, H + 0.8, -0.1], color: tono(c, 0.88) });
    // viga y tejado hacia la pared
    p.caja({ tam: [L + 0.4, 0.3, D + 0.9], en: [0, H + 1.05, -D / 2 - 0.1], gira: [-4, 0, 0], textura: tex.tejas({ color: o.tejado }) });
  } else {
    p.caja({ tam: [L + 0.5, 0.5, 1.4], en: [0, H + 1.4, -D], color: tono(c, 0.92) });
  }
  return p.fin();
});
