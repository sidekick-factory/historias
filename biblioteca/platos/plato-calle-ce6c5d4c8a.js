// calle — la calle frente a la mansión de Carnegie (Nueva York, EE. UU., 1900): palacete de caliza con pórtico y verja, casas de
// piedra rojiza a los lados, farolas de gas, coche de caballos. Variante del decorado «calle_base-0c98ea99» (EE. UU. 1920).
// La base (platos/base/calle.js) NO se toca: se giran sus perillas y se añaden las piezas de 1900 (calle_*) y las marcas nuevas.
import base from './base/calle.js';
import { perillas } from '../perillas.js';
import '../piezas/calle-mansion.js';
import '../piezas/calle-pagare.js';
import '../piezas/calle-carruaje.js';

const FACHADA = -4.2;

const d = perillas(base, {
  luz: 'dia',
  quitar: [
    'hotel',                                        // el hotel de Boston: lo sustituye la mansión
    'chicago_fachada@1', 'chicago_fachada@2', 'chicago_fachada@3', 'chicago_fachada@4',   // tiendas de 1920 (LUNCH, LOANS, BARBER, TAVERN)
    'kiosco@1', 'cartel@1', 'cartel@2',             // NEWS, LAW OFFICE, ROOMS
    'caja@1', 'saco@1', 'banco_calle@1', 'alfombra@1',
    'tranvia',                                      // lleva «BOSTON» pintado
    'coche', 'chicago_coche@1', 'chicago_coche@2',  // coches de 1920
  ],
});

d.marcas = {
  ...d.marcas,
  cassie: [-0.8, 0, -1.2],          // al pie de los escalones, a la puerta de la verja
  conocido: [1.6, 0, -0.9],
  papel: [0.2, 0, -0.2],            // donde cae el pagaré (el objeto `pagare` está en [0.2, 0.02, -0.2])
  puerta_mansion: [0, 0.16, -3.6],  // sobre el rellano, bajo el pórtico (el rellano está a 16 cm)
  verja: [0, 0, -1.85],
  farola: [3.8, 0, 0.35],           // la farola se corrió a la derecha para no tapar a los actores
};
// la farola de gas (id `farola`) y el buzón se apartan del centro: los planos 4, 6 y 7 miran a cassie y al conocido
for (const e of d.piezas) {
  if (e[1] && e[1].id === 'farola') e[1] = { ...e[1], en: [5.2, 0, 0.35] };
  if (e[0] === 'chicago_hidrante') e[1] = { ...e[1], en: [-5.0, 0, 0.55] };
  if (e[0] === 'buzon') e[1] = { ...e[1], en: [7.8, 0, -0.2] };
}

d.piezas.push(
  // la mansión y las casas de piedra rojiza de la manzana
  ['calle_mansion', { id: 'hotel', en: [0, 0, FACHADA], tipo: 'mansion', ancho: 11, pisos: 3, nombre: 'CARNEGIE', semilla: 4 }],
  ['calle_mansion', { en: [-10.3, 0, FACHADA], tipo: 'casa', ancho: 9.6, pisos: 4, color: '#8a4a38', color2: '#6e3d30', semilla: 7 }],
  ['calle_mansion', { en: [10.0, 0, FACHADA], tipo: 'casa', ancho: 9, pisos: 3, color: '#935a3c', color2: '#7a4a32', semilla: 11 }],
  ['calle_mansion', { en: [-20.4, 0, FACHADA], tipo: 'casa', ancho: 10.6, pisos: 4, color: '#7a4a40', color2: '#5e3a33', semilla: 13 }],
  ['calle_mansion', { en: [19.8, 0, FACHADA], tipo: 'casa', ancho: 10.6, pisos: 3, color: '#8a5a3a', color2: '#6e4a30', semilla: 17 }],

  // la verja de hierro, con hueco para la entrada (pilares en x = ±1,35)
  ['valla', { en: [-3.65, 0, -1.85], largo: 4.6, alto: 1.35, tipo: 'metal', color: '#1b1d28' }],
  ['valla', { en: [3.65, 0, -1.85], largo: 4.6, alto: 1.35, tipo: 'metal', color: '#1b1d28' }],
  ['cartel', { en: [-3.2, 0.8, -1.8], tipo: 'pared', texto: 'CARNEGIE', ancho: 1.5, altoCartel: 0.4, fondo: '#2a1f18', colorTexto: '#f4c34a' }],
  ['arbusto', { en: [-4.9, 0, -3.3], alto: 1.2, color: '#3f8f3a', flores: '#e86a8a', semilla: 2 }],
  ['arbusto', { en: [4.9, 0, -3.3], alto: 1.2, color: '#3f8f3a', flores: '#f2c230', semilla: 3 }],
  ['arbusto', { en: [-3.0, 0, -3.3], alto: 1.0, color: '#4aa046', semilla: 4 }],
  ['arbusto', { en: [3.0, 0, -3.3], alto: 1.0, color: '#4aa046', semilla: 5 }],

  // árboles de la acera y el coche de caballos junto al bordillo
  ['arbol', { en: [-6.5, 0, 0.6], alto: 5.2, color: '#4faa3c', semilla: 2 }],
  ['arbol', { en: [7.2, 0, 0.6], alto: 5.6, color: '#5db84a', semilla: 5 }],
  ['arbol', { en: [-15.5, 0, 0.6], alto: 5.0, color: '#4faa3c', semilla: 3 }],
  ['arbol', { en: [16.5, 0, 0.6], alto: 5.4, color: '#4a9f3c', semilla: 6 }],
  ['calle_carruaje', { id: 'carruaje', en: [-7.8, 0, 2.6], color: '#1f2a44' }],
  ['calle_carruaje', { en: [12.5, 0, 3.0], gira: 180, color: '#5a2a2a', caballo: '#2a1a14' }],

  // el pagaré, en el suelo (el montador lo hace caer con alFotograma)
  ['calle_pagare', { id: 'pagare', en: [0.2, 0.02, -0.2], gira: 12, tumbado: true }],
);

d.banco = {
  centro: [0, 0, -0.5],
  amplitud: 16,
  figurantes: [[-0.8, 0, -1.2], [1.6, 0, -0.9]],
  camaras: [
    { a: 'figurante1', plano: 'medio', altura: -8, lado: 10, focal: 45 },                       // P1
    { a: 'hotel', alto: 24, apunta: 0.4, focal: 28 },                                          // P3 (general sobre la mansión)
    { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 20, focal: 40 },               // P4
    { a: 'pagare', plano: 'detalle', altura: 70, lado: 12, focal: 50 },                                   // P5
    { a: 'figurante1', plano: 'primer', lado: -15, focal: 50 },                                 // P6
    { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 25, focal: 40 },               // P7
    { a: 'figurante1', plano: 'americano', altura: -4, focal: 32 },                             // P3 final (barrido a Cassie)
  ],
};

export default d;
