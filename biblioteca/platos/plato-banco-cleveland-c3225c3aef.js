// Plató «banco-cleveland»: el banco con ventanillas de Cleveland (Ohio, EE. UU.), 1900. Mármol crema y verde, latón, reja,
// cajas de seguridad, retrato de Carnegie, calculadoras de atrezo y sacos de dinero. VARIANTE del decorado «banco-074c7489»:
// la base (platos/base/banco-cleveland.js) NO se toca; aquí solo se giran sus perillas y se añaden piezas y marcas.
import base from './base/banco-cleveland.js';
import { perillas } from '../perillas.js';
import '../piezas/bancoc-retrato.js';

const R = 1.065;   // altura de la encimera de las ventanillas

const p = perillas(base, {
  // lo que estorba a la fila de banqueros o es de otra historia (el contrato de la mesa, los cordones de cola, el banco de espera)
  quitar: ['banco_cordon@1', 'banco_cordon@2', 'contrato@1', 'banco_madera@1', 'cartel@2'],
  carteles: { 'ventanilla@1': 'SAVINGS' },
});

// Marcas: las de la base más las de los planos de esta historia (mira planos.md).
const marcas = {
  ...p.marcas,
  // ventanillas: banquero detrás, público delante
  ventanilla1: [0, 0, 0], ventanilla2: [-2.2, 0, 0], ventanilla3: [2.2, 0, 0],
  cajero2: [-2.2, 0, -0.55],           // banquero tras la reja SAVINGS
  cajero3: [2.3, 0, 0.5],              // tercer banquero, a la puerta del despacho
  publico1: [0.6, 0, 0.6],             // Cassie ante TELLER (= cliente)
  publico2: [-1.6, 0, 0.6],            // Cassie ante SAVINGS
  publico3: [1.3, 0, 1.05],            // Cassie ante el tercer banquero
  // los cuatro banqueros en fila, de frente a la cámara (de izquierda a derecha)
  fila1: [-1.8, 0, 1.9], fila2: [-0.6, 0, 1.9], fila3: [0.6, 0, 1.9], fila4: [1.8, 0, 1.9],
  // la misma fila a lo largo de X, todos mirando a la derecha (P19)
  fila_perfil1: [-1.8, 0, 2.6], fila_perfil2: [-0.6, 0, 2.6], fila_perfil3: [0.6, 0, 2.6], fila_perfil4: [1.8, 0, 2.6],
  // pareja flaco/gordo junto al retrato de Carnegie (P10, P11)
  duo1: [3.0, 0, 1.0], duo2: [1.85, 0, 1.2],
  retrato: [3.85, 1.7, 0.13],          // el cuadro de Carnegie (pared, a la derecha de la puerta)
  cajas_cliente: [3.55, 0, 2.6],       // ante las cajas de seguridad de la pared derecha (P8; mira a la der)
  calc: [1.55, 0, 0.55],               // la calculadora gigante (en el suelo, a la derecha del cliente)
};

// ---- cámaras de los planos reales (P2, 8, 9, 10, 11, 12, 14, 18, 19, 23, 24) y el reparto para probarlas ----
const REPARTO = {
  cassie: { cuerpo: 'tunica', ropa: { color: '#9b2fc9', cuello: '#ffffff' }, sombrero: 'sombrero', pelo: 'rizado', colorPelo: '#6b4226' },
  conocido: { ropa: { color: '#7f8794', patron: 'traje', corbata: '#8a2430' }, sombrero: 'chistera', bigote: 'fino' },
  flaco: { altura: 1.82, ancho: 0.9, ropa: { color: '#4a5d3a', patron: 'traje' }, sombrero: 'chistera', gafas: 'redondas', bigote: 'fino' },
  gordo: { ancho: 1.45, ropa: { color: '#1f3f8a', patron: 'chaleco' }, sombrero: 'chistera', bigote: 'grande' },
  banquero3: { ropa: { color: '#3a3a4a', patron: 'traje' }, sombrero: 'sombrero', barba: 'corta' },
  banquero4: { ropa: { color: '#6a2030', patron: 'traje' }, sombrero: 'chistera', gafas: 'cuadradas' },
};
const FILA = ['fila1', 'fila2', 'fila3', 'fila4'];
const CAMARAS = [
  // 0 · P2, P24: de frente a la ventanilla, Cassie/flaco ante el cajero, la calculadora a la derecha
  { muestra: 'calc1', cam: { a: ['cajero', 'cliente', 'calc'], plano: 'americano', lado: -8, altura: 2, focal: 35 },
    actores: { gordo: { en: 'cajero', mira: 'izq', pose: 'empujar', expresion: 'codicia' }, cassie: { en: 'cliente', mira: 'der', expresion: 'contento' } } },
  // 1 · P10: medio al flaco junto al retrato de Carnegie
  { cam: { a: 'duo1', plano: 'medio', lado: -12, altura: 2, focal: 45, desplaza: [-0.12, 0] },
    actores: { flaco: { en: 'duo1', mira: 'izq', pose: 'alto', expresion: 'nervioso' }, gordo: { en: 'duo2', mira: 'izq', espaldas: true } } },
  // 2 · P9, P14, P18, P23: a lo ancho del salón, los cuatro en fila
  { cam: { a: FILA, plano: 'conjunto', lado: 0, altura: 1, focal: 22, desplaza: [0, -0.06] },
    actores: { flaco: { en: 'fila1', mira: 'der', pose: 'cruzados' }, gordo: { en: 'fila2', mira: 'der', pose: 'cruzados' }, banquero3: { en: 'fila3', mira: 'izq', pose: 'cruzados' }, banquero4: { en: 'fila4', mira: 'izq', pose: 'cruzados' } } },
  // 3 · P19: de perfil a lo largo de la fila
  { cam: { a: ['fila_perfil1', 'fila_perfil2', 'fila_perfil3', 'fila_perfil4'], plano: 'general', lado: 25, altura: 2, focal: 28, desplaza: [0, -0.1] },
    actores: { banquero4: { en: 'fila_perfil1', mira: 'der', pose: 'senalar' }, banquero3: { en: 'fila_perfil2', mira: 'der', pose: 'senalar' }, gordo: { en: 'fila_perfil3', mira: 'der', pose: 'senalar' }, flaco: { en: 'fila_perfil4', mira: 'izq', pose: 'abajo' } } },
  // 4 · P8: hacia las cajas de seguridad
  { cam: { a: ['cajas_cliente', [4.3, 1.4, 2.6]], plano: 'americano', lado: -35, altura: 3, focal: 32, desplaza: [0, 0.02] },
    actores: { conocido: { en: 'cajas_cliente', mira: 'der', pose: 'sostener', expresion: 'serio' } } },
  // 5 · P12: Cassie recorre las tres ventanillas
  { cam: { a: ['publico2', 'cajero3'], plano: 'conjunto', lado: 0, altura: 2, focal: 26, desplaza: [0, -0.08] },
    actores: { cassie: { en: 'publico2', mira: 'izq', expresion: 'contento' }, gordo: { en: 'cajero', mira: 'der' }, flaco: { en: 'cajero2', mira: 'der' }, banquero3: { en: 'cajero3', mira: 'izq' } } },
  // 6 · P24: americano del flaco con la calculadora
  { muestra: 'calcmenos', cam: { a: ['cliente', 'calc'], plano: 'americano', lado: -5, altura: 3, focal: 35 },
    actores: { flaco: { en: 'cliente', mira: 'der', pose: 'abrir', expresion: 'miedo' }, gordo: { en: 'agente1', mira: 'der', expresion: 'sorpresa' } } },
];

const piezas = [
  ...p.piezas,
  // ---- el retrato de Carnegie ----
  ['bancoc_retrato', { en: marcas.retrato, id: 'retrato' }],
  // ---- calculadoras de atrezo: solo `calc1` está a la vista; el montador muestra la que toque ----
  ['calculadora', { en: marcas.calc, escala: 1.5, texto: '1.000.000', id: 'calc1', color: '#39405a' }],
  ['calculadora', { en: marcas.calc, escala: 1.5, texto: '400.000.000', id: 'calc400', color: '#39405a' }],
  ['calculadora', { en: marcas.calc, escala: 1.5, texto: '-1.000.000', id: 'calcmenos', color: '#7a2030' }],
  // ---- sacos de dinero ----
  ['saco_dinero', { en: [0.2, R, 0.3], alto: 0.42, id: 'saco1' }],
  ['saco_dinero', { en: [-2.1, R, 0.3], alto: 0.42, id: 'saco2', abierto: true }],
  ['saco_dinero', { en: [1.9, 0, 0.35], alto: 0.55, id: 'saco3' }],
  ['fajos', { en: [-0.95, R, 0.25], n: 6, tam: 0.14, semilla: 3 }],
  // ---- cajas de seguridad de la pared derecha (P8) ----
  ['cajas_seguridad', { en: [4.38, 0, 2.6], gira: -90, ancho: 2.8, alto: 2.5, color: '#93a3bd', id: 'cajas' }],
  ['cartel', { tipo: 'pared', texto: 'SAFE DEPOSIT', ancho: 1.7, altoCartel: 0.3, en: [4.36, 2.95, 2.6], gira: -90, fondo: '#1f5a44', colorTexto: '#ffd45a' }],
  ['lampara', { tipo: 'techo', en: [3.3, 4.4, 2.6], alto: 1.3, color: '#2f8a64', fuerza: 1.6, alcance: 5 }],
  ['mesa_simple', { en: [3.55, 0, 1.45], ancho: 0.5, fondo: 0.5, alto: 0.95, color: '#6e3f22' }],
  ['libros', { en: [3.55, 0.95, 1.45], n: 3, semilla: 5 }],
  // ---- la sala del público ----
  ['cartel', { tipo: 'poste', texto: 'NEXT WINDOW', ancho: 0.8, altoCartel: 0.3, alto: 1.35, en: [-3.7, 0, 1.2], fondo: '#2f8a64', colorTexto: '#ffd45a' }],
  ['banco_madera', { en: [-4.05, 0, 3.6], gira: 90, largo: 1.8, color: '#7a4a2a' }],
  ['maceta', { en: [-4.0, 0, 4.9], alto: 1.5, semilla: 7 }],
  ['maceta', { en: [3.95, 0, 5.0], alto: 1.5, semilla: 9 }],
  // ventanales de la pared izquierda (por donde entra el sol del amanecer)
  ['ventana', { en: [-4.525, 1.0, 2.6], gira: 90, ancho: 1.3, alto: 2.2, marco: '#e0a83a', cortinas: '#a52a3c' }],
  ['ventana', { en: [-4.525, 1.0, 5.0], gira: 90, ancho: 1.3, alto: 2.2, marco: '#e0a83a', cortinas: '#a52a3c' }],
];

export default {
  ...p,
  // el salón del público se alarga hacia la cámara (9 m desde la línea de cajas) para poder abrir el plano a lo ancho
  sala: { ...p.sala, fondo: 18, huecos: [{ pared: 'izq', x: 2.6, y: 1.0, ancho: 1.3, alto: 2.2, arco: true }, { pared: 'izq', x: 5.0, y: 1.0, ancho: 1.3, alto: 2.2, arco: true }] },
  marcas,
  piezas,
  // las tres calculadoras empiezan ocultas, en la misma marca `calc`: quien monta el plano enseña la que toque
  // (en alFotograma: piezas.calc1.visible = true)
  montar(plato) {
    plato.piezas.calc1.visible = false;
    plato.piezas.calc400.visible = false;
    plato.piezas.calcmenos.visible = false;
  },
  banco: {
    centro: [0.3, 0, 1.2],
    amplitud: 7,
    figurantes: [[0.6, 0, 0.6], [0, 0, -0.55]],
    camaras: CAMARAS,
    // prueba con el reparto de verdad (planos.md) en las marcas de cada plano
    corto: {
      duracion: CAMARAS.length,
      reparto: REPARTO,
      planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c.cam, empuje: 0 }, desenfoque: 0, actores: c.actores, alFotograma: c.muestra ? (t, { piezas }) => { piezas[c.muestra].visible = true; } : undefined })),
    },
  },
};
