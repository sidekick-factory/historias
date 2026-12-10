// Plató «calle»: la avenida señorial de París (1890) que acaba en la mansión de Ella. Planos 10, 11 y 13 (planos.md).
// Piezas propias: calle-mansion (id mansion) y calle-inmueble (las dejó el primer constructor; este fichero, el director).
import '../piezas/calle-mansion.js';
import '../piezas/calle-inmueble.js';

const BANQUERO = { cuerpo: 'tubo', ropa: { color: '#5d6b80', patron: 'traje', corbata: '#2b3558' }, sombrero: 'chistera',
  variantes: { sombreros: ['chistera', 'boina', 'chistera', 'sombrero'], colores: ['#5d6b80', '#7a5236', '#2f3f66', '#8f9aa8', '#4a4f5c'] } };

export default {
  luz: 'dia',
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'adoquin', color: '#b9aebd' } },
  fondos: [{ tipo: 'ciudad', distancia: 260, alto: 50, base: -2, color: '#9fb3d9' }],
  marcas: { puerta: [0, 0, -4.0], ella: [0, 0, -3.9], primero: [1.1, 0, -3.5], segundo: [2.0, 0, -3.0] },
  piezas: [
    ['calle-mansion', { en: [0, 0, -10], id: 'mansion' }],
    ['carretera', { en: [0, 0.01, 18], gira: 90, largo: 44, ancho: 9, aceras: false, color: '#7b7480', raya: '#ece6d6' }],
    ['calle-inmueble', { en: [-15, 0, -2], gira: 90, ancho: 15, semilla: 2, tiendas: ['CAFÉ'], toldos: ['#d23b3b'] }],
    ['calle-inmueble', { en: [-15, 0, 14], gira: 90, ancho: 15, semilla: 4, tiendas: ['MODES'], toldos: ['#2a8f6f'] }],
    ['calle-inmueble', { en: [15, 0, -2], gira: -90, ancho: 15, semilla: 3, tiendas: ['BANQUE'], toldos: ['#2456c8'] }],
    ['calle-inmueble', { en: [15, 0, 14], gira: -90, ancho: 15, semilla: 5, tiendas: ['PÂTISSERIE'], toldos: ['#e0a020'] }],
    ['calle-inmueble', { en: [-17, 0, -16], ancho: 15, semilla: 6 }],
    ['calle-inmueble', { en: [17, 0, -16], ancho: 15, semilla: 7 }],
    ['arbol', { fila: { desde: [-7.2, 0, -2], hasta: [-7.2, 0, 26], n: 6 }, alto: 6.5, semilla: 3 }],
    ['arbol', { fila: { desde: [7.2, 0, -2], hasta: [7.2, 0, 26], n: 6 }, alto: 6.5, semilla: 8 }],
    ['farola', { fila: { desde: [-5.8, 0, 1], hasta: [-5.8, 0, 23], n: 4 }, luz: false }],
    ['farola', { fila: { desde: [5.8, 0, 1], hasta: [5.8, 0, 23], n: 4 }, gira: 180, luz: false }],
    ['banco_calle', { en: [-6.2, 0, 7], gira: 90 }],
    ['kiosco', { en: [-8.5, 0, 18], gira: 90, texto: 'JOURNAUX' }],
  ],
  multitudes: {
    fila: { tipo: 'fila', en: [2.8, 0, -2.6], hasta: [3.6, 0, 16], n: 16, mira: 'izq', semilla: 4, variantes: 8,
            base: BANQUERO, estado: { objeto: 'maletin', expresion: 'serio' } },
  },
  banco: { centro: [0, 1, -4], amplitud: 18, figurantes: [[0, 0, -3.9], [1.1, 0, -3.5]] },
};
