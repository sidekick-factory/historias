// Plató «mapa»: la isla de Tiro en miniatura vista desde el cielo (unos 34 × 27 m): roca, murallas de arenisca con
// torres, casitas de azotea, el templo, una plaza y un puertecito a la derecha (+X) con dos naves de vela púrpura.
// Origen = centro de la isla a nivel del agua (y = 0). Partes: `casas` (las casitas antiguas), `luces` (fuegos y
// antorchas que solo se ven de noche: se encienden solas cuando las luces puntuales cuentan, `noche`).
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
import { ISLA, contornoIsla, casasIsla } from './mapa-comun.js';

const { tono, azar } = util;
const PIEDRA = '#e3c48d', PURPURA = '#8e3fb0';
const plana = (pts) => pts.map(([x, z]) => [x, -z]);   // [x, z] del suelo → forma de extrusión tumbada (gira -90 en X)

registrar('mapa_isla', {
  mundo: 'medieval',
  desc: 'Isla de Tiro en miniatura para el mapa cenital (34 × 27 m): rocas, espuma, murallas con torres, casitas, templo y puerto. partes.casas, partes.luces.',
  op: { color: PIEDRA, bandera: PURPURA },
}, (o) => {
  const p = new Pieza('mapa_isla', { tinta: 'edificio' });
  const r = azar(5);
  const H = ISLA.alto;

  // espuma alrededor y faldón de roca
  p.extrusion({ forma: plana(contornoIsla(1.24)), fondo: 0.1, en: [0, 0.12, 0], gira: [-90, 0, 0], color: '#f4fbff', emite: '#ffffff', fuerza: 0.25, tinta: false, sombra: false });
  p.extrusion({ forma: plana(contornoIsla(1.15)), fondo: 0.1, en: [0, 0.2, 0], gira: [-90, 0, 0], color: '#8fd8e6', tinta: false, sombra: false, funde: true });
  p.extrusion({ forma: plana(contornoIsla(1.1)), fondo: 1.0, en: [0, 0.05, 0], gira: [-90, 0, 0], textura: tex.roca({ color: '#b39b7a', metros: 3 }) });
  const borde = contornoIsla(1.11, 52);
  borde.forEach(([x, z], i) => {
    if (z > 11 && Math.abs(x) < 3.5) return;   // donde llega el dique
    if (x > 14 && Math.abs(z) < 6) return;     // boca del puerto
    p.esfera({ radio: r.entre(0.7, 1.35), achata: 0.62, en: [x * r.entre(0.98, 1.04), 0.35, z * r.entre(0.98, 1.04)], lados: 7, plana: true, color: tono('#a8916f', r.entre(0.85, 1.12)) });
  });

  // plataforma de sillares y suelo de la ciudad
  p.extrusion({ forma: plana(contornoIsla(1.0)), fondo: H + 0.4, en: [0, -0.4 + (H + 0.4) / 2, 0], gira: [-90, 0, 0], textura: tex.sillares({ color: tono(o.color, 0.95), metros: 1.6, filas: 3 }) });
  p.extrusion({ forma: plana(contornoIsla(0.975)), fondo: 0.04, en: [0, H + 0.02, 0], gira: [-90, 0, 0], textura: tex.tierra({ color: '#efdcae', metros: 4, piedras: 20 }), tinta: false, funde: true });

  // murallas y torres
  const anillo = contornoIsla(0.985);
  const sill = tex.sillares({ color: o.color, metros: 1.4, filas: 3 });
  const n = anillo.length;
  for (let i = 0; i < n; i++) {
    const [x0, z0] = anillo[i], [x1, z1] = anillo[(i + 1) % n];
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = Math.hypot(x1 - x0, z1 - z0), g = -Math.atan2(z1 - z0, x1 - x0) * 180 / Math.PI;
    if (mz > 10 && Math.abs(mx) < 2.2) continue;   // la puerta del dique
    p.caja({ tam: [L + 0.5, 2.4, 1.0], en: [mx, H, mz], gira: g, textura: sill });
    p.caja({ tam: [L + 0.5, 0.12, 0.7], en: [mx, H + 2.4, mz], gira: g, color: '#f3dcab', funde: true });
    const na = Math.max(2, Math.round(L / 1.1));
    for (let k = 0; k < na; k++) {
      const u = (k + 0.5) / na - 0.5, nx = -(z1 - z0) / L, nz = (x1 - x0) / L;   // normal hacia fuera (el contorno va en sentido antihorario visto con z hacia abajo)
      p.caja({ tam: [0.45, 0.45, 0.3], en: [mx + (x1 - x0) * u - nx * 0.38, H + 2.4, mz + (z1 - z0) * u - nz * 0.38], gira: g, color: tono(o.color, 0.97), funde: true });
    }
  }
  anillo.forEach(([x, z], i) => {
    const puerta = z > 10 && Math.abs(x) < 3.2;
    if (i % 2 && !puerta) return;
    const cuadrada = i % 4 === 0, alto = puerta ? 4.4 : 3.6, rt = puerta ? 1.35 : 1.15;
    if (cuadrada) p.caja({ tam: [rt * 2, alto, rt * 2], en: [x, H, z], gira: -Math.atan2(z, x) * 180 / Math.PI, textura: sill });
    else p.cilindro({ radio: rt, alto, en: [x, H, z], lados: 12, textura: sill });
    p.cilindro({ radio: rt * 1.08, alto: 0.25, en: [x, H + alto, z], lados: cuadrada ? 4 : 12, gira: cuadrada ? 45 - Math.atan2(z, x) * 180 / Math.PI : 0, color: '#f3dcab', funde: true });
    if (i % 6 === 0 || puerta) {   // banderas púrpura (tumbadas al viento, para que se lean desde arriba)
      p.cilindro({ radio: 0.07, alto: 2.2, en: [x, H + alto, z], lados: 5, color: '#5b3a29' });
      p.caja({ tam: [1.7, 0.08, 0.95], en: [x + 0.85, H + alto + 1.75, z], gira: [0, -15, -18], color: o.bandera });
    }
  });

  // templo de Melqart, plaza con obelisco, palmeras
  p.pon(hacer('templo', { ancho: 9, fondo: 12, alto: 5, columnas: 6, color: '#f6efe0', tejado: '#c8573a' }), { en: [-4, H, -3.5], escala: 0.52 });
  p.plano({ suelo: true, tam: [4.6, 4.6], en: [5, H + 0.06, 2], textura: tex.adoquin({ color: '#e2c79a', metros: 2 }), tinta: false });
  p.pon(hacer('obelisco', { alto: 8, color: '#d9b98a' }), { en: [5, H, 2], escala: 0.42 });
  for (const [x, z, s] of [[-9, 4, 2], [9, -6, 3], [1, -8, 4], [-12, -2, 5], [7.5, 5.5, 6]]) p.pon(hacer('arbol', { tipo: 'palmera', alto: 3.2, semilla: s }), { en: [x, H, z] });

  // casitas antiguas (azoteas planas; algunas con toldo)
  const casas = p.parte('casas');
  const colores = ['#f7efdc', '#f1dfbb', '#ead0a0', '#fbf5e8', '#e9c792', '#f3e4c8'];
  for (const [x, z, w, d, h, g] of casasIsla()) {
    const c = r.elige(colores);
    casas.caja({ tam: [w, h, d], en: [x, H, z], gira: g, color: c });
    casas.caja({ tam: [w + 0.16, 0.14, d + 0.16], en: [x, H + h, z], gira: g, color: tono(c, 1.06), funde: true });
    const q = r();
    if (q < 0.3) casas.caja({ tam: [w * 0.5, 0.06, d * 0.45], en: [x - w * 0.18, H + h + 0.75, z], gira: g, color: r.elige([PURPURA, '#2fa3a0', '#e0703a', PURPURA]) });
    else if (q < 0.55) casas.caja({ tam: [w * 0.45, 0.7, d * 0.45], en: [x + w * 0.2, H + h, z - d * 0.2], gira: g, color: tono(c, 0.96) });
  }

  // puerto a la derecha: dos espigones y dos naves tirias
  const muelle = tex.sillares({ color: tono(o.color, 0.9), metros: 1.4, filas: 2 });
  for (const s of [-1, 1]) {
    p.caja({ tam: [10, 1.3, 1.6], en: [19.5, -0.4, s * 6.2], textura: muelle });
    p.cilindro({ radio: 1.1, alto: 2.6, en: [24.5, -0.4, s * 6.2], lados: 10, textura: muelle });
  }
  p.caja({ tam: [1.6, 1.3, 12.4], en: [15.2, -0.4, 0], textura: muelle });
  p.pon(hacer('barco', { largo: 7, vela: o.bandera, color2: '#f2c230', escudos: false }), { en: [19.6, 0, -2.6], escala: 0.45 });
  p.pon(hacer('barco', { largo: 7, vela: o.bandera, color2: '#f6eedb', escudos: false }), { en: [20.4, 0, 2.4], gira: 180, escala: 0.45 });

  // luces de la noche: fuegos en patios y antorchas en lo alto de la muralla
  const luces = p.parte('luces');
  const fuego = (x, y, z, rr) => {
    luces.esfera({ radio: rr, en: [x, y, z], lados: 8, emite: '#ffae42', fuerza: 3.4, tinta: false, sombra: false });
    luces.esfera({ radio: rr * 0.5, en: [x, y + rr * 0.2, z], lados: 6, emite: '#fff2b0', fuerza: 4, tinta: false, sombra: false, funde: true });
  };
  anillo.forEach(([x, z], i) => { if (i % 2 === 1) fuego(x, H + 2.75, z, 0.32); });
  for (const [x, z] of [[5, 2], [-4, 3.2], [-1.2, 12], [1.2, 12], [10, -4], [-10, -6], [3, -9], [-7, 7], [11, 5], [-13, 2]]) fuego(x, H + 0.6, z, 0.4);
  for (const [x, z] of [[19.5, 6.2], [19.5, -6.2], [24.5, 6.2], [24.5, -6.2]]) fuego(x, 2.6, z, 0.35);
  const ref = p.luz({ en: [2, H + 5, 2], color: '#ffb35a', fuerza: 3.2, alcance: 22 });
  p.luz({ en: [-8, H + 5, -6], color: '#ffa04a', fuerza: 2.6, alcance: 18, parpadea: 0.15 });
  p.luz({ en: [0, H + 5, 13], color: '#ffb35a', fuerza: 2.6, alcance: 16, parpadea: 0.2 });
  p.anima((t, g) => {
    const k = ref.userData.fuerza ? ref.intensity / ref.userData.fuerza : 1;
    g.userData.partes.luces.visible = k > 0.7;
  });
  return p.fin();
});
