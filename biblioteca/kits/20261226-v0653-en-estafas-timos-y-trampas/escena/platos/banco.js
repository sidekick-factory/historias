// Hall de un banco de los años veinte: el edificio viejo del Merchants National Bank, convertido en banco falso (Muncie, Indiana, EE. UU., 1920).
// VARIANTE del decorado «banco-074c7489» del almacén. La base (platos/base/banco.js) NO se toca: aquí se giran sus
// perillas (quitar, carteles) y se añaden ventanas en las paredes, el rótulo de los costales, el reloj, el maletín y las marcas.
import base from './base/banco.js';
import { perillas } from '../perillas.js';
import reparto from '../reparto.js';
import '../piezas/banco-costal-rotulado.js';
import '../piezas/banco-pila-costales.js';
import '../piezas/banco-techo.js';

const LATON = '#e0a83a', REPISA = 1.065, VERDE = '#2f8a64';

const d = perillas(base, {
  // fuera lo que estorba a los personajes o es de otra historia
  quitar: ['reloj', 'puerta', 'banco_escupidera@1', 'banco_cordon@1', 'banco_cordon@2', 'mesa_simple@1', 'contrato@1', 'libros@1',
    'monedas@1', 'banco_madera@1', 'cartel@2', 'lampara@1', 'lampara@4', 'lampara@5'],
  carteles: { ventanilla: 'CAJA', 'ventanilla@1': 'AHORROS', 'cartel@1': 'PRIVADO', 'banco_friso@1': 'BANCO' },
});

// ---- la sala: más larga (el suelo sigue hasta z = 12) y con ventanas altas en las paredes laterales ----
d.sala = {
  ...d.sala,
  fondo: 24,
  techo: null,                 // el techo se pone aparte (no arroja sombra)
  huecos: [
    // pared derecha (x crece hacia la cámara): dos ventanales y la puerta de la calle
    { pared: 'der', x: 0.9, y: 0.7, ancho: 1.4, alto: 2.6 },
    { pared: 'der', x: 2.4, y: 0.7, ancho: 1.4, alto: 2.6 },
    { pared: 'der', x: 3.95, y: 0, ancho: 1.2, alto: 2.45 },
    // pared izquierda
    { pared: 'izq', x: 1.1, y: 0.7, ancho: 1.4, alto: 2.6 },
    { pared: 'izq', x: 3.4, y: 0.7, ancho: 1.4, alto: 2.6 },
  ],
};

const marcas = {
  ...d.marcas,
  centro: [0, 0, 3],
  puerta: [3.4, 0, 3.95],            // dentro, junto a la puerta de la calle (pared derecha)
  puerta_calle: [4.4, 0, 3.95],      // el umbral
  cajero1: [-2.2, 0, -0.55],         // tras la ventanilla SAVINGS
  cajero2: [0, 0, -0.55],            // tras la ventanilla TELLER
  cliente1: [-2.2, 0, 1.5],
  cliente2: [0, 0, 1.5],
  cliente3: [-1.1, 0, 2.5],          // la fila detrás de los dos primeros
  espera: [1.2, 0, 3.0],             // de pie, junto al banco de madera
  espera_sentado: [2.35, 0, 2.68],   // detrás del asiento del banco: con `agacha: true` se ve sentado (NO subir la y)
  mostrador: [0.3, REPISA, 0.2],    // encimera de mármol de la ventanilla central (objetos)
  mostrador_pie: [0, 0, 0.95],       // donde se para quien entrega
  costal: [-3.1, 0, 2.2],            // la pila de costales (centro de su base)
  reloj: [1.75, 3.55, 0.15],         // el reloj de pared
  maletin: [0.3, REPISA, 0.2],
  fajos: [-0.42, REPISA, 0.22],
};
d.marcas = marcas;

const P = (...e) => d.piezas.push(e);

// ---- ventanas con su cristal, en los huecos, y cortinas ----
for (const z of [0.9, 2.4]) P('ventana', { en: [4.4 + 0.125, 0.7, z], gira: -90, ancho: 1.4, alto: 2.6, marco: LATON, cruz: true });
for (const z of [1.1, 3.4]) P('ventana', { en: [-4.4 - 0.125, 0.7, z], gira: 90, ancho: 1.4, alto: 2.6, marco: LATON, cruz: true });
for (const z of [0.9, 2.4]) P('cortina', { en: [4.33, 0, z], gira: -90, ancho: 1.9, alto: 3.2, abierta: true, color: '#a5233a', barra: LATON });
for (const z of [1.1, 3.4]) P('cortina', { en: [-4.33, 0, z], gira: 90, ancho: 1.9, alto: 3.2, abierta: true, color: '#a5233a', barra: LATON });

// ---- la puerta de la calle (pared derecha), por donde entran los actores ----
P('puerta_interior', { en: [4.4, 0, 3.95], gira: -90, ancho: 1.2, alto: 2.45, color: '#7a4a2a', marco: LATON, id: 'puerta' });
P('cartel', { tipo: 'pared', texto: 'OPEN', ancho: 0.5, altoCartel: 0.2, en: [4.3, 1.6, 3.2], gira: -90, fondo: '#1f5a44', colorTexto: '#ffd45a' });
// la puerta del despacho (la de la línea de cajas)
P('puerta_interior', { en: [2.2, 0, 0], id: 'despacho', color: '#7a4a2a', marco: LATON });
// el techo, sin sombra
P('banco_techo', {});

// ---- el banco de espera, el reloj y el relleno del hall ----
P('banco_madera', { en: [2.35, 0, 2.95], largo: 1.8, color: '#7a4a2a', id: 'banco_madera' });
P('reloj_pared', { en: [1.75, 3.55, 0.135], id: 'reloj', radio: 0.3, hora: 10.17, anda: false, marco: LATON, color: '#fff9ea' });
P('banco_cordon', { en: [-1.0, 0, 3.6], largo: 1.4, n: 2 });
P('banco_cordon', { en: [1.7, 0, 1.15], largo: 1.0, n: 2, gira: -30 });
P('cartel', { tipo: 'poste', texto: 'NEXT WINDOW', ancho: 0.8, altoCartel: 0.3, alto: 1.35, en: [-3.55, 0, 1.0], fondo: VERDE, colorTexto: '#ffd45a' });
P('lampara', { tipo: 'mesa', en: [-2.7, REPISA, 0.25], color: '#2a7a52', fuerza: 1.4, alcance: 3.5 });
P('lampara', { tipo: 'mesa', en: [0.55, REPISA, 0.22], color: '#2a7a52', fuerza: 1.6, alcance: 3.5 });
P('lampara', { tipo: 'techo', en: [-3.0, 4.4, 3.8], alto: 1.3, color: VERDE, fuerza: 1.8, alcance: 6 });
P('lampara', { tipo: 'techo', en: [3.0, 4.4, 3.8], alto: 1.3, color: VERDE, fuerza: 1.8, alcance: 6 });
P('monedas', { en: [-2.15, REPISA, 0.2], n: 8, tipo: 'pilas', radio: 0.035, semilla: 3 });
P('papelera', { en: [3.9, 0, 1.0], semilla: 2 });
P('planta', { en: [-4.0, 0, 5.6], alto: 1.6, semilla: 3 });
P('planta', { en: [-3.95, 0, 5.4], alto: 1.5, semilla: 3 });
P('lampara', { tipo: 'pie', en: [3.55, 0, 4.9], color: LATON, fuerza: 1.2, alcance: 4 });
P('banco_escupidera', { en: [-0.9, 0, 5.4], escala: 0.8 });
P('alfombra', { en: [0, 0.014, 5.4], ancho: 2.6, redonda: true, color: '#1f4f8f', borde: '#e3b33d', motivo: '#13335f' });
P('planta', { en: [3.95, 0, 5.2], alto: 1.5, semilla: 6 });

// ---- los costales de la historia ----
P('banco_pila_costales', { en: marcas.costal, gira: 8, id: 'costales', color: '#d8c08a' });
P('banco_costal_rotulado', { en: [-1.85, REPISA, 0.22], alto: 0.55, tumbado: true, gira: -4, id: 'costal_ventanilla', color: '#d8c08a' });
// ---- sobre el mostrador de la ventanilla central ----
P('fajos', { en: marcas.fajos, n: 8, tam: 0.22, id: 'fajos' });
P('maletin', { en: marcas.maletin, abierto: true, lleno: true, angulo: 72, id: 'maletin', color: '#5a3a22', gira: 8 });

// ---- el banco de pruebas: las cámaras de los planos reales (1, 2, 7–15, 17, 21, 22, 24, 25) ----
const CAMS = [
  { n: 'conjunto', a: [0.2, 0, 2], alto: 9, apunta: 0.4, lado: 0, altura: 2, focal: 28 },                      // 1, 14, 21, 24: desde la puerta
  { n: 'ventanilla', a: [0, 0, 0.5], plano: 'medio', lado: -10, altura: 2, focal: 45 },                            // 2, 12, 22: medio a la ventanilla
  { n: 'cajeros', a: [-1.1, 0, -0.55], alto: 6, apunta: 0.5, lado: -10, altura: 2, focal: 45 },                  // 7: los dos cajeros
  { n: 'fila', a: [-1.1, 0, 1.5], alto: 6, apunta: 0.5, lado: -14, altura: 3, focal: 40 },                     // 8: americano en fila
  { n: 'maletin', a: 'maletin', plano: 'detalle', lado: 0, altura: 22, focal: 40 },                               // 2, 22, 25
  { n: 'picado', a: [0, 0, 2], alto: 10, apunta: 0.3, lado: 14, altura: 12, focal: 28 },                          // 14, 21, 24
  { n: 'reloj', a: 'reloj', plano: 'primer', lado: 0, altura: 0, focal: 40 },                                     // 13
  { n: 'espera', a: [2.35, 0.45, 2.7], alto: 3.2, apunta: 0.5, lado: -12, altura: 2, focal: 40 },                 // 13, 15
  { n: 'entrada', a: [3.0, 0, 3.4], alto: 4.5, apunta: 0.45, lado: -50, altura: 3, focal: 30 },                        // 10: el millonario entra por la puerta
  { n: 'costales', a: 'costales', alto: 3.2, apunta: 0.45, lado: 14, altura: 6, focal: 40 },                     // 5-bis, 17, 24
];
const QUIEN = {
  conjunto: ['cajero1', 'cajero2', 'apostador1', 'apostador2', 'millonario', 'mensajero', 'estafador', 'transeunte'],
  ventanilla: ['estafador', 'millonario'],
  cajeros: ['cajero1', 'cajero2'],
  fila: ['apostador1', 'apostador2'],
  maletin: [], picado: ['cajero1', 'cajero2', 'apostador1', 'apostador2', 'millonario', 'mensajero', 'estafador', 'transeunte'],
  reloj: [], espera: ['millonario'], costales: [], entrada: ['millonario'],
};
const EN = { cajero1: 'cajero1', cajero2: 'cajero2', apostador1: 'cliente1', apostador2: 'cliente2', millonario: 'espera', mensajero: 'puerta', estafador: 'cliente3', transeunte: 'centro' };
const EN_PLANO = { entrada: { millonario: 'puerta' }, ventanilla: { estafador: 'cajero2', cajero2: 'cajero2', millonario: 'cliente2' }, espera: { millonario: 'espera_sentado' }, costales: { mensajero: 'costal' } };
const act = (c) => { const n = c.n; return Object.fromEntries((QUIEN[n] || []).map((k) => [k, { en: (EN_PLANO[n] || {})[k] || EN[k], mira: 'der', expresion: 'neutro', ...(n === 'espera' ? { acciones: [{ t: 0, agacha: true }] } : {}) }])); };

d.banco = {
  centro: [0, 0, 2.5],
  amplitud: 9,
  camaras: CAMS.map(({ n, ...c }) => c),
  corto: {
    duracion: CAMS.length,
    reparto: Object.fromEntries(Object.entries(reparto).filter(([k]) => ['cajero1', 'cajero2', 'apostador1', 'apostador2', 'millonario', 'mensajero', 'estafador', 'transeunte'].includes(k))),
    planos: CAMS.map(({ n, ...c }, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0, actores: act({ n }) })),
  },
};
export default d;
