// plaza_puente — puente pequeño de ladrillo de un arco, con pretiles y farolillos. Se cruza a lo largo de X; el arco se ve desde +Z.
// `luz` del vano 4 m, ancho 2,4 m, tablero a ~1,2 m en el centro. El agua pasa por debajo (pon el canal en z = 0 con `gira` 0).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('plaza_puente', { mundo: 'comun', desc: 'Puente holandés de ladrillo de un arco (vano 4 m, ancho 2,4, 1,2 m de alto al centro) con pretiles de piedra. Se cruza a lo largo de X.', op: { vano: 4, ancho: 2.4, largo: 8.4, color: '#a8452f', piedra: '#efe4cc', luces: false } }, (o) => {
  const p = new Pieza('plaza_puente', { tinta: 'edificio' });
  const L = o.largo, a = o.vano / 2, Wd = o.ancho, hc = 1.25, he = 0.35;
  const alto = (x) => he + (hc - he) * (1 - Math.pow(Math.min(1, Math.abs(x) / (L / 2)), 1.6));
  const top = []; const n = 14;
  for (let i = 0; i <= n; i++) { const x = L / 2 - (i * L) / n; top.push([x, alto(x)]); }
  const arco = []; const m = 12;
  for (let i = 0; i <= m; i++) { const t = (i / m) * Math.PI; arco.push([a * Math.cos(t), Math.sin(t) * (alto(0) - 0.5)]); }
  // contorno: base → arco por debajo → base → sube y vuelve por el tablero
  const forma = [[-L / 2, 0], [-a, 0], ...arco.slice().reverse().map(([x, y]) => [x, y]), [L / 2, 0]];
  // arco recorrido de -a a a: arco va de (a,0) a (-a,0): invertido da de (-a,0) a (a,0)
  const fin = [[-L / 2, 0], [-a, 0], ...arco.slice().reverse().slice(1, -1), [a, 0], [L / 2, 0], ...top];
  p.extrusion({ forma: fin, fondo: Wd, textura: tex.ladrillo({ color: o.color }) });
  for (const s of [-1, 1]) {
    // pretil de piedra siguiendo la curva
    const pts = []; for (let i = 0; i <= n; i++) { const x = -L / 2 + (i * L) / n; pts.push([x, alto(x) + 0.28, s * (Wd / 2 - 0.02)]); }
    p.tubo({ puntos: pts, radio: 0.17, lados: 6, color: o.piedra, curva: false });
    for (const x of [-L / 2 + 0.2, L / 2 - 0.2]) p.caja({ tam: [0.4, 0.8, 0.4], en: [x, alto(x) - 0.1, s * (Wd / 2 - 0.1)], color: o.piedra });
    p.cilindro({ radio: 0.05, alto: 1.5, lados: 6, en: [s > 0 ? -L / 2 + 0.2 : L / 2 - 0.2, alto(L / 2) + 0.5, s * (Wd / 2 - 0.1)], color: '#2d2a38' });
    p.esfera({ radio: 0.13, en: [s > 0 ? -L / 2 + 0.2 : L / 2 - 0.2, alto(L / 2) + 2.05, s * (Wd / 2 - 0.1)], color: '#ffe0a0', emite: '#ffc060', fuerza: 1.6 });
  }
  return p.fin();
});
