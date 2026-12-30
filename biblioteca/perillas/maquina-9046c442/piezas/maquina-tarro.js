// Tarro de cristal gigante (1,6 m) que se llena de monedas doradas. `relleno` es la columna de monedas:
// pivote en la base del tarro; su `scale.y` (0,05 a 1) es el nivel.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('maquina_tarro', {
  mundo: 'comun',
  desc: 'Tarro de cristal de 1,6 m con tapa y base de latón; parte `relleno` = columna de monedas (scale.y = nivel 0..1, pivote en la base).',
  op: { nivel: 0.3, color: '#f6c32c', latón: '#c98a2c' },
}, (o) => {
  const p = new Pieza('maquina_tarro');
  const R = 0.55, H = 1.38, Y0 = 0.14;
  const pila = texturaPropia('maquina_tarro:pila' + o.color, null, [256, 512], (g, w, h) => {
    g.fillStyle = '#ffd21c'; g.fillRect(0, 0, w, h);
    const n = 46;
    for (let i = 0; i < n; i++) {
      const y = (i / n) * h;
      g.fillStyle = i % 2 ? 'rgba(255,240,120,0.55)' : 'rgba(190,120,0,0.25)'; g.fillRect(0, y, w, h / n * 0.5);
      g.fillStyle = 'rgba(150,90,0,0.6)'; g.fillRect(0, y, w, 3);
    }
    
  });
  // base de latón
  p.cilindro({ radio: R + 0.1, alto: 0.1, lados: 24, color: o.latón });
  p.cilindro({ radio: R + 0.04, alto: 0.04, en: [0, 0.1, 0], lados: 24, color: '#e8b04a', funde: true });
  // cristal
  p.cilindro({ radio: R, alto: H + 0.1, en: [0, Y0 - 0.02, 0], lados: 28, color: '#8cc4ff', cristal: 0.16 });
  // cantos de cristal (para que se lea como vidrio por delante)
  for (const sx of [-1, 1]) p.plano({ tam: [0.05, H + 0.06], en: [sx * (R - 0.012), Y0 + H / 2, 0.02], color: '#e8f8ff', cristal: 0.3 });
  // brillos del cristal
  p.plano({ tam: [0.07, 1.15], en: [-0.3, 0.8, 0.465], color: '#ffffff', cristal: 0.5 });
  p.plano({ tam: [0.03, 0.8], en: [-0.18, 0.75, 0.52], color: '#ffffff', cristal: 0.5 });
  // tapa de latón: aro, tapa plana y pomo
  p.cilindro({ radio: R + 0.03, alto: 0.1, en: [0, Y0 + H + 0.06, 0], lados: 24, color: o.latón });
  p.cilindro({ radio: R - 0.02, alto: 0.07, en: [0, Y0 + H + 0.16, 0], lados: 24, color: '#e8b04a', funde: true });
  p.cilindro({ radio: 0.09, radio2: 0.06, alto: 0.1, en: [0, Y0 + H + 0.23, 0], lados: 10, color: o.latón });
  // etiqueta en la base
  p.cartel({ texto: 'MONEDAS', tam: [0.7, 0.07], en: [0, 0.03, R + 0.105], fondo: '#2a1608', colorTexto: '#ffd23f', borde: '#e8b04a' });
  // relleno: la columna de monedas
  const rel = p.parte('relleno', { en: [0, Y0, 0] });
  rel.cilindro({ radio: R - 0.04, alto: H, lados: 24, textura: pila, tinta: false });
  rel.cilindro({ radio: R - 0.06, alto: 0.012, en: [0, H, 0], lados: 24, emite: '#ffd24a', fuerza: 1.1, tinta: false, sombra: false });
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4 + 0.5, r = 0.05 + (i % 4) * 0.1;
    rel.cilindro({ radio: 0.1, alto: 0.025, en: [Math.cos(a) * r, H + 0.01 + (i % 3) * 0.02, Math.sin(a) * r], gira: [(i * 23) % 30 - 12, i * 40, (i * 17) % 24 - 10], lados: 12, color: i % 2 ? '#ffd23f' : '#f0a81c', tinta: false });
  }
  rel.caja({ tam: [0.3, 0.02, 0.02], en: [0.1, H + 0.12, 0.05], centro: true, gira: [0, 0, 0], emite: '#ffffff', fuerza: 2.0, sombra: false, tinta: false });
  rel.caja({ tam: [0.02, 0.3, 0.02], en: [0.1, H + 0.12, 0.05], centro: true, emite: '#ffffff', fuerza: 2.0, sombra: false, tinta: false });
  const g = p.fin();
  g.userData.partes.relleno.scale.y = o.nivel;
  return g;
});
