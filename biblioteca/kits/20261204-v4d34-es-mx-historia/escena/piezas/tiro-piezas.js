// Piezas compartidas de la historia (calzada y torre de asedio). Prefijo `tiro-` para no chocar con el kit ni con otros platós.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, azar } from '../motor/src/util.js';

// Calzada de escombros que avanza hacia el fondo (−Z). `en` = el principio (lado de tierra); acaba en z = −largo.
// Corona a 0,5 m sobre el agua (y = 0); los flancos bajan bajo el agua como un talud de piedras.
registrar('tiro-calzada', { mundo: 'medieval', desc: 'Calzada de escombros que se adentra en el mar hacia −Z (largo m); corona a y=0,5, taludes de piedra, antorchas no. `ancho` en m.', op: { largo: 40, ancho: 6, color: '#cdb68f', semilla: 3 } }, (o) => {
  const p = new Pieza('tiro-calzada', { tinta: 'edificio' });
  const L = o.largo, A = o.ancho;
  // núcleo y corona
  p.caja({ tam: [A, 0.9, L], en: [0, -0.4, -L / 2], textura: tex.tierra({ color: o.color, metros: 2 }) });
  p.caja({ tam: [A * 0.8, 0.12, L], en: [0, 0.5, -L / 2], textura: tex.adoquin({ color: tono(o.color, 1.05), metros: 1.4 }) });
  // taludes de piedra a los dos lados
  const r = azar(o.semilla);
  for (const s of [-1, 1]) {
    for (let z = 0.5; z < L; z += 0.9) {
      const k = r.entre(0.55, 1.0);
      p.esfera({ radio: 0.55 * k, lados: 7, plana: true, en: [s * (A / 2 + r.entre(-0.1, 0.5)), 0.1 * k, -z], escala: [1.3, 0.8, 1], gira: [r.entre(-10, 10), r() * 360, 0], color: tono('#a8a49a', r.entre(0.85, 1.1)) });
    }
  }
  // trozos de columna, sillares y vigas encima (restos de la ciudad vieja)
  for (let i = 0; i < Math.floor(L / 3); i++) {
    const z = -(1 + r() * (L - 2));
    const x = r.entre(-A * 0.34, A * 0.34);
    if (i % 3 === 0) p.cilindro({ radio: 0.22, alto: 0.9, en: [x, 0.5, z], gira: [0, 0, 90], centro: false, lados: 10, color: '#e9e2d4' });
    else if (i % 3 === 1) p.caja({ tam: [0.7, 0.4, 0.5], en: [x, 0.5, z], gira: [0, r() * 90, 0], color: tono('#bdb8ae', r.entre(0.9, 1.1)) });
    else p.caja({ tam: [0.18, 0.18, 1.6], en: [x, 0.55, z], gira: [0, r.entre(-30, 30), 0], color: '#8a5a33' });
  }
  return p.fin();
});

// Torre de asedio de madera con cubierta de pieles, ruedas y plataforma (9 m; la fachada mira a +Z).
registrar('tiro-torre', { mundo: 'medieval', desc: 'Torre de asedio de madera sobre ruedas (9 m): cuatro pisos con pieles rojas, plataforma con almenas, rampa de ataque al frente (+Z). `quemada: true` la tiñe de negro (el fuego se pone aparte).', op: { alto: 9, color: '#a9703c', pieles: '#c0392b', quemada: false } }, (o) => {
  const p = new Pieza('tiro-torre');
  const H = o.alto, W = 3.2, D = 3.2;
  const m = o.quemada ? '#3a2e2c' : o.color, pi = o.quemada ? '#2b2224' : o.pieles;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.caja({ tam: [0.28, H, 0.28], en: [sx * W / 2, 0.5, sz * D / 2], color: tono(m, 0.85) });
    p.cilindro({ radio: 0.5, alto: 0.2, en: [sx * (W / 2 + 0.2), 0.5, sz * D / 2], gira: [0, 0, 90], centro: true, lados: 12, color: tono(m, 0.7) });
  }
  // pisos con pieles
  for (let i = 0; i < 4; i++) {
    const y = 0.8 + i * (H - 2) / 4;
    p.caja({ tam: [W + 0.2, 0.2, D + 0.2], en: [0, y, 0], color: tono(m, 0.9) });
    p.caja({ tam: [W, (H - 2) / 4 - 0.25, 0.1], en: [0, y + 0.2, D / 2], color: i % 2 ? pi : tono(pi, 1.15) });
    for (const s of [-1, 1]) p.caja({ tam: [0.1, (H - 2) / 4 - 0.25, D], en: [s * W / 2, y + 0.2, 0], color: tono(pi, 0.85) });
  }
  // plataforma y almenas arriba
  p.caja({ tam: [W + 0.5, 0.2, D + 0.5], en: [0, H - 0.9, 0], color: m });
  for (let i = -2; i <= 2; i++) p.caja({ tam: [0.4, 0.7, 0.2], en: [i * 0.7, H - 0.7, D / 2 + 0.2], color: tono(m, 1.1) });
  // pasarela / rampa de ataque al frente
  p.caja({ tam: [1.4, 0.12, 2.4], en: [0, H - 0.9, D / 2 + 1.2], gira: [-6, 0, 0], color: tono(m, 1.15) });
  return p.fin();
});
