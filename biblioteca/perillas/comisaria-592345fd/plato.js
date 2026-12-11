// La puerta de la comisaría (Berlín, 1906), de noche. Se mira desde +Z: la fachada de ladrillo en z = -3, un callejón a la
// izquierda (x de -6,2 a -2,8) por donde se ve pequeño el zapatero, farol sobre el dintel, farolas de gas, cartel SE BUSCA.
import '../piezas/comisaria-fachada.js';
import '../piezas/comisaria-farol.js';
import '../piezas/comisaria-gas.js';
import '../piezas/comisaria-pared.js';
import '../piezas/comisaria-suelo.js';

const POLI = [1.2, 0, -1.4], EXCO = [-1.2, 0, -1.2];

export default {
  luz: { base: 'noche', niebla: { color: '#3a3f96', cerca: 10, lejos: 95 }, grado: { exposicion: 0.92, saturacion: 1.25, contraste: 1.14, vineta: 0.32 } },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#4a4f9a' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, color: '#2a2f78', color2: '#3a2f78', luces: true, encendidas: 0.35, bruma: 0.5, semilla: 3 },
    { tipo: 'ciudad', distancia: 70, alto: 24, base: -1, color: '#323a8c', color2: '#4a3a86', luces: true, encendidas: 0.3, bruma: 0.35, semilla: 8 },
  ],
  marcas: {
    puerta: [0, 0, -3], policia: POLI, excompa: EXCO, callejon: [-4.5, 0, -6], busca: [2.4, 1.6, -2.9],
    centro: [0, 0, -2],
  },
  piezas: [
    // --- la fachada y los edificios que la flanquean ---
    ['comisaria_fachada', { en: [3.1, 0, -3.4], ancho: 11.8, alto: 6.6, grosor: 0.8, puertaX: -3.1, id: 'fachada' }],
    ['comisaria_pared', { en: [-12.2, 0, -3.3], largo: 12, alto: 11, color: '#c08a4a', tuberia: false, luz: '#ffcf80',
      ventanas: [[-4, 1.3, 1.1, 1.5], [0.2, 1.3, 1.1, 1.5], [4, 4.3, 1.1, 1.5], [-4, 4.3, 1.1, 1.5], [0.2, 7.3, 1.1, 1.5], [4, 7.3, 1.1, 1.5]] }],
    ['comisaria_pared', { en: [15.6, 0, -3.3], largo: 12, alto: 10, color: '#a86a80', tuberia: true, luz: '#ffcf80',
      ventanas: [[-3, 1.3, 1.1, 1.5], [1.5, 4.3, 1.1, 1.5], [-3, 4.3, 1.1, 1.5], [4.2, 1.3, 1.1, 1.5], [1.5, 7.3, 1.1, 1.5]] }],
    ['edificio', { en: [-22, 0, -22], ancho: 16, fondo: 10, pisos: 5, color: '#8c92d0', encendidas: 0.4, portal: false, semilla: 2 }],
    ['edificio', { en: [14, 0, -26], ancho: 18, fondo: 10, pisos: 6, color: '#b98a9c', encendidas: 0.4, portal: false, semilla: 6 }],
    // --- el callejón: paredes, ventanas, ropa tendida, farola al fondo ---
    ['comisaria_pared', { en: [-6.5, 0, -8.8], gira: 90, largo: 11.6, alto: 9, color: '#7e3f44', ventanas: [[-2.2, 2.6, 0.9, 1.3], [2.6, 3.6, 0.9, 1.3], [-4.0, 6.2, 0.9, 1.3]], id: 'pared_izq' }],
    ['comisaria_pared', { en: [-2.5, 0, -9.2], gira: -90, largo: 11.2, alto: 8.2, color: '#9a5a3c', ventanas: [[0.8, 3.2, 0.9, 1.3], [-3.2, 3.0, 0.9, 1.3]], id: 'pared_der' }],
    ['comisaria_pared', { en: [-4.5, 0, -14.4], largo: 4.5, alto: 8, color: '#6f4a62', tuberia: false }],
    ['comisaria_gas', { en: [-5.5, 0, -11.5], alto: 3.4, fuerza: 3.2, alcance: 11, id: 'gas_callejon' }],
    ['banderines', { en: [-6.2, 4.8, -8.6], gira: [0, 90, 0], largo: 3.4, n: 7, caida: 0.5 }],
    ['banderines', { en: [-6.2, 5.6, -12.2], gira: [0, 90, 0], largo: 3.4, n: 7, caida: 0.4, colores: ['#e9e2d2', '#c9b46a', '#e9e2d2', '#9a6ad6'] }],
    ['barril', { en: [-3.3, 0, -9.0] }],
    ['barril', { en: [-5.7, 0, -8.0], alto: 0.9 }],
    ['caja', { en: [-3.5, 0, -7.4], tam: [0.8, 0.7, 0.8] }],
    ['caja', { en: [-3.5, 0.7, -7.4], tam: 0.5, gira: 20 }],
    ['contenedor', { en: [-5.7, 0, -10.2], color: '#6a4a8c', gira: 90 }],
    ['comisaria_charco', { en: [-4.4, 0, -4.2], ancho: 2.2, fondo: 1.2 }],
    ['comisaria_charco', { en: [-5.0, 0, -9.5], ancho: 2.0, fondo: 1.4 }],
    // --- la acera de la comisaría ---
    ['camino', { en: [3.1, 0.016, -1.8], gira: 90, largo: 11.8, ancho: 2.4, textura: 'adoquin', color: '#7d7fc0' }],
    ['caja', { en: [3.1, 0, -0.55], tam: [11.8, 0.16, 0.22], color: '#aaa6c8' }],
    ['comisaria_farol', { en: [1.55, 2.3, -2.99], id: 'farol', fuerza: 2.0 }],
    ['comisaria_gas', { en: [-2.2, 0, -0.6], alto: 3.6, id: 'gas1' }],
    ['comisaria_gas', { en: [8.2, 0, -0.75], alto: 3.6, fuerza: 2.2 }],
    ['cartel', { tipo: 'pared', texto: 'SE BUSCA', ancho: 0.78, altoCartel: 1.05, fondo: '#fff4bd', colorTexto: '#9a1212', en: [2.4, 1.6, -2.98], id: 'busca' }],
    ['cartel', { tipo: 'pared', texto: 'AMTLICH', ancho: 0.5, altoCartel: 0.34, fondo: '#d9c9a0', colorTexto: '#2a2a50', en: [2.95, 0.95, -2.98], gira: [0, 0, -4] }],
    ['banco_calle', { en: [3.9, 0, -2.45], largo: 1.8, color: '#b8864f' }],
    ['buzon', { en: [6.2, 0, -2.4], color: '#f2c230', texto: 'POST' }],
    ['valla', { en: [7.4, 0, -0.9], largo: 3, tipo: 'metal', alto: 0.9 }],
    ['barril', { en: [5.4, 0, -2.5], alto: 0.9, color: '#6a4a8c' }],
    ['caja', { en: [-1.9, 0, -2.5], tam: [0.6, 0.5, 0.6], tipo: 'madera' }],
    ['planta', { en: [1.9, 0, -2.45], alto: 0.9, maceta: '#b85a6a', color: '#3f9a6a' }],
    ['planta', { en: [-0.6, 0, -2.4], alto: 0.9, maceta: '#b85a6a', color: '#3f9a6a', semilla: 3 }],
    // --- el empedrado: charcos con reflejo del farol y de la ventana, primer término ---
    ['comisaria_charco', { en: [0.4, 0, -0.2], ancho: 2.2, fondo: 0.9 }],
    ['comisaria_charco', { en: [-2.8, 0, 0.6], ancho: 2.2, fondo: 1.0 }],
    ['comisaria_charco', { en: [3.6, 0, 0.9], ancho: 2.8, fondo: 1.2 }],
    ['comisaria_alcantarilla', { en: [0.2, 0, 0.7] }],
    ['comisaria_papel', { en: [-0.35, 0, 0.25], gira: [0, 30, 0] }],
    ['comisaria_papel', { en: [0.9, 0, 0.05], gira: [0, -20, 0], color: '#d8c890' }],
    ['barril', { en: [-2.3, 0, 0.9], alto: 0.9 }],
    ['caja', { en: [2.7, 0, 0.4], tam: [0.7, 0.6, 0.7], tipo: 'carton' }],
    ['caja', { en: [2.75, 0.6, 0.4], tam: 0.45, tipo: 'madera', gira: 25 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1, -3], amplitud: 9,
    figurantes: [POLI, EXCO],
    camaras: [
      { a: ['figurante1', 'figurante2'], alto: 3.1, apunta: 0.55, lado: 0, focal: 40 },
      { a: [-4.5, 0.9, -6], alto: 6, lado: 12, focal: 35 },
      { a: [1, 2.2, -3], alto: 13, lado: 22, altura: 8, focal: 28 },
    ],
  },
};
