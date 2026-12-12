// despacho — el despacho de Hitler en la Cancillería del Reich (Berlín, Alemania, 1943)
import '../piezas/tanque.js';
import '../piezas/despacho-mapa.js';
import '../piezas/despacho-mesa.js';
import '../piezas/despacho-globo.js';
import '../piezas/despacho-cafetera.js';
import '../piezas/despacho-puntero.js';
import '../piezas/despacho-techo.js';

const MAPA = [0, 2.3, -4.49];          // centro del mapa mural (trasera pegada a la pared del fondo)
const MARCA = [0, 2.3, -4.355];        // las marcas rojas, justo delante del mapa

export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 11, fondo: 9, alto: 4.6,
    pared: { tipo: 'madera', color: '#b0602e' },
    suelo: { tipo: 'baldosa', color: '#efe3c6', color2: '#5a4048', n: 2, metros: 2, junta: '#3a2a2a' },
    techo: '#ecdcb4',
    zocalo: { tipo: 'madera', color: '#5a2a12' }, zocaloAlto: 1.25,
    huecos: [
      { pared: 'fondo', x: -3.9, y: 0.9, ancho: 1.8, alto: 2.8 },
      { pared: 'fondo', x: 3.9, y: 0.9, ancho: 1.8, alto: 2.8 },
      { pared: 'der', x: 0.8, y: 0, ancho: 1.6, alto: 3.1 },
    ],
  },
  fondos: [{ tipo: 'ciudad', distancia: 70, alto: 32, base: -2, luces: true, encendidas: 0.5 }],
  marcas: {
    hitler: [0, 0, -2], mapa_pared: [0, 2.3, -4.5], mesa: [0, 0, -1],
    ayud_izq: [-1.5, 0, 0.5], ayud_der: [1.5, 0, 0.5], cafetera: [-3.2, 0, -3],
    // añadidas: sitios donde actúan en los planos 19 y 23
    ayud_cafe1: [-2.5, 0, -2.3], ayud_cafe2: [-1.7, 0, -1.8], puerta: [4.8, 0, 0.8],
    lampara: [0.95, 0.79, -1.3], frente: [0, 0, 0.6], fila_izq: [-1.5, 0, -0.1], fila_der: [1.6, 0, -0.1], grecia: [0.47, 1.86, -4.3], balcanes: [0.41, 2.17, -4.3],
  },
  piezas: [
    // --- pared del fondo: mapa mural enorme, columnas, ventanas con cortinas rojas ---
    ['despacho_mapa', { en: MAPA, id: 'mapa_europa' }],
    ['despacho_marca', { en: MARCA, forma: 'balcanes', id: 'balcanes_marca' }],
    ['despacho_marca', { en: MARCA, forma: 'grecia', id: 'grecia_marca' }],
    ['columna', { en: [-2.3, 0, -4.15], alto: 4.6, radio: 0.28, color: '#f3ead2' }],
    ['columna', { en: [2.3, 0, -4.15], alto: 4.6, radio: 0.28, color: '#f3ead2' }],
    ['ventana', { en: [-3.9, 0.9, -4.625], ancho: 1.8, alto: 2.8, marco: '#e3b33d' }],
    ['ventana', { en: [3.9, 0.9, -4.625], ancho: 1.8, alto: 2.8, marco: '#e3b33d' }],
    ['cortina', { en: [-3.9, 0, -4.47], ancho: 2.7, alto: 4.1, color: '#c01a2b', abierta: true, id: 'cortina_izq' }],
    ['cortina', { en: [3.9, 0, -4.47], ancho: 2.7, alto: 4.1, color: '#c01a2b', abierta: true, id: 'cortina_der' }],
    // --- puerta doble en la pared derecha ---
    ['puerta_interior', { en: [5.62, 0, 0.8], gira: -90, ancho: 1.6, alto: 3.1, color: '#5a2a12', pomo: '#e3b33d', id: 'puerta' }],
    // --- suelo ---
    ['alfombra', { en: [0, 0, -0.6], ancho: 4.4, largo: 5.4, color: '#b3202c', borde: '#e3b33d', motivo: '#7b1a2c' }],
    // --- la mesa y todo lo que lleva encima ---
    ['despacho_sillon', { en: [0, 0, -3.1], color: '#7b1a2c', id: 'sillon' }],
    ['despacho_mesa', { en: [0, 0, -1], id: 'mesa' }],
    ['lampara', { tipo: 'mesa', en: [0.95, 0.79, -1.3], color: '#1f9a5a', escala: 1.35, luz: true, fuerza: 2.6, alcance: 8, id: 'lampara' }],
    ['telefono', { en: [1.25, 0.79, -0.7], tumbado: true, alto: 0.32, color: '#15161c', id: 'telefono', gira: [0, -25, 0] }],
    ['contrato', { en: [0.25, 0.795, -0.75], tumbado: true, ancho: 0.45, gira: [0, 15, 0], id: 'papeles' }],
    ['libros', { en: [-1.35, 0.79, -1.3], n: 5, semilla: 3 }],
    ['tanque', { en: [-0.95, 0.795, -1.25], escala: 0.12, gira: [0, 20, 0], color: '#7b8a4a', id: 'tanques_maqueta' }],
    ['tanque', { en: [-0.65, 0.795, -0.8], escala: 0.12, gira: [0, -30, 0], color: '#7b8a4a', id: 'tanques_maqueta_b' }],
    ['tanque', { en: [-1.35, 0.795, -0.75], escala: 0.12, gira: [0, 8, 0], color: '#7b8a4a', id: 'tanques_maqueta_c' }],
    ['despacho_puntero', { en: [-0.1, 0.795, -0.5], gira: [0, -12, 0], id: 'puntero' }],
    // --- globo terráqueo y sillones a la derecha ---
    ['despacho_globo', { en: [3.55, 0, -3.3], id: 'globo' }],
    ['sofa', { en: [4.9, 0, -1.7], gira: -90, color: '#1d6fa5', cojines: 3, patas: '#3a1b0b' }],
    ['mesa_simple', { en: [3.85, 0, -1.7], redonda: true, ancho: 0.9, color: '#6b3418', mantel: '#e3b33d' }],
    ['jarron', { en: [3.85, 0.76, -1.7], alto: 0.45, color: '#c01a2b', franja: '#f6c32c' }],
    ['cuadro', { en: [5.47, 2.5, -2.4], gira: -90, ancho: 1.9, alto: 1.3, tipo: 'paisaje', marco: '#e3b33d', semilla: 4 }],
    ['reloj_pared', { en: [5.47, 3.7, 0.3], gira: -90, radio: 0.4, marco: '#e3b33d' }],
    ['maceta', { en: [4.9, 0, -3.9], alto: 1.5, tipo: 'hojas' }],
    // --- rincón de la cafetera y archivo, a la izquierda ---
    ['despacho_cafetera', { en: [-3.2, 0, -3.6], id: 'cafetera' }],
    ['archivador', { en: [-5.15, 0, -3.7], gira: 90, color: '#3f7f9a', id: 'archivador' }],
    ['archivador', { en: [-5.15, 0, -3.2], gira: 90, color: '#3f7f9a' }],
    ['archivador', { en: [-5.15, 0, -2.7], gira: 90, color: '#c8802c' }],
    ['estanteria', { en: [-5.3, 0, -1.1], gira: 90, ancho: 1.5, alto: 3.0, baldas: 5, color: '#6b3418', semilla: 2 }],
    ['estanteria', { en: [-5.3, 0, 0.6], gira: 90, ancho: 1.5, alto: 3.0, baldas: 5, color: '#6b3418', semilla: 7 }],
    ['lampara', { tipo: 'pie', en: [-4.5, 0, 1.8], color: '#e3b33d', luz: true, fuerza: 1.1, alcance: 6, escala: 1.25 }],
    ['planta', { en: [-4.8, 0, -4.1], alto: 1.5, semilla: 3 }],
    // --- techo ---
    ['despacho_techo', { en: [0, 4.6, 0], ancho: 11, fondo: 9 }],
    ['lampara', { tipo: 'techo', en: [0, 4.6, 0.4], alto: 1.2, color: '#e3b33d', luz: true, fuerza: 1.5, alcance: 9, escala: 1.15 }],
    ['lampara', { tipo: 'techo', en: [-3.2, 4.6, 0.2], alto: 1.2, color: '#e3b33d', luz: false, escala: 1.4 }],
    ['lampara', { tipo: 'techo', en: [3.2, 4.6, 0.2], alto: 1.2, color: '#e3b33d', luz: false, escala: 1.4 }],
    // --- primer término ---
    ['silla', { en: [-3.5, 0, 2.0], gira: 35, color: '#5a2a12', cojin: '#c01a2b' }],
    ['silla', { en: [3.1, 0, 2.6], gira: -40, color: '#5a2a12', cojin: '#c01a2b' }],
    ['maceta', { en: [-4.6, 0, 3.5], alto: 1.3, tipo: 'hojas', semilla: 3 }],
    ['papelera', { en: [1.9, 0, -2.4], color: '#8a3b2a' }],
  ],
  banco: {
    centro: [0, 1.4, -2], amplitud: 10,
    figurantes: [[-0.5, 0, -2], [-2.3, 0, -2.4]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 8, focal: 35 },
      { a: 'figurante1', plano: 'primer', lado: -10, altura: 4, focal: 40 },
      { a: 'figurante1', plano: 'medio', lado: -14, focal: 35 },
      { a: [-2.3, 1.0, -2.6], alto: 3.2, lado: 10, focal: 35 },
      { a: [0, 1.0, -1.2], plano: 'conjunto', lado: 0, altura: 3, focal: 30 },
      { pos: [0, 2.0, 4.2], mira: [0, 1.5, -2], focal: 22 },
    ],
  },
};
