// Torre de carpetas apiladas (casi hasta el techo) con etiquetas «SDINET» y sellos «TOP SECRET».
import { Pieza, registrar } from '../motor/src/motor.js';

const COLORES = ['#e9b949', '#2f5fd0', '#d6402f', '#2f9d5a', '#f2e8c9', '#e9b949', '#8a3fc7'];

registrar('oficina_carpetas', {
  mundo: 'comun',
  desc: 'Torre de carpetas de colores con etiquetas SDINET y sellos TOP SECRET; la base en y = 0, mira a +Z.',
  op: { alto: 3.0, ancho: 0.52, fondo: 0.38, grosor: 0.1, semilla: 1, sellos: true },
}, (o) => {
  const p = new Pieza('oficina_carpetas');
  const n = Math.max(3, Math.round(o.alto / o.grosor));
  const azar = (i, k) => { const s = Math.sin((i + 1) * 12.9898 + (k + 1) * 78.233 + o.semilla * 37.719) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < n; i++) {
    const dx = (azar(i, 0) - 0.5) * 0.1, dz = (azar(i, 1) - 0.5) * 0.05;
    const w = o.ancho * (0.94 + azar(i, 2) * 0.12);
    const color = COLORES[Math.floor(azar(i, 3) * COLORES.length)];
    const y = i * o.grosor;
    p.caja({ tam: [w, o.grosor - 0.004, o.fondo], en: [dx, y, dz], color });
    // lengüeta de la carpeta
    p.caja({ tam: [0.14, o.grosor - 0.004, 0.025], en: [dx - w * 0.3 + (azar(i, 4) - 0.5) * 0.25, y, dz + o.fondo / 2 + 0.012], color, funde: true });
    // etiqueta en el frente, una de cada tres
    if (i % 3 === 1) {
      const txt = i % 6 === 1 ? 'SDINET' : 'TOP SECRET';
      p.cartel({ tam: [0.36, 0.07], texto: txt, fondo: txt === 'SDINET' ? '#ffffff' : '#d42222', colorTexto: txt === 'SDINET' ? '#1d3a8a' : '#ffffff', borde: '#1a1a24', en: [dx, y + o.grosor / 2, dz + o.fondo / 2 + 0.003] });
    }
  }
  if (o.sellos) {
    // el gran sello rojo a media altura
    const ys = Math.round(n * 0.62) * o.grosor + 0.05;
    p.cartel({ tam: [0.5, 0.17], texto: 'TOP SECRET', fondo: '#d42222', colorTexto: '#fff6dc', borde: '#fff6dc', en: [0, ys, o.fondo / 2 + 0.03], gira: [0, 0, -7] });
  }
  // un par de hojas sueltas arriba
  p.caja({ tam: [0.42, 0.012, 0.3], en: [0.03, n * o.grosor, 0], gira: [0, 18, 0], color: '#fffaf0' });
  return p.fin();
});
