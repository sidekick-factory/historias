// El vestíbulo del mecanismo: mostrador del portero, fila de cinco puertas con placa (la del jefe con SOLO AMIGOS),
// y las dos puertas contiguas VER (cadenas y candado) y ESCRIBIR (de par en par, luz saliendo).
import '../piezas/porteria-puerta.js';
import '../piezas/porteria-mostrador.js';
import '../piezas/porteria-cordon.js';
import '../piezas/porteria-fila.js';
import '../piezas/porteria-charco.js';
import '../piezas/porteria-techo.js';

const ZP = -5;          // cara interior de la pared del fondo
const ZD = ZP + 0.07;   // puertas delante del panel
const fila = [['fotos', 'FOTOS', '#1fb5a8', -1.5], ['chat', 'CHAT', '#c23b9b', -0.2], ['jefe', 'EL JEFE', '#7a4be0', 1.1], ['eventos', 'EVENTOS', '#2fae5a', 2.4], ['notas', 'NOTAS', '#d63a4a', 3.7]];

export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 20, fondo: 10, alto: 4.2,
    pared: '#8d9be6', pared_fondo: '#7f8fe0', suelo: 'marmol', techo: '#3d46b0',
    zocalo: '#2b2f8a', zocaloAlto: 0.9,
  },
  marcas: {
    portero: [-3.4, 0, -3.2],
    khalil_entrada: [0, 0, 2.5],
    khalil_puerta: [1.1, 0, -3.4],
    khalil_mostrador: [-2.8, 0, -1.5],
    ver: [5.4, 0, -4.1],
    escribir: [6.7, 0, -4.1],
    centro: [0, 0, -1],
    porteria_general: [-0.4, 1.5, -3],
  },
  piezas: [
    // --- fondo: frontis, puertas, rótulos
    ['porteria_fila', { en: [1.1, 0, ZP], largo: 6.8, alto: 3.3, id: 'fila_puertas' }],
    ['porteria_fila', { en: [6.2, 0, ZP], largo: 3.4, alto: 3.3, color: '#3b2a86', texto: 'LECTURA Y ESCRITURA' }],
    ...fila.map(([id, texto, color, x]) => ['porteria_puerta', { en: [x, 0, ZD], texto, color, id: 'puerta_' + id }]),
    ['porteria_puerta', { en: [5.4, 0, ZD], texto: 'VER', color: '#4d5f9e', cadenas: true, tamPlaca: [0.6, 0.22], id: 'puerta_ver' }],
    ['porteria_puerta', { en: [6.7, 0, ZD], ancho: 1.3, doble: true, abierta: 82, texto: '', color: '#17b890', luz: '#ffe28a', id: 'puerta_escribir' }],
    ['cartel', { tipo: 'pared', texto: 'SOLO AMIGOS', ancho: 1.7, altoCartel: 0.42, fondo: '#d6203a', colorTexto: '#ffffff', en: [1.1, 2.78, ZD + 0.03], id: 'rotulo_amigos' }],
    ['cartel', { tipo: 'pared', texto: 'VER', ancho: 0.9, altoCartel: 0.36, fondo: '#3a4a9a', colorTexto: '#ffffff', en: [5.4, 2.7, ZD + 0.03], id: 'rotulo_ver' }],
    ['cartel', { tipo: 'pared', texto: 'ESCRIBIR', ancho: 1.3, altoCartel: 0.36, fondo: '#12905e', colorTexto: '#fff6a8', en: [6.7, 2.7, ZD + 0.03], id: 'rotulo_escribir' }],
    ['lampara', { tipo: 'pie', en: [4.65, 0, ZP + 0.4], color: '#4f8dff', luz: false }],
    ['lampara', { tipo: 'pie', en: [7.8, 0, ZP + 0.4], color: '#4f8dff', luz: false }],
    // el cartel de «bienvenida» y el reloj sobre el mostrador
    ['cartel', { tipo: 'pared', texto: 'PRESENTE SU CREDENCIAL', ancho: 2.5, altoCartel: 0.42, fondo: '#1b1f5c', colorTexto: '#f2d64a', en: [-3.4, 2.65, ZP + 0.02], id: 'cartel_credencial' }],
    ['reloj_pared', { en: [-3.4, 3.4, ZP + 0.02], radio: 0.34 }],
    ['camara_seguridad', { en: [-1.5, 3.8, ZP + 0.02] }],
    ['camara_seguridad', { en: [4.4, 3.8, ZP + 0.02] }],
    ['porteria_techo', { en: [0, 4.2, 0], ancho: 20, fondo: 10 }],
    // --- mostrador y portero
    ['porteria_mostrador', { en: [-3.4, 0, -2.5], id: 'mostrador' }],
    ['planta', { en: [-5.4, 0, -4.2], alto: 1.5, semilla: 3, maceta: '#5a3fb0' }],
    ['planta', { en: [-1.8, 0, -4.6], alto: 1.0, semilla: 5, maceta: '#c23b9b' }],
    ['archivador', { en: [-5.1, 0, -4.6], color: '#6fa0e0' }],
    ['papelera', { en: [-1.9, 0, -2.3] }],
    // --- estructura
    ['columna', { en: [-6.6, 0, -4.2], alto: 4.2, radio: 0.34 }],
    ['columna', { en: [-6.6, 0, 0.2], alto: 4.2, radio: 0.34 }],
    ['columna', { en: [8.8, 0, -4.2], alto: 4.2, radio: 0.34 }],
    ['columna', { en: [8.8, 0, 0.2], alto: 4.2, radio: 0.34 }],
    // lámparas azules
    ['lampara', { tipo: 'techo', en: [-3.4, 4.2, -1.8], color: '#3d8bff', colorLuz: '#a8c8ff', fuerza: 1.5, alcance: 9, alto: 1.0 }],
    ['lampara', { tipo: 'techo', en: [3.4, 4.2, -1.5], color: '#3d8bff', colorLuz: '#a8c8ff', fuerza: 1.6, alcance: 9, alto: 1.0 }],
    ['lampara', { tipo: 'techo', en: [8.2, 4.2, -1.8], color: '#3d8bff', colorLuz: '#a8c8ff', fuerza: 1.3, alcance: 9, alto: 1.0 }],
    ['lampara', { tipo: 'techo', en: [1.1, 4.2, 2.6], color: '#3d8bff', luz: false, alto: 1.0 }],
    // --- suelo: alfombra, cola con cordones, charco de luz de ESCRIBIR
    ['alfombra', { en: [0.6, 0.02, -0.4], ancho: 2.2, largo: 7.6, color: '#0f8f95', borde: '#f2d64a', motivo: '#0b6a74' }],
    ['porteria_cordon', { en: [-1.0, 0, 0.8], gira: 90, largo: 3.0 }],
    ['porteria_cordon', { en: [2.2, 0, 0.8], gira: 90, largo: 3.0, cinta: '#4fa0ff' }],
    // --- derecha: espera
    ['banco_madera', { en: [9.0, 0, -2.2], gira: -90, largo: 2.2, color: '#5a3f9a' }],
    ['maceta', { en: [9.3, 0, -3.8], alto: 1.3, tiesto: '#c23b9b' }],
    ['maceta', { en: [3.0, 0, -4.6], alto: 0.9, tiesto: '#5a3fb0', semilla: 4 }],
    ['cuadro', { en: [9.97, 2.0, -1.0], gira: -90, ancho: 1.3, alto: 1.0, tipo: 'abstracto', semilla: 4 }],
    ['cuadro', { en: [9.97, 2.0, -3.4], gira: -90, ancho: 1.0, alto: 1.3, tipo: 'retrato', semilla: 2 }],
    // --- izquierda: sala de espera y servidores
    ['monitor_pared', { en: [-9.97, 1.2, -1.4], gira: 90, pantalla: 'tabla', texto: 'ACCESOS', luz: true, colorLuz: '#8fc2ff', fuerza: 1.2 }],
    ['sofa', { en: [-9.0, 0, -4.0], gira: 90, ancho: 2.2, color: '#c23b9b' }],
    ['mesa_simple', { en: [-8.4, 0, -2.6], redonda: true, ancho: 0.8 }],
    ['jarron', { en: [-8.4, 0.75, -2.6], alto: 0.4 }],
    ['maquina_vending', { en: [-7.6, 0, -4.5], texto: 'SNACKS', color: '#2a8fd6' }],
    ['rack', { en: [-9.4, 0, 0.6], gira: 90 }],
    ['rack', { en: [-9.4, 0, 1.6], gira: 90 }],
    ['planta', { en: [-5.3, 0, 1.0], alto: 1.3, semilla: 8 }],
    // luz que se derrama de ESCRIBIR sobre el suelo
    ['porteria_charco', { en: [6.7, 0.02, ZD + 1.45], ancho: 2.4, fondo: 2.6, opacidad: 0.28 }],
    ['porteria_charco', { en: [6.7, 0.025, ZD + 1.0], ancho: 1.7, fondo: 1.8, opacidad: 0.28 }],
    ['porteria_charco', { en: [6.7, 0.03, ZD + 0.6], ancho: 1.1, fondo: 1.0, opacidad: 0.3 }],
    ['planta', { en: [3.6, 0, 3.2], alto: 1.2, semilla: 9, maceta: '#5a3fb0' }],
  ],
  multitudes: {},
  banco: {
    centro: [1.1, 1.2, -3], amplitud: 14,
    figurantes: [[1.1, 0, -3.4], [-3.4, 0, -3.2]],
    camaras: [
      { pos: [0.8, 2.0, 6.5], mira: [0.3, 1.5, -4], focal: 30 },
      { pos: [-1.6, 1.7, -0.2], mira: [-3.3, 1.6, -3.0], focal: 40 },
      { a: 'fila_puertas', plano: 'conjunto', lado: -10 },
      { a: [6.0, 1.2, -4.6], plano: 'conjunto', lado: 0 },
    ],
  },
};
