// Plató «cocina»: charco de espuma de jabón sobre el piso, alargado en X (`largo` × `ancho`), con burbujas.
// Origen = centro del charco en el suelo; la lámina va a 1,5 cm. `hueco: [x0, z0, x1, z1]` (local) deja sin burbujas
// el sitio donde está apoyado el refrigerador.
//   ['cocina_espuma', { en, id: 'espuma', largo: 3.8, ancho: 1.3 }]
//   partes.burbujas (todas las burbujas juntas: escálalas de 0 a 1 para que «broten»).
import { Pieza, registrar } from '../motor/src/motor.js';

function azar(s) { let x = s >>> 0 || 1; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }

registrar('cocina_espuma', { mundo: 'comun', desc: 'Charco de espuma de jabón con burbujas, pegado al piso (1,5 cm). partes.burbujas.', op: { largo: 3.8, ancho: 1.3, color: '#f4fbff', color2: '#cfeeff', n: 46, semilla: 7, hueco: null } }, (o) => {
  const p = new Pieza('cocina_espuma');
  const r = azar(o.semilla);
  const A = o.largo / 2, B = o.ancho / 2;
  // silueta ondulada del charco (en el plano XZ; la extrusión se tumba)
  const forma = [];
  const N = 40;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const k = 1 + 0.12 * Math.sin(a * 5 + 1.3) + 0.07 * Math.sin(a * 9 + 0.4);
    forma.push([Math.cos(a) * A * k, Math.sin(a) * B * k]);
  }
  p.extrusion({ forma, fondo: 0.012, gira: [-90, 0, 0], en: [0, 0.015, 0], color: o.color2, sombra: false });
  // una segunda lámina, más blanca y más pequeña, encima
  const forma2 = forma.map(([x, z], i) => [x * (0.78 + 0.06 * Math.sin(i * 1.7)), z * (0.7 + 0.08 * Math.cos(i * 2.3))]);
  p.extrusion({ forma: forma2, fondo: 0.008, gira: [-90, 0, 0], en: [0, 0.024, 0], color: o.color, sombra: false, funde: true });
  // montoncitos de espuma (cúpulas aplastadas)
  const libre = (x, z) => !o.hueco || !(x > o.hueco[0] && x < o.hueco[2] && z > o.hueco[1] && z < o.hueco[3]);
  const dentro = (x, z, m = 0.82) => (x * x) / (A * A) + (z * z) / (B * B) < m * m;
  for (let i = 0, hechos = 0; hechos < 12 && i < 200; i++) {
    const x = (r() * 2 - 1) * A, z = (r() * 2 - 1) * B;
    if (!dentro(x, z, 0.75) || !libre(x, z)) continue;
    p.esfera({ radio: 0.12 + r() * 0.14, achata: 0.35, media: true, en: [x, 0.02, z], color: o.color, lados: 14, sombra: false });
    hechos++;
  }
  // burbujas sueltas con su brillo
  const b = p.parte('burbujas', { en: [0, 0, 0] });
  const tonos = ['#ffffff', '#e4f5ff', '#fbe6ff', '#e6fff7', '#fff6d8'];
  for (let i = 0, hechos = 0; hechos < o.n && i < o.n * 30; i++) {
    const x = (r() * 2 - 1) * A, z = (r() * 2 - 1) * B;
    if (!dentro(x, z, 0.92) || !libre(x, z)) continue;
    const rad = 0.025 + Math.pow(r(), 2.2) * 0.1;
    const y = 0.025 + rad * 0.55;
    b.esfera({ radio: rad, en: [x, y, z], color: tonos[hechos % tonos.length], lados: 12 });
    b.esfera({ radio: rad * 0.28, en: [x - rad * 0.35, y + rad * 0.45, z + rad * 0.6], color: '#ffffff', emite: '#ffffff', fuerza: 1.2, lados: 6, funde: true, tinta: false, sombra: false });
    hechos++;
  }
  return p.fin();
});
