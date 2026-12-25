// la oficina del banco de los banqueros ricos (Bank of California), San Francisco, EE. UU., 1872 (despacho de madera y verde botella con escritorio de caoba)
// VARIANTE del decorado «junta-d74dd281» del almacén: la base (platos/base/banco.js) NO se toca; aquí solo se giran sus perillas.
import base from './base/banco.js';
import { perillas } from '../perillas.js';
import '../piezas/banco-costal.js';
import '../piezas/banco-telegrama.js';

const d = perillas(base, {
  carteles: { 'cartel@1': 'BANK OF CALIFORNIA' },
  quitar: ['pizarra_sistema', 'periodico', 'facturas', 'sello', 'factura_gigante',
    'mesa_reuniones@1', 'contrato@1', 'libros@1', 'silla@1', 'silla@2', 'cuadro@3', 'balanza@1'],
  extras: [
    // marcas de la base: dinero sobre el escritorio y a sus lados
    { pieza: 'saco_dinero', en: [1.45, 0.75, -1.3], id: 'saco_escritorio' },
    // la mesa de reuniones, delante en el centro, con su escritura
    // el costal de piedras brillantes sobre el escritorio
    { pieza: 'banco_costal', en: 'periodico', mueve: [0.1, 0, 0.05], id: 'costal', gira: [0, -15, 4] },
    // el telegrama (oculto en reposo: el plano 19 lo lleva a la mano del banquero)
    { pieza: 'banco_telegrama', en: 'libro', mueve: [0.4, 0, 0.1], id: 'telegrama' },
  ],
});

// marcas nuevas (la perilla no las añade)
d.marcas = { ...d.marcas, puerta: [-3.4, 0, 1.8], mesa: [0, 0, 0.7], costal: [-0.0, 0.77, -0.95], fila: [0, 0, -0.2],
  fila_izq: [-3, 0, -0.2], fila_der: [3, 0, -0.2], ventana: [-1.5, 0.85, -3.5] };

d.piezas.push(
  ['mesa_reuniones', { id: 'mesa', en: [0, 0, 0.7], largo: 2.8, ancho: 0.8, color: '#8a4a22' }],
  ['contrato', { id: 'escritura', en: [0.3, 0.76, 0.75], tumbado: true, ancho: 0.3, gira: 15 }],
  ['fajos', { id: 'fajos_escritorio', en: [0.75, 0.77, -1.0], n: 8, tam: 0.2, color: '#6dbf6a' }],
  ['fajos', { en: [-0.9, 0.76, 0.6], n: 4, tam: 0.2, color: '#6dbf6a', semilla: 3 }],
  ['maletin', { en: [3.1, 0, 0.8], gira: -40 }],
  ['silla', { en: [-1.85, 0, 0.7], gira: 70, color: '#8a2f2f' }],
  ['silla', { en: [1.85, 0, 0.7], gira: -70, color: '#8a2f2f' }],
  ['planta', { en: [-3.2, 0, 3.1], alto: 1.4, semilla: 5, maceta: '#c96f4a' }],
  ['planta', { en: [3.2, 0, 3.1], alto: 1.2, semilla: 8, maceta: '#b0553a' }],
  ['cuadro', { en: [3.97, 1.9, 1.9], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'mapa', marco: '#d9a62e', semilla: 11 }],
  ['lampara', { en: [3.6, 0, -2.0], tipo: 'pie', color: '#d9a62e', fuerza: 0.8, alcance: 4 }],
  ['cuadro', { en: [-3.97, 2.2, -2.3], gira: 90, ancho: 0.8, alto: 0.6, tipo: 'paisaje', marco: '#d9a62e', semilla: 12 }],
  ['puerta_interior', { id: 'puerta', en: [-3.96, 0, 1.8], gira: 90, ancho: 1.0, color: '#6a3a1c', marco: '#d9a62e' }],
  ['cartel', { en: [-3.2, 1.45, -3.47], tipo: 'pared', texto: 'SAN FRANCISCO', ancho: 1.3, altoCartel: 0.3, fondo: '#7a1f1f', colorTexto: '#f4dc8a' }],
);

// el telegrama está oculto en reposo: el plano 19 lo lleva a la mano del banquero (lleva(piezas.telegrama, anclaDe(...)))
d.montar = (plato) => { const t = plato.piezas && plato.piezas.telegrama; if (t) plato.reposo(t, { visible: false }); };

d.banco = {
  centro: [0, 1.0, -0.4], amplitud: 7,
  figurantes: [[0, 0, -1.6], [-2.2, 0, 0.4], [2.0, 0, 0.4], [-1.2, 0, 1.8], [-0.6, 0, -0.2], [0.6, 0, -0.2]],
  camaras: [
    { pos: [-3.2, 1.5, 3.3], mira: [0.3, 1.1, -0.8], focal: 26 },                    // 3: conjunto desde la puerta
    { pos: [0.2, 1.25, 0.6], mira: [-0.1, 1.0, -0.95], focal: 40 },                  // 4: primer, costal brillando
    { pos: [0.3, 1.3, 2.6], mira: [0.0, 1.2, -0.3], focal: 32 },                     // 7, 8: americano
    { pos: [0.5, 1.5, 5.0], mira: [-0.5, 1.1, 0.0], focal: 24 },                     // 9: conjunto
    { pos: [0.0, 1.9, 5.9], mira: [0.0, 1.2, -0.4], focal: 24 },                     // 12, 20: general
    { pos: [0.0, 1.3, 2.6], mira: [0.0, 1.2, 0.4], focal: 35 },                      // 13: medio
    { pos: [0.8, 1.4, 0.8], mira: [0.0, 1.35, -1.6], focal: 35 },                    // 19: medio del banquero
    { pos: [0.0, 1.9, 4.5], mira: [0.0, 1.0, 0.0], focal: 28 },                      // 22: conjunto en círculo
  ],
};
export default d;
