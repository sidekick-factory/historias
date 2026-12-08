// finca_estanque: estanque helado ovalado (ancho x fondo en metros), con orilla de nieve, grietas, brillos y un canal de corte.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('finca_estanque', { mundo: 'comun', desc: 'Estanque helado ovalado: hielo azul con grietas y brillos, orilla de nieve y un canal oscuro donde cortan los bloques.', op: { ancho: 10.4, fondo: 6.8, semilla: 3 } }, (o) => {
  const p = new Pieza('finca_estanque', { tinta: 'suelo' });
  const a = o.ancho / 2, b = o.fondo / 2, r = azar(o.semilla);
  // orilla de nieve (algo mayor y más baja), luego el hielo
  p.cilindro({ radio: 1, alto: 0.05, lados: 48, escala: [a * 1.1, 1, b * 1.13], color: '#f6f9ff' });
  p.cilindro({ radio: 1, alto: 0.05, lados: 48, en: [0, 0.02, 0], escala: [a, 1, b], color: '#8fd2f4', emite: '#7fc4ee', fuerza: 0.28, funde: true });
  // veta más clara en el centro
  p.cilindro({ radio: 1, alto: 0.01, lados: 40, en: [-a * 0.1, 0.065, -b * 0.08], escala: [a * 0.78, 1, b * 0.7], color: '#b5e6fb', emite: '#c9efff', fuerza: 0.3, funde: true, tinta: false });
  // canal de corte (agua oscura) a lo largo de X
  const zc = -b * 0.3;
  p.caja({ tam: [a * 1.05, 0.01, 0.45], en: [a * 0.12, 0.072, zc], color: '#1f5fa0', tinta: false });
  p.caja({ tam: [0.45, 0.01, b * 0.35], en: [a * 0.12 - a * 0.52, 0.072, zc - b * 0.17], color: '#1f5fa0', tinta: false });
  p.caja({ tam: [0.45, 0.01, b * 0.35], en: [a * 0.12 + a * 0.52, 0.072, zc - b * 0.17], color: '#1f5fa0', tinta: false });
  // marcas de sierra a los lados del canal
  for (let i = 0; i < 9; i++) {
    const x = a * 0.12 + (i - 4) * a * 0.12;
    p.caja({ tam: [0.04, 0.02, 0.8], en: [x, 0.076, zc + 0.7], color: '#d8f3ff', tinta: false });
  }
  // grietas blancas
  for (let k = 0; k < 6; k++) {
    const x0 = r.entre(-a * 0.7, a * 0.7), z0 = r.entre(-b * 0.6, b * 0.1), pts = [];
    for (let i = 0; i < 5; i++) pts.push([x0 + i * r.entre(0.3, 0.6), 0.082, z0 + i * r.entre(-0.3, 0.3)]);
    p.tubo({ puntos: pts, radio: 0.014, lados: 4, color: '#f2fbff', curva: false, tinta: false, sombra: false });
  }
  // brillos largos
  for (let k = 0; k < 4; k++) p.caja({ tam: [r.entre(0.9, 1.7), 0.01, 0.07], en: [r.entre(-a * 0.6, a * 0.6), 0.08, r.entre(-b * 0.5, b * 0.5)], gira: [0, r.entre(-8, 8), 0], color: '#ffffff', emite: '#ffffff', fuerza: 0.7, tinta: false, sombra: false });
  // montoncitos de nieve en la orilla
  for (let i = 0; i < 16; i++) {
    const t = (i / 16) * Math.PI * 2 + r.entre(-0.1, 0.1), s = r.entre(1.08, 1.16);
    p.esfera({ radio: r.entre(0.3, 0.55), achata: 0.5, en: [Math.cos(t) * a * s, 0.05, Math.sin(t) * b * s], lados: 9, color: tono('#f6f9ff', r.entre(0.96, 1.02)), tinta: false });
  }
  return p.fin();
});
