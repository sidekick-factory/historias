// Pieza del plató «grecia»: olivo retorcido de copa gris plateada, cipreses, muro de piedra seca, acrópolis, bola de paja, ánfora, oveja.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono, mezclaColor, azar } = util;

registrar('grecia_olivo', { mundo: 'naturaleza', desc: 'Olivo mediterráneo retorcido (4 m): tronco nudoso partido en dos y copa de nubes gris plateado.', op: { alto: 4, color: '#7a9866', color2: '#b4c898', tronco: '#7a5a3c', semilla: 1 } }, (o) => {
  const p = new Pieza('grecia_olivo');
  const r = azar(o.semilla), H = o.alto;
  const lado = r() < 0.5 ? -1 : 1;
  // tronco principal retorcido y segundo brazo
  p.tubo({ puntos: [[0, 0, 0], [lado * 0.12 * H / 4, H * 0.14, 0.05], [-lado * 0.1, H * 0.3, -0.05], [lado * 0.22, H * 0.46, 0.04]], radio: H * 0.075, lados: 8, color: o.tronco });
  p.tubo({ puntos: [[0.0, H * 0.12, 0], [-lado * 0.4, H * 0.3, 0.1], [-lado * 0.7, H * 0.48, 0.0]], radio: H * 0.045, lados: 8, color: tono(o.tronco, 0.92), funde: true });
  p.tubo({ puntos: [[lado * 0.2, H * 0.4, 0], [lado * 0.7, H * 0.52, 0.2], [lado * 1.0, H * 0.62, 0.1]], radio: H * 0.03, lados: 6, color: tono(o.tronco, 1.05), funde: true });
  p.cilindro({ radio: H * 0.1, radio2: H * 0.06, alto: H * 0.12, lados: 8, color: tono(o.tronco, 0.85) });
  p.esfera({ radio: H * 0.035, en: [0, H * 0.05, H * 0.08], achata: 1.5, lados: 7, color: '#2b1c14' }); // el hueco del tronco
  // copa: nubes achatadas, plateadas arriba, verdes abajo
  const nubes = [[lado * 0.25, 0.62, 0, 0.3], [-lado * 0.85, 0.6, 0.1, 0.26], [lado * 1.0, 0.68, -0.1, 0.24], [lado * 0.05, 0.8, 0.0, 0.26], [-lado * 0.35, 0.74, 0.35, 0.2], [lado * 0.5, 0.76, 0.4, 0.18], [-lado * 0.1, 0.55, -0.3, 0.2]];
  nubes.forEach(([x, y, z, k], i) => {
    const R = H * k * r.entre(0.95, 1.1);
    p.esfera({ radio: R, en: [x * H * 0.32, H * y, z * H * 0.3], achata: 0.62, lados: 10, color: i % 3 === 0 ? o.color2 : mezclaColor(o.color, o.color2, r() * 0.5) });
    p.esfera({ radio: R * 0.55, en: [x * H * 0.32 + R * 0.2, H * y + R * 0.38, z * H * 0.3 + R * 0.25], achata: 0.6, lados: 8, color: mezclaColor(o.color2, '#ffffff', 0.25), funde: true });
  });
  return p.fin();
});

registrar('grecia_cipres', { mundo: 'naturaleza', desc: 'Ciprés mediterráneo alto y estrecho (7 m).', op: { alto: 7, color: '#2d6a3c', semilla: 1 } }, (o) => {
  const p = new Pieza('grecia_cipres');
  const H = o.alto, r = azar(o.semilla);
  p.cilindro({ radio: H * 0.018, alto: H * 0.14, lados: 6, color: '#6a4a30' });
  p.torno({ perfil: [[0.02, H * 0.08], [H * 0.075, H * 0.16], [H * 0.1, H * 0.35], [H * 0.09, H * 0.62], [H * 0.05, H * 0.85], [0.02, H]], lados: 9, color: o.color, plana: true });
  p.torno({ perfil: [[0.02, H * 0.3], [H * 0.06, H * 0.5], [H * 0.04, H * 0.8], [0.02, H * 0.96]], lados: 7, color: mezclaColor(o.color, '#a6d36b', 0.28), plana: true, gira: [0, 20, 0], en: [H * 0.04 * (r() - 0.5), 0, H * 0.05], funde: true });
  return p.fin();
});

registrar('grecia_muro', { mundo: 'naturaleza', desc: 'Muro bajo de piedra seca (largo 4, alto 0,8), a lo largo de X.', op: { largo: 4, alto: 0.8, color: '#cdb48a', semilla: 1 } }, (o) => {
  const p = new Pieza('grecia_muro');
  const r = azar(o.semilla), n = Math.round(o.largo / 0.55), pisos = 3;
  for (let j = 0; j < pisos; j++) {
    const h = o.alto / pisos;
    for (let i = 0; i < n; i++) {
      const w = o.largo / n * r.entre(0.9, 1.15), x = -o.largo / 2 + (i + 0.5) * o.largo / n + (j % 2) * 0.25;
      p.caja({ tam: [w, h * r.entre(0.95, 1.2), 0.5 * r.entre(0.85, 1.1)], en: [x, j * h, r.entre(-0.04, 0.04)], gira: [0, r.entre(-6, 6), 0], color: tono(o.color, r.entre(0.86, 1.08)) });
    }
  }
  return p.fin();
});

registrar('grecia_acropolis', { mundo: 'comun', desc: 'Peñasco escalonado de roca ocre con escalinata al frente (+Z): el templo va encima, a y = alto. Centrado en x, z del templo.', op: { radio: 17, radio2: 11, alto: 2.4, zs: 0.7, color: '#d2a45e', escalera: 5 } }, (o) => {
  const p = new Pieza('grecia_acropolis', { tinta: 'edificio' });
  const roca = tex.roca({ color: o.color });
  const H = o.alto, k = H / 3;
  for (let i = 0; i < 3; i++) {
    const r1 = o.radio - i * (o.radio - o.radio2) / 3, r2 = o.radio - (i + 1) * (o.radio - o.radio2) / 3;
    p.cilindro({ radio: r1, radio2: r2 + 0.25, alto: k + 0.05, lados: 9, plana: true, en: [0, i * k, 0], gira: [0, i * 17, 0], textura: roca, tinte: i === 1 ? '#f1dcb8' : '#ffffff', escala: [1, 1, o.zs] });
  }
  p.cilindro({ radio: o.radio2 + 0.1, radio2: o.radio2, alto: 0.06, lados: 9, plana: true, en: [0, H - 0.01, 0], color: '#e9d7b0', escala: [1, 1, o.zs] });
  // escalinata que sube por el frente
  const pend = (o.radio - o.radio2) / H, zf = (y) => (o.radio - pend * y) * o.zs;
  const n = Math.round(H / 0.2), dh = H / n;
  for (let i = 1; i <= n; i++) {
    const z1 = zf(dh * (i - 1)) + 0.12;
    p.caja({ tam: [o.escalera, dh * i + 0.07, pend * dh * o.zs + 0.3], en: [0, 0, z1 - (pend * dh * o.zs + 0.3) / 2], color: i % 2 ? '#f0e4c8' : '#e6d6b2' });
  }
  return p.fin();
});

registrar('grecia_paja', { mundo: 'comun', desc: 'Bola de paja seca que rueda sola por el suelo (radio 0,5). Sale de x0 a velocidad vel, pasada la hora `desde` (s), con ciclo de `periodo` s; fuera del tramo se oculta. partes.bola.', op: { radio: 0.5, x0: -7, vel: 1.6, tramo: 14, desde: 51.8, periodo: 30, color: '#d8b254', visible: false } }, (o) => {
  const p = new Pieza('grecia_paja');
  const b = p.parte('bola', { en: [0, o.radio, 0] });
  const r = azar(7), paja = tex.paja({ color: o.color, metros: 0.5 });
  b.esfera({ radio: o.radio * 0.82, lados: 9, textura: paja, tinte: '#ffe9b0' });
  for (let i = 0; i < 9; i++) {
    const a = r() * 6.283, c = r.entre(-0.9, 0.9), R = o.radio;
    const dir = [Math.cos(a) * Math.cos(c), Math.sin(c), Math.sin(a) * Math.cos(c)];
    b.tubo({ puntos: [[dir[0] * R * 0.5, dir[1] * R * 0.5, dir[2] * R * 0.5], [dir[0] * R * 0.85 - dir[2] * 0.2, dir[1] * R * 0.85 + 0.1, dir[2] * R * 0.85 + dir[0] * 0.2], [dir[0] * R * 1.1, dir[1] * R * 1.1, dir[2] * R * 1.1]], radio: 0.03, lados: 4, color: tono(o.color, r.entre(0.8, 1.1)), funde: true });
  }
  p.anima((t, g) => {
    const f = ((t - o.desde) % o.periodo + o.periodo) % o.periodo, x = o.x0 + f * o.vel, bola = g.userData.partes.bola;
    bola.visible = f * o.vel <= o.tramo;
    bola.position.x = x; bola.rotation.z = -x / o.radio;
    bola.position.y = o.radio + Math.abs(Math.sin(f * 2.2)) * 0.07;
  });
  return p.fin();
});

registrar('grecia_anfora', { mundo: 'comun', desc: 'Ánfora de barro con dos asas (0,9 m).', op: { alto: 0.9, color: '#c0592f' } }, (o) => {
  const p = new Pieza('grecia_anfora');
  const H = o.alto;
  p.torno({ perfil: [[H * 0.1, 0], [H * 0.2, H * 0.12], [H * 0.3, H * 0.4], [H * 0.24, H * 0.7], [H * 0.12, H * 0.82], [H * 0.16, H * 0.92], [H * 0.16, H]], lados: 12, color: o.color });
  p.torno({ perfil: [[H * 0.285, H * 0.38], [H * 0.3, H * 0.42], [H * 0.295, H * 0.5], [H * 0.27, H * 0.52]], lados: 12, color: '#2a1a1a', funde: true });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * H * 0.14, H * 0.9, 0], [s * H * 0.34, H * 0.8, 0], [s * H * 0.27, H * 0.62, 0]], radio: H * 0.03, lados: 6, color: tono(o.color, 0.9) });
  return p.fin();
});

registrar('grecia_oveja', { mundo: 'comun', desc: 'Oveja de lana (0,8 m de largo), de perfil mirando a +X.', op: { color: '#f4ecd8', semilla: 1 } }, (o) => {
  const p = new Pieza('grecia_oveja');
  const r = azar(o.semilla);
  p.esfera({ radio: 0.34, en: [0, 0.55, 0], achata: 0.82, escala: [1.3, 1, 0.9], lados: 10, color: o.color });
  p.esfera({ radio: 0.2, en: [-0.2, 0.7, 0.05], lados: 8, color: tono(o.color, 1.0), funde: true });
  p.esfera({ radio: 0.13, en: [0.46, 0.66, 0], escala: [1.2, 1, 0.85], lados: 8, color: '#3a2e2a' });
  p.caja({ tam: [0.05, 0.05, 0.1], centro: true, en: [0.44, 0.76, 0.12], color: '#3a2e2a' });
  for (const [x, z] of [[-0.25, 0.12], [-0.25, -0.12], [0.25, 0.12], [0.25, -0.12]]) p.cilindro({ radio: 0.03, alto: 0.32, lados: 5, en: [x + r.entre(-0.02, 0.02), 0, z], color: '#3a2e2a' });
  return p.fin();
});
