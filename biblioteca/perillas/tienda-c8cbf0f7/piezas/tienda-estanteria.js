import { Pieza, registrar, tex } from '../motor/src/motor.js';
import { pila, tono, azar, PAÑOS } from './tienda-comun.js';

registrar('tienda_estanteria', { mundo: 'comun', desc: 'Estantería de pared (1,5 x 2,3 m, 0,42 de fondo, espalda en z = 0) llena de ropa doblada, sombreros, botas y rollos de tela. `semilla` cambia el contenido.', op: { ancho: 1.5, alto: 2.3, color: '#7a4a28', semilla: 1 } }, (o) => {
  const p = new Pieza('tienda_estanteria');
  const W = o.ancho, H = o.alto, D = 0.42, r = azar(o.semilla), M = tex.madera({ color: o.color });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, H, D], en: [s * (W / 2 - 0.03), 0, D / 2], textura: M });
  p.caja({ tam: [W, H, 0.03], en: [0, 0, 0.015], color: tono(o.color, 0.6) });
  p.caja({ tam: [W + 0.08, 0.06, D + 0.04], en: [0, H, D / 2], textura: M });
  const niveles = [0.08, 0.62, 1.16, 1.7];
  niveles.forEach((y, k) => {
    p.caja({ tam: [W - 0.1, 0.045, D], en: [0, y - 0.045, D / 2], textura: M });
    const hueco = (niveles[k + 1] ?? H) - y - 0.05;
    let x = -W / 2 + 0.12;
    const fin = W / 2 - 0.1;
    while (x < fin - 0.25) {
      const tipo = Math.floor(r.entre(0, 4));
      if (tipo === 0 || tipo === 1) { pila(p, [x + 0.21, y, D * 0.5], { n: Math.floor(Math.min(hueco / 0.075, 7) * r.entre(0.6, 1)), r, ancho: 0.4, fondo: D * 0.8 }); x += 0.46; }
      else if (tipo === 2 && hueco > 0.3) { // sombreros: bombines y chisteras
        const c = ['#2a2a34', '#6b4426', '#8f2d56', '#2e5fb8'][Math.floor(r.entre(0, 4))];
        p.cilindro({ radio: 0.2, alto: 0.025, lados: 14, en: [x + 0.2, y, D * 0.5], color: c });
        p.cilindro({ radio: 0.12, radio2: 0.1, alto: r.entre(0.12, 0.22), lados: 12, en: [x + 0.2, y + 0.02, D * 0.5], color: c });
        x += 0.44;
      } else if (tipo === 3) { // rollos de tela y un par de botas
        for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.07, alto: 0.4, lados: 10, en: [x + 0.08 + i * 0.15, y + 0.07, D * 0.5], gira: [0, 0, 0], color: PAÑOS[Math.floor(r.entre(0, PAÑOS.length))] });
        x += 0.5;
      }
    }
  });
  return p.fin();
});
