// Plató «mapa»: la Tiro de hoy, vista desde el cielo: bloques modernos (`edificio` del kit a escala de maqueta), calles con
// coches sobre el istmo, la avenida encima del viejo dique, parques con palmeras, y bloques sobre la isla (cada uno tapa
// entera una casita antigua, así que no hace falta esconderlas). En coordenadas del mundo del plató: ponla en [0, 0, 0].
// El suelo del istmo es la pieza `mapa_arena_hoy` (a escala 1): sin ella los bloques del istmo quedan sobre el mar.
import { Pieza, tex, registrar, hacer, util } from '../motor/src/motor.js';
import { ISLA, DIQUE, anchoIstmo, casasIsla } from './mapa-comun.js';

const { azar } = util;
const SUELO = 0.43, ESC = 0.3;
const COLORES = ['#f6f3ec', '#ece0c8', '#d9e8f2', '#f4d9c2', '#e8e4d8', '#fbefd9', '#dfe9dc'];
const COCHES = ['#e23b3b', '#2f6fd8', '#f2c230', '#f6f6f2', '#2fa866', '#22242e', '#f08a24'];

registrar('mapa_ciudad_hoy', {
  mundo: 'actual',
  desc: 'Ciudad moderna de Tiro sobre el istmo y la isla del mapa cenital (bloques, calles, coches, parques); en coordenadas del mundo del plató.',
  op: { encendidas: 0.25, semilla: 3 },
}, (o) => {
  const p = new Pieza('mapa_ciudad_hoy', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const bloque = (x, y, z, { pisos, gira = 0, ancho = 12, fondo = 10 } = {}) => p.pon(hacer('edificio', {
    ancho, fondo, pisos: pisos ?? r.entero(3, 8), altoPiso: 3.2, color: r.elige(COLORES), ventana: r.elige(['#7db3e6', '#8fc8e8', '#6fa6d8']),
    encendidas: o.encendidas, portal: false, semilla: r.entero(1, 99),
  }), { en: [x, y, z], gira, escala: ESC });
  const coche = (x, y, z, gira = 0) => p.pon(hacer('coche', { color: r.elige(COCHES) }), { en: [x, y, z], gira, escala: 0.34 });
  const palmera = (x, y, z) => p.pon(hacer('arbol', { tipo: 'palmera', alto: 2.6, semilla: r.entero(1, 9) }), { en: [x, y, z] });

  // la avenida sobre el viejo dique
  const largoDique = DIQUE.desde - DIQUE.hasta;
  p.pon(hacer('carretera', { largo: largoDique - 1, ancho: 3.0, aceras: false }), { en: [0, DIQUE.alto + 0.02, (DIQUE.desde + DIQUE.hasta) / 2], gira: 90, escala: [1, 3, 1] });
  for (const [z, s] of [[30, 1], [12, -1], [-8, 1], [-18, -1]]) coche(s * 0.7, DIQUE.alto + 0.12, z, s > 0 ? 90 : -90);

  // calles transversales sobre el istmo, con coches
  const calles = [44, 31, 19, 7, -5, -15];
  for (const z of calles) {
    const L = 2 * anchoIstmo(z) - 4;
    p.pon(hacer('carretera', { largo: L, ancho: 2.2, aceras: false }), { en: [0, SUELO, z], escala: [1, 3, 1] });
    for (let k = 0; k < 3; k++) { const x = r.signo() * r.entre(6, L / 2 - 2); coche(x, SUELO + 0.05, z + (x > 0 ? 0.5 : -0.5), x > 0 ? 0 : 180); }
  }
  // manzanas entre calles; algún hueco es un parque con palmeras
  for (const z of [37.5, 25, 13, 1, -10, -20.2]) {
    const h = anchoIstmo(z) - 3.2;
    for (const s of [-1, 1]) for (let x = 6.2; x < h; x += 5.4) {
      if (r() < 0.22) {
        p.plano({ suelo: true, tam: [4.4, 3.6], en: [s * x, SUELO + 0.05, z], textura: tex.hierba({ color: '#5fb847', metros: 3 }), tinta: false, sombra: false });
        palmera(s * x - 1, SUELO + 0.05, z - 0.6); palmera(s * x + 1.2, SUELO + 0.05, z + 0.7);
      } else bloque(s * x, SUELO, z);
    }
  }
  // la isla: un bloque encima de cada casita antigua (la tapa entera)
  for (const [x, z, , , , g] of casasIsla()) bloque(ISLA.x + x, ISLA.alto + 0.04, ISLA.z + z, { pisos: r.entero(3, 7), gira: g, ancho: 11.33, fondo: 11.33 });
  // la costa de hoy, a los lados del pueblo viejo
  for (const z of [62, 71]) for (const s of [-1, 1]) for (let x = 33; x < 66; x += 6.5) if (r() > 0.25) bloque(s * x, 0, z + r.entre(-0.8, 0.8));
  for (const s of [-1, 1]) p.pon(hacer('carretera', { largo: 40, ancho: 2.2, aceras: false }), { en: [s * 49, 0.02, 66.5], escala: [1, 3, 1] });
  return p.fin();
});
