// Plató «tribunal»: la sala del tribunal federal de Sioux City (Iowa, EE. UU., 1933). VARIANTE del decorado «juzgado-3dad5839»
// del almacén (juzgado penal de Brooklyn, 1928). La base (platos/base/tribunal.js) NO se toca: solo se giran sus perillas.
import base from './base/tribunal.js';
import { perillas } from '../perillas.js';
import '../piezas/tribunal-sombrero.js';

const d = perillas(base, {
  luz: 'interior_calido',
  sol: { az: 250, el: 34, color: [1.0, 0.88, 0.62], fuerza: 0.95 },
  ambiente: { cielo: [0.42, 0.4, 0.55], suelo: [0.3, 0.2, 0.3] },
  grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.3 },
  carteles: { calendario: '1933', celda: 'CÁRCEL DEL CONDADO' },
  quitar: ['banco_madera@3', 'banco_madera@4', 'lamparaCentro'],
  extras: [
    // «10 AÑOS» sobre el juez, en la pared del fondo, por encima de la franja de subtítulos
    { pieza: 'cartel', en: [-0.8, 3.88, -3.98], id: 'cartel_diez' },
    { pieza: 'lampara', en: [1.2, 4.15, -0.3], id: 'lamparaCentro' },
    { pieza: 'banco_madera', en: [2.7, 0, 3.1], id: 'galeria1' },
    { pieza: 'banco_madera', en: [2.7, 0, 3.9], id: 'galeria2' },
    // pared del público (frente): para que la galería no quede ante un muro liso
    { pieza: 'estanteria', en: [0.5, 0, 3.78], id: 'estanteriaGaleria' },
    { pieza: 'cuadro', en: [2.1, 2.7, 3.97], id: 'cuadroMapa' },
    { pieza: 'cuadro', en: [3.45, 2.65, 3.97], id: 'cuadroRetrato' },
    { pieza: 'reloj_pared', en: [2.8, 3.6, 3.97], id: 'relojGaleria' },
    { pieza: 'maceta', en: [4.05, 0, 3.6], id: 'macetaGaleria' },
    { pieza: 'tribunal_sombrero', en: [-3.0, 0.75, 0.25], id: 'sombrero' },
  ],
});

// los extras de perillas no pasan opciones sueltas: las completo aquí
const ajusta = {
  cartel_diez: { tipo: 'pared', texto: '10 YEARS', ancho: 1.7, altoCartel: 0.6, fondo: '#b3202c', colorTexto: '#fff6dc', borde: '#f1c24a' },
  lamparaCentro: { tipo: 'techo', alto: 0.8, color: '#c98a2a', fuerza: 2.6, alcance: 8 },
  estanteriaGaleria: { gira: 180, ancho: 1.3, alto: 2.4, color: '#5a321f', semilla: 7 },
  cuadroMapa: { gira: 180, tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: '#c9962f', semilla: 2 },
  cuadroRetrato: { gira: 180, tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#c9962f', semilla: 9 },
  relojGaleria: { gira: 180, radio: 0.3, anda: false, hora: 7.1 },
  macetaGaleria: { alto: 1.3, color: '#2f9c4a', semilla: 3 },
  galeria1: { largo: 2.4, color: '#7a4a28' },
  galeria2: { largo: 2.4, color: '#7a4a28' },
};
d.piezas = d.piezas.map((e) => (Array.isArray(e) && e[1] && ajusta[e[1].id] ? [e[0], { ...e[1], ...ajusta[e[1].id] }] : e));

// pared de frente (la base no la trae): cierra el fondo de la galería cuando la cámara mira hacia el público
d.sala = { ...d.sala, frente: true };
d.marcas = { ...d.marcas, galeria: [2.7, 0, 3.5], sombrero: [-3.0, 0.75, 0.25], abogado: [-2.7, 0, -0.7] };
d.banco = {
  ...d.banco,
  corto: undefined,
  centro: [0, 1.5, 0], amplitud: 9,
  figurantes: [[-2.7, 0, -0.7], [2.7, 0, 2.2]],
  camaras: [
    { pos: [1.2, 2.0, 3.6], mira: [-0.3, 1.7, -2.2], focal: 22 },
    { pos: [-0.5, 1.9, 0.6], mira: [-0.8, 1.95, -2.6], focal: 30 },
    { pos: [2.5, 1.7, 0.3], mira: [2.4, 1.0, 3.8], focal: 22 },
    { pos: [0.2, 1.8, 3.6], mira: [0.8, 1.0, -1.5], focal: 15 },
  ],
};
export default d;
