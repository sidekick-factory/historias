// museo — sala del museo Boijmans (Róterdam, 1937). El cuadro grande de la pared del fondo es el «Vermeer» falso.
// Sala 9 × 6 × 4,2 m centrada en el origen: pared del fondo en z = −3, paredes laterales en x = ±4,5. Se mira desde +Z.
import '../piezas/cuadro_vermeer.js';
import '../piezas/museo-parquet.js';
import '../piezas/museo-banqueta.js';
import '../piezas/museo-cordon.js';
import '../piezas/museo-foco.js';
import '../piezas/museo-busto.js';
import '../piezas/museo-vitrina.js';
import '../piezas/museo-cornisa.js';
import '../piezas/museo-pilastra.js';
import '../piezas/museo-artesonado.js';

const ZF = -2.99;          // cara de la pared del fondo, 1 cm por delante
const XL = 4.49;           // paredes laterales

const reparto = {
  bredius: { ropa: { color: '#3a2f4a', patron: 'traje', color2: '#f3f0e8' }, pelo: 'calvo', barba: 'corta', colorBarba: '#e6dfd2', gafas: 'redondas', objeto: 'lupa' },
  experto2: { ropa: { color: '#4a5a6a', patron: 'traje', color2: '#f3f0e8', corbata: '#c0392b' }, sombrero: 'chistera', bigote: 'fino' },
  experto3: { ancho: 1.1, ropa: { color: '#2f5d4a', patron: 'traje', color2: '#f3f0e8' }, sombrero: 'bonete', gafas: 'cuadradas' },
};

const marcas = {
  cuadro: [0, 0, -2.9],              // al pie del cuadro grande (el cuadro cuelga con su centro a y = 1,95)
  ante_cuadro: [0, 0, -1.2],
  bredius: [0.4, 0, -0.8],
  experto2: [-1.7, 0, -0.5],
  experto3: [2.2, 0, -0.4],
  bredius_cuadro: [0.3, 0, -2.6],    // pegado al cuadro (0,4 m de la pared), por el hueco del cordón
  trio_izq: [-0.75, 0, -1.4],
  trio_cen: [0.2, 0, -1.3],
  trio_der: [1.15, 0, -1.4],
  banco_izq: [-2.6, 0.46, 1.5],
  banco_der: [2.6, 0.46, 1.5],
  centro: [0, 0, -1],
};

const camaras = [
  { a: [0.2, 1.0, -1.2], alto: 10, apunta: 0.5, lado: 0, altura: 5, focal: 28 },                    // general del museo (plano 12)
  { a: 'figurante1', plano: 'medio', lado: 10, focal: 45 },                                          // medio de un personaje a 0,4 m del cuadro
  { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: -6, focal: 35 },                      // conjunto frente al cuadro (plano 20)
  { a: 'figurante2', plano: 'primer', lado: -8, focal: 55 },                                        // primer plano de una cara, cuadro de fondo
];

// El banco de pruebas lleva aquí los tres expertos del reparto en las cuatro cámaras reales.
const exp = (en, x = {}) => ({ en, mira: 'der', ...x });
const planosBanco = [
  { plato: 'banco', de: 0, camara: { ...camaras[0], empuje: 0 }, actores: {
    bredius: exp('bredius', { mira: 'izq', pose: 'celebrar', expresion: 'sorpresa' }),
    experto2: exp('experto2', { pose: 'sostener', expresion: 'contento' }),
    experto3: exp('experto3', { mira: 'izq', pose: 'sostener', expresion: 'contento' }) } },
  { plato: 'banco', de: 1, camara: { ...camaras[1], a: 'bredius', empuje: 0 }, actores: {
    bredius: exp('bredius_cuadro', { mira: 'izq', pose: 'celebrar', expresion: 'orgulloso' }) } },
  { plato: 'banco', de: 2, camara: { a: ['bredius', 'experto2', 'experto3'], plano: 'conjunto', lado: -6, focal: 35, empuje: 0 }, actores: {
    bredius: exp('trio_cen', { pose: 'celebrar', expresion: 'risa' }),
    experto2: exp('trio_izq', { pose: 'celebrar', expresion: 'risa' }),
    experto3: exp('trio_der', { mira: 'izq', pose: 'celebrar', expresion: 'risa' }) } },
  { plato: 'banco', de: 3, camara: { a: 'bredius', plano: 'primer', lado: -8, focal: 55, empuje: 0 }, actores: {
    bredius: exp('trio_cen', { pose: 'sostener', expresion: 'codicia' }) } },
];

export default {
  luz: { base: 'interior_calido', cielo: { arriba: '#220a12', medio: '#220a12', horizonte: '#220a12' } },   // lo que quede fuera de la sala se pierde en sombra
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tablones', color: '#8a5028' }, y: -0.03 },
  sala: {
    ancho: 9, fondo: 6, alto: 4.2,
    pared: '#8c1530', pared_fondo: '#821230',
    suelo: '#b9743a', techo: '#4a1220',
    zocalo: '#e2d2ac', zocaloAlto: 0.5,
  },
  marcas,
  piezas: [
    // suelo
    ['museo_parquet', { en: [0, 0, 0], ancho: 9, fondo: 6 }],
    ['alfombra', { en: [0, 0.02, -0.4], ancho: 2.6, largo: 4.6, color: '#2a5cb8', borde: '#e3b33d', motivo: '#16306f' }],

    // pared del fondo: el cuadro grande, pilastras, focos, cuadros menores
    ['cuadro_vermeer', { id: 'cuadro', en: [0, 1.95, ZF], ancho: 1.8, alto: 2.1 }],
    ['museo_foco', { en: [-0.5, 3.28, ZF], ancho: 0.8, luz: true, fuerza: 0.8, alcance: 6.5 }],
    ['museo_foco', { en: [0.5, 3.28, ZF], ancho: 0.8, luz: true, fuerza: 0.8, alcance: 6.5 }],
    ['museo_pilastra', { en: [-1.85, 0, ZF], alto: 3.9 }],
    ['museo_pilastra', { en: [1.85, 0, ZF], alto: 3.9 }],
    ['museo_pilastra', { en: [-4.2, 0, ZF], alto: 3.9 }],
    ['museo_pilastra', { en: [4.2, 0, ZF], alto: 3.9 }],
    ['cuadro', { en: [-3.05, 2.2, ZF], ancho: 1.0, alto: 1.35, tipo: 'retrato', marco: '#d9a73a', semilla: 3 }],
    ['cuadro', { en: [3.05, 2.2, ZF], ancho: 1.1, alto: 0.85, tipo: 'paisaje', marco: '#d9a73a', semilla: 5 }],
    ['museo_foco', { en: [-3.05, 3.0, ZF], ancho: 0.5, luz: false }],
    ['museo_foco', { en: [3.05, 3.0, ZF], ancho: 0.5, luz: false }],
    ['cartel', { id: 'placa', tipo: 'pared', en: [1.38, 1.3, ZF + 0.01], texto: 'VERMEER', ancho: 0.4, altoCartel: 0.2, fondo: '#f1e7c9', colorTexto: '#2a1a2e' }],
    ['museo_cornisa', { en: [0, 3.9, ZF], largo: 9 }],

    // paredes laterales
    ['museo_cornisa', { en: [-XL, 3.9, 0], gira: 90, largo: 6 }],
    ['museo_cornisa', { en: [XL, 3.9, 0], gira: -90, largo: 6 }],
    ['cuadro', { en: [-XL, 2.15, -1.2], gira: 90, ancho: 1.2, alto: 0.9, tipo: 'paisaje', marco: '#c9962f', semilla: 8 }],
    ['cuadro', { en: [-XL, 2.15, 1.3], gira: 90, ancho: 0.8, alto: 1.1, tipo: 'retrato', marco: '#d9a73a', semilla: 2 }],
    ['cuadro', { en: [XL, 2.15, -1.2], gira: -90, ancho: 0.9, alto: 1.2, tipo: 'retrato', marco: '#d9a73a', semilla: 11 }],
    ['cuadro', { en: [XL, 2.15, 1.3], gira: -90, ancho: 1.3, alto: 0.95, tipo: 'mapa', marco: '#c9962f', semilla: 4 }],
    ['museo_pilastra', { en: [-XL, 0, 0], gira: 90, alto: 3.9 }],
    ['museo_pilastra', { en: [XL, 0, 0], gira: -90, alto: 3.9 }],

    // delante del cuadro: cordón con hueco en el centro, bancos de visitantes
    ['museo_cordon', { en: [-2.5, 0, -1.9], largo: 1.6 }],
    ['museo_cordon', { en: [0.9, 0, -1.9], largo: 1.6 }],
    ['museo_banqueta', { id: 'banco_izq', en: [-2.6, 0, 1.5], largo: 1.6, tapiz: '#1f7f78' }],
    ['museo_banqueta', { id: 'banco_der', en: [2.6, 0, 1.5], largo: 1.6, tapiz: '#1f7f78' }],

    // esculturas, vitrina, plantas: lo que rompe las líneas
    ['museo_busto', { en: [-3.7, 0, -2.3], gira: 12 }],
    ['museo_busto', { en: [3.7, 0, -2.3], gira: -12, alto: 1.0 }],
    ['museo_vitrina', { en: [-3.95, 0, 0.2], gira: 90 }],
    ['planta', { en: [3.95, 0, -0.6], alto: 1.6, semilla: 3 }],
    ['maceta', { en: [-4.0, 0, 2.3], alto: 1.4, semilla: 2 }],
    ['maceta', { en: [4.0, 0, 2.3], alto: 1.2, semilla: 5 }],

    // luces del techo
    ['museo_artesonado', { en: [0, 4.2, 0], ancho: 9, fondo: 6 }],
    ['lampara', { en: [-1.9, 3.94, -0.9], tipo: 'techo', color: '#c9962f', alto: 0.9, fuerza: 1.1, alcance: 7 }],
    ['lampara', { en: [1.9, 3.94, -0.9], tipo: 'techo', color: '#c9962f', alto: 0.9, fuerza: 1.1, alcance: 7 }],
    ['lampara', { en: [-2.3, 0, 1.9], tipo: 'pie', color: '#e8b93a', fuerza: 1.0, alcance: 5 }],
  ],
  banco: {
    centro: [0, 0, -1], amplitud: 8,
    figurantes: [[0.3, 0, -2.6], [0.2, 0, -1.3]],
    camaras,
    duracion: 4,
    corto: { reparto, planos: planosBanco },
  },
};
