import { Pieza, registrar } from '../motor/src/motor.js';

const rot = (pts, grados, cx = 0, cy = 0) => {
  const a = (grados * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
};

registrar('colina_lazo', {
  mundo: 'comun',
  desc: 'Lazo rojo de regalo gigante (4 m de ancho, 3,4 de alto) con dos lazadas, nudo y dos colas; mira a +Z y se posa en el suelo.',
  op: { color: '#e0242b', color2: '#b3161f', tam: 1 },
}, (o) => {
  const p = new Pieza('colina_lazo');
  const Y0 = 1.2;            // altura del nudo
  const L = 1.75, W = 0.95;  // largo y medio ancho de cada lazada
  const lazada = (signo) => {
    const N = 22, ext = [];
    for (let i = 0; i <= N; i++) { const u = i / N; ext.push([signo * (0.2 + L * u), W * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.45)), 0.6)]); }
    for (let i = N - 1; i >= 1; i--) { const u = i / N; ext.push([signo * (0.2 + L * u), -W * Math.pow(Math.sin(Math.PI * Math.pow(u, 1.45)), 0.6)]); }
    const cx = signo * (0.2 + L * 0.62);
    const hueco = ext.map(([x, y]) => [cx + (x - cx) * 0.6, y * 0.58]);
    return { forma: rot(ext, signo * 22), agujeros: [rot(hueco, signo * 22)] };
  };
  for (const s of [-1, 1]) {
    const { forma, agujeros } = lazada(s);
    p.extrusion({ forma, agujeros, fondo: 0.42, bisel: 0.05, en: [0, Y0, 0], color: s < 0 ? o.color : '#d41f28' });
  }
  // colas con muesca en V
  const cola = (ang, color) => {
    const w = 0.5, Lt = 1.3;
    const f = [[-w / 2, 0.1], [w / 2, 0.1], [w / 2, -Lt], [0, -Lt + 0.4], [-w / 2, -Lt]];
    p.extrusion({ forma: rot(f, ang), fondo: 0.2, bisel: 0.03, en: [0, Y0, -0.06], color });
  };
  cola(25, o.color2);
  cola(-22, '#c91d26');
  // nudo
  p.esfera({ radio: 0.42, en: [0, Y0, 0], escala: [1, 1.05, 0.95], lados: 14, color: o.color2 });
  p.caja({ tam: [0.1, 0.6, 0.1], centro: true, en: [0, Y0, 0.3], color: '#f2c230', sombra: false });
  const g = p.fin();
  if (o.tam !== 1) g.scale.setScalar(o.tam);
  return g;
});
