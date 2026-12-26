// Plató «mente»: el vacío azul de la cabeza del millonario (explicación, sin lugar ni época). VARIANTE del decorado «mente-2340f38c» del almacén.
// La base (platos/base/mente.js) NO se toca: solo se giran sus perillas y se añaden las marcas y piezas de esta historia.
import base from './base/mente.js';
import { perillas } from '../perillas.js';

const d = perillas(base, {
  luz: 'noche',
  // todo lo de la otra historia (balanza, torre, carteles, calculadoras, dinero, símbolos $ y %) fuera
  quitar: ['balanza', 'c19', 'pila19', 'c1', 'pila1', 'fajos@1', 'monedas@1', 'monedas@2', 'saco_dinero@1',
    'calculadora@1', 'calculadora@2', 'mente_charco@1', 'mente_charco@2', 'mente_charco@3', 'mente_flota@1',
    'mente_flota@3', 'mente_flota@4', 'mente_flota@6'],
});

d.marcas = {
  centro: [0, 0, 0],            // el millonario (planos 16 y 18)
  fila1: [-2.3, 0, 0.2],        // imitadores en arco alrededor del centro (plano 18)
  fila2: [-1.25, 0, -1.2],
  fila3: [1.25, 0, -1.2],
  fila4: [2.3, 0, 0.2],
  banquito: [-3.2, 0, -4.4],    // el banco de juguete al fondo (plano 16)
};

d.piezas.push(
  // charco cálido bajo el millonario; charcos fríos bajo los cuatro imitadores
  ['mente_charco', { en: [0, 0, 0], radio: 1.2, nivel: 0, color: '#ffa63a', luz: '#ffc27a', fuerza: 2.8, alto: 3.0, alcance: 6 }],
  ['mente_charco', { en: [-2.3, 0, 0.2], radio: 0.85, nivel: 0.004, color: '#4aa8ff', luz: '#7cc4ff', fuerza: 1.5, alto: 3.0, alcance: 5 }],
  ['mente_charco', { en: [2.3, 0, 0.2], radio: 0.85, nivel: 0.004, color: '#4aa8ff', luz: '#7cc4ff', fuerza: 1.5, alto: 3.0, alcance: 5 }],
  ['mente_charco', { en: [-1.25, 0, -1.2], radio: 0.85, nivel: 0.006, color: '#35d6ff', luz: '#6fe0ff', fuerza: 1.4, alto: 3.0, alcance: 5 }],
  ['mente_charco', { en: [1.25, 0, -1.2], radio: 0.85, nivel: 0.006, color: '#35d6ff', luz: '#6fe0ff', fuerza: 1.4, alto: 3.0, alcance: 5 }],
  // el banquito: un banco de juguete, diminuto y vacío, con su propio charco de luz suave
  ['mente_charco', { en: [-3.2, 0, -4.4], radio: 1.0, nivel: 0.008, color: '#ffd23f', luz: '#ffe9a0', fuerza: 1.2, alto: 3.0, alcance: 5 }],
  ['banco', { en: 'banquito', escala: 0.12, id: 'banquito', texto: 'BANCO' }],
  // más pensamientos: duda y alerta, en lo alto
  ['mente_flota', { en: [-3.4, 0, -5.5], y: 4.6, simbolo: '?', color: '#ff6fb5', fondo: '#c93a86', fase: 0.9, radio: 0.45 }],
  ['mente_flota', { en: [3.6, 0, -2.5], y: 3.6, simbolo: '!', color: '#ffd23f', fondo: '#d98f10', fase: 2.8, radio: 0.4 }],
  ['mente_neurona', { en: [1.8, 0, -8], y: 8.2, color: '#ff6fd8' }],
);

d.banco = {
  centro: [0, 1.0, -0.5],
  amplitud: 9,
  figurantes: [[0, 0, 0], [-2.3, 0, 0.2], [-1.25, 0, -1.2], [1.25, 0, -1.2], [2.3, 0, 0.2]],
  camaras: [
    { pos: [1.4, 2.8, 4.6], mira: [-0.6, 0.7, -1.4], focal: 30 },   // plano 16: medio al millonario, picado, banquito al fondo
    { pos: [0, 2.0, 7.4], mira: [0, 0.75, -0.4], focal: 22 },        // plano 18: conjunto de los cinco (empuje lento)
  ],
};

export default d;
