// banco · despacho de un banco de los sesenta (planos 5, 6, 7, 12, 13). Madera y verde, cálido; la ciudad por la ventana.
import '../piezas/banco-recibos.js';
import '../piezas/banco-hojas.js';
import '../piezas/banco-grafica.js';
import '../piezas/banco-mesa.js';
import '../piezas/banco-telefono.js';
import '../piezas/banco-perchero.js';
import '../piezas/banco-vigas.js';
import reparto from '../reparto.js';

const MESA = 0.78;            // alto del tablero de la mesa del jefe
const MONTANA_TECHO = 5.6;    // scale.y de `montana` para llegar al techo (0,5 m → 2,8 m)

const marcas = {
  jefe: [0.7, 0, -2.0],          // tras su mesa, de cara
  prota: [1.7, 0, -0.3],       // delante de la mesa, a la derecha del saco
  empleado: [-2.6, 0, -1.95],    // tras su mesita, a la izquierda
  escalera: [-0.95, 1.3, -0.98], // de pie en el 4.º peldaño de la escalera de mano
  grafica: [1.95, 0, -0.95],     // junto a la pizarra, para señalarla (mira 'der')
  montana_tope: [0.1, 3.55, -1.25], // la cima de la montaña cuando toca el techo (para encuadrar la subida)
};

// encuadres de los planos que usan el plató (los mismos que prueba el banco)
const camaras = [
  // 5 · americano a jefe y prota, el saco entre los dos
  { pos: [1.1, 1.55, 3.2], mira: [1.1, 1.3, -1.2], focal: 35 },
  // 6 · medio al empleado, lado −12
  { a: 'empleado', plano: 'medio', lado: -12, focal: 45 },
  // 7 · primer al jefe (la ventana detrás)
  { a: 'jefe', plano: 'primer', lado: 4, focal: 50 },
  // 12 · la montaña en el techo y el empleado en la escalera (después de la ráfaga hacia arriba)
  { pos: [0.0, 2.2, 2.9], mira: [-0.15, 2.1, -1.2], focal: 28 },
  // 13 · americano a la pizarra con el empleado
  { pos: [1.9, 1.6, 2.6], mira: [2.4, 1.5, -1.2], focal: 30 },
];

export default {
  luz: { base: 'interior_calido', sol: { az: 140, el: 32 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.6,
    pared: '#2e7a57', zocalo: { textura: 'tablones', color: '#9a5a2e' }, zocaloAlto: 1.05,
    suelo: { textura: 'tablones', color: '#b06a35' }, techo: '#f1e3c2',
    huecos: [{ pared: 'fondo', x: 0.7, y: 0.95, ancho: 2.1, alto: 1.7 }],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 26, base: -6, luces: true, encendidas: 0.45, semilla: 4 },
    { tipo: 'ciudad', distancia: 140, alto: 40, base: -6, bruma: 0.5, semilla: 9 },
  ],
  marcas,
  piezas: [
    // --- fondo: ventana a la ciudad, estanterías, retrato, caja fuerte ---
    ['ventana', { en: [0.7, 0.95, -3.625], ancho: 2.1, alto: 1.7, cortinas: '#c2302f', marco: '#f3e6c8' }],
    ['estanteria', { en: [-3.75, 0, -3.32], ancho: 1.1, alto: 2.4, baldas: 5, color: '#8c4a22', semilla: 2 }],
    ['estanteria', { en: [-2.55, 0, -3.32], ancho: 1.1, alto: 2.4, baldas: 5, color: '#8c4a22', semilla: 5 }],
    ['archivador', { en: [-1.5, 0, -3.18], color: '#c9b27a' }],
    ['reloj_pared', { en: [-1.5, 2.45, -3.49], marco: '#7a4a22', hora: 3.4, anda: false }],
    ['cuadro', { en: [2.55, 2.05, -3.49], ancho: 0.9, alto: 1.15, tipo: 'abstracto', semilla: 3 }],
    ['caja_fuerte', { en: [3.65, 0, -2.95], gira: -20, color: '#4a6fa5', abierta: 40, oro: true, id: 'caja' }],
    ['lingotes', { en: [3.1, 0, -2.55], n: 6, tam: 0.3 }],
    ['planta', { en: [1.95, 0, -3.1], alto: 1.4, semilla: 4 }],
    // --- paredes laterales ---
    ['cuadro', { en: [-4.49, 1.95, -0.6], gira: 90, ancho: 1.3, alto: 0.95, tipo: 'mapa', semilla: 2 }],
    ['cuadro', { en: [4.49, 1.95, 0.4], gira: -90, ancho: 1.1, alto: 0.85, tipo: 'paisaje', semilla: 6 }],
    ['estante', { en: [-4.49, 1.55, 1.6], gira: 90, ancho: 1.2, semilla: 3 }],
    ['planta', { en: [4.0, 0, 1.3], alto: 1.2, semilla: 7 }],
    ['lampara', { tipo: 'pie', en: [4.05, 0, -1.6], color: '#e0a92e', fuerza: 1.3, alcance: 5 }],
    // --- la mesa del jefe ---
    ['alfombra', { en: [0.7, 0.012, -0.9], ancho: 3.6, largo: 3.4, color: '#a8323a', borde: '#e3b33d', motivo: '#6e1a2c' }],
    ['silla_oficina', { en: [0.7, 0, -2.55], color: '#8a2c24', base: '#2c2e3a' }],
    ['banco-mesa', { en: [0.7, 0, -1.3], placa: 'MANAGER', id: 'mesa' }],
    ['banco-recibos', { en: [0.1, MESA + 0.004, -1.28], id: 'montana' }],
    ['saco_dinero', { en: [1.17, MESA + 0.004, -1.0], alto: 0.42, id: 'saco' }],
    ['lampara', { tipo: 'mesa', en: [1.55, MESA + 0.004, -1.6], color: '#2f8a52', fuerza: 1.8, alcance: 4.5 }],
    ['banco-telefono', { en: [1.0, MESA + 0.004, -1.6], gira: -15 }],
    ['libros', { en: [0.45, MESA + 0.004, -1.6], n: 3, semilla: 4 }],
    ['fajos', { en: [0.65, MESA + 0.004, -1.0], n: 3, tam: 0.26, semilla: 2 }],
    ['silla', { en: [0.25, 0, -0.35], gira: 160, color: '#8c4a22', cojin: '#2f8a52' }],
    // --- la escalera de mano junto a la montaña ---
    ['escalera_mano', { en: [-0.95, 0.005, -0.75], alto: 3.1, ancho: 0.55, id: 'escalera_mano' }],
    ['caja', { en: [-1.65, 0, -0.55], tipo: 'carton', tam: [0.6, 0.45, 0.45], gira: 12 }],
    ['banco-recibos', { en: [-1.65, 0.455, -0.55], alto: 0.16, ancho: 0.5, fondo: 0.38, capas: 5, semilla: 8 }],
    ['banco-hojas', { en: [-0.9, 0, 0.2], n: 10, ancho: 2.0, fondo: 1.2, semilla: 2 }],
    // --- la mesita del empleado ---
    ['banco-mesa', { en: [-2.6, 0, -1.45], ancho: 1.25, fondo: 0.65, alto: 0.74, color: '#b5713a', cuero: '#6e8f3a', id: 'mesita' }],
    ['silla', { en: [-2.6, 0, -2.35], color: '#b5713a' }],
    ['banco-recibos', { en: [-2.95, 0.744, -1.45], alto: 0.2, ancho: 0.4, fondo: 0.32, capas: 6, semilla: 5 }],
    ['lampara_flexo', { en: [-2.15, 0.744, -1.6], color: '#f2c230', fuerza: 1.2, alcance: 3 }],
    ['libros', { en: [-2.55, 0.744, -1.6], n: 2, semilla: 9 }],
    ['papelera', { en: [-1.85, 0, -1.05], color: '#6b7a3a', papeles: 4 }],
    // --- la pizarra de la gráfica ---
    ['banco-grafica', { en: [3.05, 0, -1.55], gira: -18, id: 'grafica' }],
    // --- primer término ---
    ['banco-perchero', { en: [-3.7, 0, 0.9] }],
    ['planta', { en: [-4.0, 0, 2.6], alto: 1.5, semilla: 2 }],
    ['papelera', { en: [3.3, 0, 0.6], color: '#a8323a', papeles: 2, semilla: 3 }],
    ['banco-hojas', { en: [2.4, 0, 0.6], n: 6, ancho: 1.4, fondo: 1.0, semilla: 5 }],
    // --- techo ---
    ['banco-vigas', { en: [0, 3.6, 0], n: 5, libre: [-1.4] }],
    ['lampara', { tipo: 'techo', en: [-2.6, 3.6, -1.2], alto: 0.75, color: '#2f8a52', fuerza: 1.5, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [2.3, 3.6, 0.2], alto: 0.75, color: '#2f8a52', fuerza: 1.5, alcance: 6 }],
  ],
  banco: {
    centro: [0.3, 0, -1.2], amplitud: 8,
    figurantes: [marcas.jefe, marcas.prota],
    camaras,
    // el banco de pruebas con el reparto real y cada actor en su marca (la montaña, alta en el plano 12)
    corto: {
      reparto,
      planos: [
        { plato: 'banco', de: 0, camara: { ...camaras[0], empuje: 0 }, desenfoque: 0, actores: {
          jefe: { en: 'jefe', pose: 'ofrecer', expresion: 'contento', mira: 'der' },
          prota: { en: 'prota', expresion: 'codicia', mira: 'izq' } } },
        { plato: 'banco', de: 1, camara: { ...camaras[1], empuje: 0 }, actores: {
          empleado: { en: 'empleado', pose: 'alto', expresion: 'nervioso', objeto: 'billete', mira: 'der' },
          jefe: { en: 'jefe', expresion: 'neutro', mira: 'izq' } } },
        { plato: 'banco', de: 2, camara: { ...camaras[2], empuje: 0 }, actores: {
          jefe: { en: 'jefe', pose: 'jarras', expresion: 'risa' } } },
        { plato: 'banco', de: 3, camara: { ...camaras[3], empuje: 0 }, desenfoque: 0,
          alFotograma: (t, { piezas }) => { piezas.montana.scale.y = MONTANA_TECHO; },
          actores: {
            empleado: { en: 'escalera', expresion: 'sorpresa', mira: 'der' },
            jefe: { en: 'jefe', expresion: 'aburrido' } } },
        { plato: 'banco', de: 4, camara: { ...camaras[4], empuje: 0 }, desenfoque: 0, actores: {
          empleado: { en: 'grafica', pose: 'senalar', expresion: 'sorpresa', mira: 'der' },
          jefe: { en: 'jefe', pose: 'encoger', expresion: 'neutro', mira: 'der' } } },
      ],
    },
  },
};
