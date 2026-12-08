// Barra de pared con cazos, sartén y utensilios colgados.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_cazos', {
  mundo: 'comun',
  desc: 'Barra de pared (`largo` 1 m) con sartén, cazos y utensilios colgando de ganchos. Trasera en z = 0; el origen es la barra (cuelgan hacia abajo unos 0,45 m).',
  op: { largo: 1, colores: ['#e2434b', '#2fa7a0', '#f6c32c'] },
}, (o) => {
  const p = new Pieza('cocina_cazos');
  const L = o.largo, z = 0.05;
  p.cilindro({ radio: 0.012, alto: L, en: [-L / 2, 0, z], gira: [0, 0, -90], lados: 8, color: '#c9d2dd' });
  for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.03, z], en: [s * (L / 2 - 0.03), -0.015, z / 2], color: '#c9d2dd' });
  const gancho = (x, y) => p.tubo({ puntos: [[x, 0.012, z], [x, -0.02, z + 0.01], [x, y, z + 0.012]], radio: 0.004, color: '#8a93a3', lados: 5 });
  const objetos = [
    (x) => { // sartén
      gancho(x, -0.06);
      p.cilindro({ radio: 0.011, alto: 0.2, en: [x, -0.26, z + 0.03], lados: 8, color: '#3a2f45' });
      p.cilindro({ radio: 0.14, radio2: 0.12, alto: 0.04, en: [x, -0.4, z + 0.03], gira: [90, 0, 0], lados: 22, centro: true, color: '#2b2e3a' });
      p.cilindro({ radio: 0.11, alto: 0.01, en: [x, -0.4, z + 0.05], gira: [90, 0, 0], lados: 20, centro: true, color: '#4a4d5e', funde: true });
    },
    (x, c) => { // cazo con mango
      gancho(x, -0.05);
      p.cilindro({ radio: 0.012, alto: 0.16, en: [x, -0.22, z + 0.05], lados: 8, color: c });
      p.cilindro({ radio: 0.1, alto: 0.1, en: [x, -0.33, z + 0.05], gira: [90, 0, 0], lados: 20, centro: true, color: c });
      p.cilindro({ radio: 0.085, alto: 0.01, en: [x, -0.33, z + 0.1], gira: [90, 0, 0], lados: 18, centro: true, color: '#f6f1e6', funde: true });
    },
    (x) => { // cucharón
      gancho(x, -0.03);
      p.cilindro({ radio: 0.008, alto: 0.3, en: [x, -0.33, z + 0.015], lados: 6, color: '#c9d2dd' });
      p.esfera({ radio: 0.045, en: [x, -0.35, z + 0.03], media: true, gira: [-90, 0, 0], color: '#c9d2dd' });
    },
    (x, c) => { // espátula
      gancho(x, -0.03);
      p.cilindro({ radio: 0.01, alto: 0.22, en: [x, -0.25, z + 0.015], lados: 6, color: c });
      p.caja({ tam: [0.08, 0.1, 0.008], en: [x, -0.35, z + 0.015], color: '#2b2e3a' });
    },
    (x) => { // batidor
      gancho(x, -0.03);
      p.cilindro({ radio: 0.012, alto: 0.12, en: [x, -0.15, z + 0.02], lados: 8, color: '#f6c32c' });
      for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; p.tubo({ puntos: [[x, -0.15, z + 0.02], [x + Math.cos(a) * 0.045, -0.26, z + 0.02 + Math.sin(a) * 0.04], [x, -0.33, z + 0.02]], radio: 0.003, color: '#c9d2dd', lados: 4 }); }
    },
  ];
  const orden = [0, 2, 1, 4, 3, 1];
  const n = orden.length;
  orden.forEach((k, i) => objetos[k](-L / 2 + 0.1 + (i * (L - 0.2)) / (n - 1), o.colores[i % o.colores.length]));
  return p.fin();
});
