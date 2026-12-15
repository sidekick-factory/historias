// Piezas del plató «colina»: la cima del monte con el campamento (terreno, empalizada, atalaya, toldo, aguila...).
import { Pieza, registrar, tex, texturaPropia, util } from '../motor/src/motor.js';
const { tono, azar } = util;
const ORO = '#f2c230', MADERA = '#a9703c', OSC = '#6e4a2c', HIERRO = '#6a6e80';

// Cima del monte: meseta plana (y = 0) que cae en ladera hasta el valle (y = -hondo). Terreno sin tinta.
registrar('colina_cima', { mundo: 'medieval', desc: 'Meseta de colina con ladera y explanada de tierra pisada.', op: { radio: 13, hondo: 5.5, color: '#4fa83a', tierra: '#c79a62', explanada: 7.5 } }, (o) => {
  const p = new Pieza('colina_cima', { tinta: 'suelo' });
  const R = o.radio, H = o.hondo;
  const perfil = [[0.01, 0], [R, 0], [R + 2.2, -H * 0.1], [R + 6, -H * 0.38], [R + 12, -H * 0.72], [R + 20, -H * 0.93], [R + 30, -H - 0.05]];
  p.torno({ perfil, lados: 40, textura: tex.hierba({ color: o.color }), sombra: false, tinta: false });
  // explanada pisada del campamento
  p.cilindro({ radio: o.explanada, alto: 0.03, lados: 36, en: [0, 0.0, 0], textura: tex.tierra({ color: o.tierra }), sombra: false, tinta: false });
  p.cilindro({ radio: o.explanada * 1.04, radio2: o.explanada, alto: 0.04, lados: 36, en: [0, 0.0, 0], color: tono(o.tierra, 0.8), sombra: false, tinta: false, funde: true });
  return p.fin();
});

// Empalizada de troncos afilados, a lo largo de X.
registrar('colina_palisada', { mundo: 'medieval', desc: 'Tramo de empalizada de troncos con la punta afilada (largo m, alto 2,2).', op: { largo: 5, alto: 2.2, color: '#a9703c', semilla: 1 } }, (o) => {
  const p = new Pieza('colina_palisada');
  const r = azar(o.semilla), n = Math.max(2, Math.round(o.largo / 0.36));
  for (let i = 0; i < n; i++) {
    const x = -o.largo / 2 + (i + 0.5) * (o.largo / n), h = o.alto * (0.88 + r() * 0.2), rad = 0.18;
    p.torno({ perfil: [[rad, 0], [rad, h], [rad * 0.7, h + 0.1], [0.02, h + 0.42]], lados: 7, en: [x, 0, (r() - 0.5) * 0.06], color: tono(o.color, 0.85 + r() * 0.3), plana: true });
  }
  for (const y of [0.55, 1.5]) {
    p.caja({ tam: [o.largo, 0.13, 0.1], en: [0, y, 0.2], color: OSC });
    for (let i = 0; i <= Math.floor(o.largo / 1.6); i++) p.cilindro({ radio: 0.11, alto: 0.04, lados: 6, gira: [90, 0, 0], en: [-o.largo / 2 + 0.3 + i * 1.6, y + 0.02, 0.255], color: '#d9c9a0' });
  }
  return p.fin();
});

// Atalaya de madera del campamento.
registrar('colina_atalaya', { mundo: 'medieval', desc: 'Torre de vigilancia de madera de 5 m con plataforma, barandilla, tejadillo y escala.', op: { alto: 3.8, color: '#a9703c', bandera: '#c0392b' } }, (o) => {
  const p = new Pieza('colina_atalaya');
  const A = o.alto, w = 1.05;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.12, radio2: 0.09, alto: A + 1.3, lados: 7, en: [sx * w, 0, sz * w * 0.9], color: tono(o.color, 0.9) });
  }
  for (const y of [1.2, 2.5]) for (const s of [-1, 1]) {
    p.tubo({ puntos: [[-w, y - 0.6, s * w * 0.9], [w, y + 0.6, s * w * 0.9]], radio: 0.045, curva: false, color: OSC });
    p.tubo({ puntos: [[w, y - 0.6, s * w * 0.9], [-w, y + 0.6, s * w * 0.9]], radio: 0.045, curva: false, color: OSC });
  }
  p.caja({ tam: [w * 2 + 0.7, 0.14, w * 1.8 + 0.7], en: [0, A, 0], color: '#b98a55' });
  for (const s of [-1, 1]) {
    p.caja({ tam: [w * 2 + 0.7, 0.08, 0.07], en: [0, A + 0.95, s * (w * 0.9 + 0.33)], color: OSC });
    p.caja({ tam: [w * 2 + 0.7, 0.45, 0.06], en: [0, A + 0.14, s * (w * 0.9 + 0.33)], color: o.color });
    p.caja({ tam: [0.07, 0.8, w * 1.8 + 0.7], en: [s * (w + 0.33), A + 0.14, 0], color: OSC });
  }
  p.tejado({ tam: [w * 2 + 1.1, 0.95, w * 1.8 + 1.0], en: [0, A + 1.6, 0], textura: tex.tejas({ color: '#c0553a' }) });
  p.cilindro({ radio: 0.03, alto: 1.2, lados: 6, en: [0, A + 2.5, 0], color: OSC });
  p.plano({ tam: [0.8, 0.5], en: [0.42, A + 3.4, 0.03], color: o.bandera, dobleCara: true });
  // escala
  for (const s of [-1, 1]) p.caja({ tam: [0.07, A + 0.2, 0.07], en: [s * 0.3 - w + 0.1, 0, w * 0.9 + 0.7], gira: [-9, 0, 0], color: OSC });
  for (let i = 0; i < 8; i++) p.caja({ tam: [0.6, 0.05, 0.05], en: [-w + 0.1, 0.35 + i * 0.44, w * 0.9 + 0.69 - i * 0.03], color: '#b98a55' });
  return p.fin();
});

// Toldo de campaña del general: cuatro postes, tejadillo de rayas y paño de fondo.
registrar('colina_toldo', { mundo: 'medieval', desc: 'Pabellón abierto por delante (+Z) con paño de fondo; el general se sienta en su centro.', op: { ancho: 4, fondo: 3, alto: 2.5, color: '#f6ecd2', color2: '#2456c8', fondoTela: '#2f5fd0' } }, (o) => {
  const p = new Pieza('colina_toldo');
  const W = o.ancho / 2, D = o.fondo / 2, H = o.alto;
  const tela = tex.tela({ color: o.color, color2: o.color2, rayas: 3, metros: 1.6 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.07, alto: H + (sz > 0 ? 0 : 0.2), lados: 7, en: [sx * W, 0, sz * D], color: OSC });
    p.esfera({ radio: 0.1, en: [sx * W, H + (sz > 0 ? 0.04 : 0.22), sz * D], lados: 8, color: ORO });
  }
  // tejadillo a dos aguas con faldón de picos
  p.tejado({ tam: [o.ancho + 0.7, 0.95, o.fondo + 0.7], en: [0, H, 0], textura: tela });
  p.caja({ tam: [o.ancho + 0.74, 0.08, o.fondo + 0.74], en: [0, H - 0.04, 0], color: o.color2 });
  const picos = 7, ww = (o.fondo + 0.7) / picos;
  for (const sx of [-1, 1]) for (let i = 0; i < picos; i++) p.extrusion({ forma: [[-ww / 2, 0], [ww / 2, 0], [0, -0.26]], fondo: 0.03, gira: [0, 90, 0], en: [sx * (o.ancho / 2 + 0.36), H - 0.04, -(o.fondo + 0.7) / 2 + (i + 0.5) * ww], color: i % 2 ? o.color2 : '#f6ecd2' });
  for (let i = 0; i < picos + 1; i++) p.extrusion({ forma: [[-0.2, 0], [0.2, 0], [0, -0.26]], fondo: 0.03, en: [-o.ancho / 2 - 0.35 + (i + 0.5) * ((o.ancho + 0.7) / (picos + 1)), H - 0.04, o.fondo / 2 + 0.36], color: i % 2 ? o.color2 : '#f6ecd2' });
  // paño de fondo
  p.plano({ tam: [o.ancho, H], en: [0, H / 2, -D + 0.02], textura: tex.tela({ color: o.fondoTela, color2: tono(o.fondoTela, 1.2), rayas: 0, metros: 1.4 }), dobleCara: true, tinta: false });
  p.caja({ tam: [o.ancho + 0.1, 0.1, 0.1], en: [0, H - 0.1, -D + 0.05], color: ORO });
  for (const sx of [-1, 1]) {
    p.cilindro({ radio: 0.03, alto: 0.95, centro: true, lados: 6, gira: [0, 0, 90], en: [sx * 1.15, 2.1, -D + 0.05], color: ORO });
    p.plano({ tam: [0.8, 1.45], en: [sx * 1.15, 1.35, -D + 0.04], textura: tex.estandarte({ color: '#d02222', color2: ORO, emblema: sx < 0 ? 'torre' : 'estrella' }), alfa: 0.5 });
  }
  // tarima de tablas bajo el asiento
  p.caja({ tam: [o.ancho - 0.5, 0.1, o.fondo - 0.5], en: [0, 0, 0], color: '#b98a55' });
  return p.fin();
});

// Silla del general (sella curul): patas en aspa, cojín y respaldo bajo.
registrar('colina_sella', { mundo: 'medieval', desc: 'Silla curul del general: madera, cojín azul y remates dorados. Asiento a 0,5 m. Mira a +Z.', op: { cojin: '#2456c8', madera: '#8a5a33' } }, (o) => {
  const p = new Pieza('colina_sella');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.cilindro({ radio: 0.04, radio2: 0.03, alto: 0.46, lados: 6, en: [sx * 0.3, 0, sz * 0.22], color: o.madera });
  p.caja({ tam: [0.7, 0.07, 0.56], en: [0, 0.46, 0], color: o.madera });
  p.caja({ tam: [0.66, 0.1, 0.52], en: [0, 0.53, 0], color: o.cojin });
  for (const sx of [-1, 1]) { p.caja({ tam: [0.06, 0.7, 0.06], en: [sx * 0.31, 0.55, -0.27], color: o.madera }); p.esfera({ radio: 0.065, en: [sx * 0.31, 1.3, -0.27], lados: 8, color: ORO }); }
  p.caja({ tam: [0.68, 0.45, 0.06], en: [0, 0.8, -0.27], color: tono(o.madera, 1.1) });
  p.caja({ tam: [0.5, 0.06, 0.07], en: [0, 1.0, -0.235], color: ORO });
  p.caja({ tam: [0.45, 0.14, 0.4], en: [0, 0, 0.5], color: '#b98a55' });
  return p.fin();
});

// Aguila legionaria con vexilo.
const texVexilo = () => texturaPropia('colina:vexilo', null, [256, 300], (g, w, h) => {
  g.fillStyle = '#d02222'; g.fillRect(0, 0, w, h);
  g.strokeStyle = ORO; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = ORO; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('SPQR', w / 2, h * 0.46);
  g.fillRect(36, h * 0.66, w - 72, 8);
  g.beginPath(); g.arc(w / 2, h * 0.82, 20, 0, 7); g.fill();
});
registrar('colina_aguila', { mundo: 'medieval', desc: 'Estandarte de legión: asta con águila dorada, discos y paño rojo SPQR (4 m). Mira a +Z.', op: { alto: 3.2 } }, (o) => {
  const p = new Pieza('colina_aguila');
  const A = o.alto;
  p.cilindro({ radio: 0.05, radio2: 0.04, alto: A, lados: 8, color: OSC });
  p.cilindro({ radio: 0.09, radio2: 0.01, alto: 0.3, lados: 8, en: [0, -0.28, 0], color: HIERRO });
  for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.15, alto: 0.045, lados: 14, gira: [90, 0, 0], centro: true, en: [0, A - 0.5 - i * 0.2, 0], color: ORO, emite: ORO, fuerza: 0.35 });
  // paño
  p.cilindro({ radio: 0.03, alto: 1.1, centro: true, lados: 6, gira: [0, 0, 90], en: [0, A - 1.35, 0.04], color: ORO });
  p.plano({ tam: [0.95, 1.1], en: [0, A - 1.95, 0.05], textura: texVexilo(), dobleCara: true, alfa: 0.5 });
  // águila: alas en extrusión simétrica
  const ala = [[0.05, 0.0], [0.2, 0.06], [0.45, 0.3], [0.62, 0.58], [0.4, 0.5], [0.36, 0.62], [0.24, 0.46], [0.18, 0.54], [0.08, 0.38]];
  const forma = [...ala.map(([x, y]) => [x, y]), ...ala.slice().reverse().map(([x, y]) => [-x, y])];
  p.extrusion({ forma, fondo: 0.05, en: [0, A + 0.02, 0], color: ORO, emite: ORO, fuerza: 0.3 });
  p.esfera({ radio: 0.12, en: [0, A + 0.2, 0], achata: 1.3, lados: 10, color: ORO });
  p.esfera({ radio: 0.07, en: [0.0, A + 0.42, 0.04], lados: 8, color: ORO });
  p.cilindro({ radio: 0.03, radio2: 0.0, alto: 0.12, lados: 5, en: [0.07, A + 0.41, 0.07], gira: [0, 0, -90], color: '#e6741f' });
  return p.fin();
});

// Armas apiladas: pabellón de lanzas y escudos rojos apoyados.
registrar('colina_armas', { mundo: 'medieval', desc: 'Trípode de lanzas (2,6 m) con dos escudos rectangulares rojos (scutum) apoyados.', op: { color: '#d02222' } }, (o) => {
  const p = new Pieza('colina_armas');
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.4, tx = Math.cos(a) * 0.5, tz = Math.sin(a) * 0.5;
    p.cilindro({ radio: 0.03, alto: 2.4, lados: 6, en: [tx, 0, tz], gira: [-Math.sin(a) * 13, 0, Math.cos(a) * 13], color: OSC });
    p.cilindro({ radio: 0.05, radio2: 0, alto: 0.3, lados: 5, en: [tx * 0.18, 2.35, tz * 0.18], gira: [-Math.sin(a) * 13, 0, Math.cos(a) * 13], color: HIERRO });
  }
  p.cilindro({ radio: 0.2, alto: 0.1, lados: 8, en: [0, 1.5, 0], color: '#d9c9a0' });
  for (const [x, z, g] of [[0.85, 0.1, 22], [-0.8, 0.5, -26]]) {
    p.caja({ tam: [0.68, 1.1, 0.07], en: [x, 0, z], gira: [-14, g * -0.4, g * 0.0], color: o.color });
    p.caja({ tam: [0.7, 0.07, 0.09], en: [x, 0.03, z + 0.02], gira: [-14, g * -0.4, 0], color: ORO });
    p.esfera({ radio: 0.1, media: true, en: [x, 0.55, z + 0.18], gira: [76, g * -0.4, 0], color: ORO });
  }
  return p.fin();
});

// Hoguera apagada con olla colgada.
registrar('colina_fogata', { mundo: 'medieval', desc: 'Hoguera apagada: corro de piedras, leños quemados, ceniza y una olla en trípode (0,9 m).', op: { olla: true } }, (o) => {
  const p = new Pieza('colina_fogata');
  for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.283; p.esfera({ radio: 0.17 + (i % 3) * 0.03, achata: 0.7, en: [Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.62], lados: 7, color: '#9a98a6', plana: true }); }
  p.cilindro({ radio: 0.5, alto: 0.05, lados: 14, en: [0, 0.02, 0], color: '#58546a' });
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.5; p.cilindro({ radio: 0.07, alto: 0.8, lados: 6, en: [Math.cos(a) * 0.35, 0.08, Math.sin(a) * 0.35], gira: [-Math.sin(a) * 68, 0, Math.cos(a) * 68], color: '#2a2530' }); }
  p.esfera({ radio: 0.05, en: [0.1, 0.09, 0.12], lados: 6, color: '#ff5a2a', emite: '#ff5a2a', fuerza: 1.2 });
  if (o.olla) {
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + 1; p.cilindro({ radio: 0.025, alto: 1.35, lados: 6, en: [Math.cos(a) * 0.85, 0, Math.sin(a) * 0.85], gira: [-Math.sin(a) * 38, 0, Math.cos(a) * 38], color: OSC }); }
    p.torno({ perfil: [[0.001, 0.0], [0.2, 0.02], [0.3, 0.2], [0.27, 0.34], [0.3, 0.36]], lados: 12, en: [0, 0.62, 0], color: '#3c3f55' });
    p.cilindro({ radio: 0.28, alto: 0.03, lados: 12, en: [0, 0.94, 0], color: '#a8641e' });
  }
  return p.fin();
});
