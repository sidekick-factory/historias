// Corral de estacas afiladas y cuerdas (rectángulo abierto por el lado frontal si `puerta`), para el rebaño del campamento.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campamento_corral', { mundo: 'medieval', desc: 'Corral de estacas y cuerdas: rectángulo ancho × fondo centrado en `en`; `puerta` deja un hueco en el frente.', op: { ancho: 6.4, fondo: 4.2, alto: 1.35, puerta: 1.6, color: '#9a6a3a', cuerda: '#e8d6a0' } }, (o) => {
  const p = new Pieza('campamento_corral');
  const hx = o.ancho / 2, hz = o.fondo / 2;
  const poste = (x, z, k = 1) => {
    p.cilindro({ radio: 0.07, alto: o.alto * k, en: [x, 0, z], lados: 6, color: o.color });
    p.cilindro({ radio: 0.07, radio2: 0.0, alto: 0.22, en: [x, o.alto * k, z], lados: 6, color: '#d6a463', funde: true });
  };
  const lado = (a, b, hueco) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(2, Math.round(L / 0.9));
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      if (hueco && Math.abs(x) < hueco / 2 && Math.abs(b[1] - a[1]) < 0.01) continue;
      poste(x, z, 1 + 0.07 * Math.sin(i * 2.1 + x));
      pts.push([x, z]);
    }
    for (const h of [0.5, 0.95]) {
      let seg = [];
      const vacia = () => { if (seg.length > 1) p.tubo({ puntos: seg, radio: 0.025, lados: 5, color: o.cuerda, curva: false }); seg = []; };
      pts.forEach(([x, z], i) => {
        if (seg.length && Math.hypot(x - seg[seg.length - 1][0], z - seg[seg.length - 1][2]) > 1.3) vacia();
        seg.push([x, h - 0.05 * Math.sin(i * 1.7), z]);
      });
      vacia();
    }
  };
  lado([-hx, -hz], [hx, -hz]);
  lado([-hx, hz], [hx, hz], o.puerta);
  lado([-hx, -hz], [-hx, hz]);
  lado([hx, -hz], [hx, hz]);
  // la cuerda de la puerta, caída en el suelo, y dos postes más gordos
  for (const s of [-1, 1]) { p.cilindro({ radio: 0.1, alto: o.alto + 0.25, en: [s * o.puerta / 2, 0, hz], lados: 7, color: '#7a4a24' }); p.esfera({ radio: 0.12, en: [s * o.puerta / 2, o.alto + 0.28, hz], lados: 8, color: '#e0a040' }); }
  p.tubo({ puntos: [[-o.puerta / 2, 0.03, hz], [-0.2, 0.02, hz + 0.35], [0.3, 0.02, hz + 0.2], [o.puerta / 2, 0.03, hz]], radio: 0.03, lados: 5, color: o.cuerda });
  return p.fin();
});
