// Una tienda de bebidas de un pueblo de Massachusetts (Sunderland, EE. UU., 2005): pared azul oscura con zócalo rojo, suelo de tablones, estantes de botellas de colores, mostrador con caja y terminal de lotería con su tira, reloj de pared y una ventana al fondo por donde se ve el día y la noche.
// Marcas (x, y, z): dueno [0,0,-0.7] (detrás del mostrador) · tendero_mostrador [-0.9,0,0.6] (delante) · tendero_terminal [2.65,0,0.15] (junto a la terminal, de pie)
//   · terminal [1.9,1.07,-0.13] (la boca de la máquina, donde nace la tira) · puerta [-3.4,0,1.8] (dentro, junto a la puerta de la izquierda; la hoja está en x = -4)
//   · caja [0.9,1.05,-0.2] (sobre el mostrador) · cartel_loteria [0,2.55,-2.9] · reloj [2.9,2.62,-2.95] · ventana [2.9,1.5,-3] · suelo_tira [1.9,0.02,-0.13] · centro [0,0,0].
// ids: caja (caja registradora) · terminal (partes.piloto) · tira (partes.tira = pivote en la boca, scale.y la acorta/alarga; partes.b1..b10 los boletos; partes.rizo el rizo del suelo)
//   · reloj (partes.horaria, partes.minutero; anda a velocidad 900) · mostrador · cartel_loteria · campanilla (partes.campana) · puerta (partes.hoja) · ventana · nevera_a · nevera_b · estante_fondo.
import '../piezas/licoreria-botellas.js';
import '../piezas/licoreria-nevera.js';
import '../piezas/licoreria-mostrador.js';
import '../piezas/licoreria-terminal.js';
import '../piezas/licoreria-tira.js';
import '../piezas/licoreria-cartel.js';
import '../piezas/licoreria-campanilla.js';
import '../piezas/licoreria-vigas.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hormigon', color: '#9a96ad' }, y: -0.05 },
  sala: {
    ancho: 8, fondo: 6, alto: 3,
    pared: '#22409a', pared_der: '#1d3688',
    suelo: { tipo: 'tablones', color: '#c68a4e' },
    techo: '#ecdcb6',
    zocalo: '#c8322d', zocaloAlto: 0.55,
    huecos: [
      { pared: 'fondo', x: 2.9, y: 0.8, ancho: 1.5, alto: 1.4 },
      { pared: 'izq', x: 1.8, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 220, alto: 60, base: -4, color: '#5a8f4a', color2: '#7fb35c', bruma: 0.3 },
    { tipo: 'pueblo', distancia: 70, alto: 9, base: -1, luces: true, encendidas: 0.5, bruma: 0.2 },
  ],
  marcas: {
    dueno: [0, 0, -0.7],
    tendero_mostrador: [-0.9, 0, 0.6],
    tendero_terminal: [2.65, 0, 0.15],
    terminal: [1.9, 1.07, -0.13],
    puerta: [-3.4, 0, 1.8],
    caja: [0.9, 1.05, -0.2],
    cartel_loteria: [0, 2.55, -2.9],
    reloj: [2.9, 2.62, -2.95],
    ventana: [2.9, 1.5, -3],
    suelo_tira: [1.9, 0.02, -0.13],
    centro: [0, 0, 0],
  },
  piezas: [
    ['licoreria_vigas', { en: [0, 0, 0], alto: 3, zs: [-1.4, 1.2] }],
    // --- pared del fondo ---
    ['licoreria_nevera', { en: [-3.05, 0, -2.99], ancho: 1.2, texto: 'FRÍO', semilla: 3, luz: true, id: 'nevera_a' }],
    ['licoreria_nevera', { en: [-1.85, 0, -2.99], ancho: 1.2, acento: '#2a5fd0', texto: 'CERVEZA', semilla: 8, id: 'nevera_b' }],
    ['licoreria_botellas', { en: [0, 0, -2.99], ancho: 2.4, alto: 2.1, semilla: 2, id: 'estante_fondo' }],
    ['licoreria_cartel', { en: [0, 2.55, -2.94], id: 'cartel_loteria' }],
    ['cartel', { tipo: 'pared', texto: 'BEBIDAS', ancho: 2.5, altoCartel: 0.6, fondo: '#d62f2f', colorTexto: '#fff6dc', en: [-2.45, 2.62, -2.97], id: 'rotulo' }],
    ['cartel', { tipo: 'pared', texto: 'RASCA\nY GANA', ancho: 0.95, altoCartel: 0.62, fondo: '#f2c230', colorTexto: '#7a1a1a', en: [1.55, 1.75, -2.97] }],
    ['cuadro', { en: [1.55, 1.05, -2.97], ancho: 0.8, alto: 0.6, tipo: 'abstracto', marco: '#f2c230', semilla: 5 }],
    ['ventana', { en: [2.9, 0.8, -3], ancho: 1.5, alto: 1.4, marco: '#f6efe0', id: 'ventana' }],
    ['cartel', { tipo: 'pared', texto: 'ABIERTO', ancho: 0.55, altoCartel: 0.15, fondo: '#ff4a3c', colorTexto: '#fff6dc', en: [3.3, 2.05, -2.96] }],
    ['reloj_pared', { en: [2.9, 2.62, -2.97], radio: 0.3, hora: 10.2, anda: true, velocidad: 900, marco: '#d62f2f', id: 'reloj' }],

    // --- pared izquierda: puerta con campanilla, estante de vinos, carteles ---
    ['puerta_oficina', { en: [-3.99, 0, 1.8], gira: 90, color: '#c9873f', marco: '#f6efe0', cristal: true, id: 'puerta' }],
    ['licoreria_campanilla', { en: [-3.97, 2.3, 1.8], id: 'campanilla' }],
    ['licoreria_botellas', { en: [-3.82, 0, -0.55], gira: 90, ancho: 2.2, alto: 1.9, semilla: 6 }],
    ['cartel', { tipo: 'pared', texto: 'VINOS', ancho: 1.3, altoCartel: 0.4, fondo: '#7b1a2c', colorTexto: '#f2c230', en: [-3.97, 2.45, -0.55], gira: 90 }],
    ['cuadro', { en: [-3.97, 2.0, 2.95], gira: 90, ancho: 0.7, alto: 0.9, tipo: 'retrato', marco: '#f2c230', semilla: 3 }],

    // --- pared derecha ---
    ['licoreria_botellas', { en: [3.82, 0, -0.9], gira: -90, ancho: 2.2, alto: 1.9, semilla: 9 }],
    ['cartel', { tipo: 'pared', texto: 'LICORES', ancho: 1.4, altoCartel: 0.4, fondo: '#f2c230', colorTexto: '#1d2c6e', en: [3.97, 2.45, -0.9], gira: -90 }],
    ['cartel', { tipo: 'pared', texto: 'CERVEZA\nFRÍA', ancho: 0.9, altoCartel: 0.6, fondo: '#2a5fd0', colorTexto: '#fff6dc', en: [3.97, 1.7, 1.4], gira: -90 }],

    // --- el mostrador y lo que hay encima ---
    ['licoreria_mostrador', { en: [-0.45, 0, -0.1], id: 'mostrador' }],
    ['caja_registradora', { en: [0.9, 1.1, -0.2], color: '#c8402f', texto: '$100.00', id: 'caja' }],
    ['jarron', { en: [-1.95, 1.1, -0.25], alto: 0.32, color: '#d62f2f', franja: '#fff6dc', flores: false }],
    ['lampara', { tipo: 'techo', en: [-1.6, 3, -0.2], alto: 0.85, color: '#d62f2f', luz: true, fuerza: 1.4, alcance: 5.5 }],
    ['lampara', { tipo: 'techo', en: [0.4, 3, -0.2], alto: 0.85, color: '#f2c230', luz: true, fuerza: 1.4, alcance: 5.5 }],
    ['lampara', { tipo: 'techo', en: [-2.9, 3, -1.6], alto: 0.9, color: '#f2c230', luz: false }],
    ['banderines', { en: [-3.1, 2.85, 1.4], largo: 6.2, n: 13, caida: 0.35, colores: ['#e23b3b', '#f6c32c', '#3d7fd9', '#ffffff', '#e8731c'] }],

    // --- la terminal de lotería y su tira ---
    ['licoreria_terminal', { en: [1.9, 0, -0.45], id: 'terminal' }],
    ['licoreria_tira', { en: [1.9, 1.07, -0.13], alto: 1.05, id: 'tira' }],

    // --- el suelo: mercancía y cosas que rompen las líneas ---
    ['alfombra', { en: [-2.4, 0.02, 1.6], ancho: 1.6, largo: 2.0, gira: 90, color: '#c8322d', borde: '#f2c230', motivo: '#8f1f2a' }],
    ['alfombra', { en: [0.7, 0.02, 1.6], ancho: 1.2, largo: 2.2, gira: 90, color: '#f2c230', borde: '#c8322d', motivo: '#e8731c' }],
    ['caja', { en: [-3.25, 0, 0.55], tam: [0.6, 0.5, 0.5], tipo: 'carton', color: '#c9a56e' }],
    ['caja', { en: [-3.25, 0.5, 0.55], tam: [0.55, 0.45, 0.48], tipo: 'carton', color: '#d6b37c', gira: 8 }],
    ['caja', { en: [-3.2, 0, 1.1], tam: [0.5, 0.45, 0.5], tipo: 'madera', color: '#9a6535' }],
    ['barril', { en: [3.35, 0, 1.55], alto: 0.95, radio: 0.4, color: '#8a5a33' }],
    ['barril', { en: [3.4, 0, 0.55], alto: 0.8, radio: 0.34, color: '#a9703c' }],
    ['caja', { en: [3.1, 0, -1.9], tam: [0.7, 0.55, 0.55], tipo: 'madera', color: '#b8854f' }],
    ['caja', { en: [3.15, 0.55, -1.9], tam: [0.6, 0.45, 0.5], tipo: 'carton', color: '#d6b37c', gira: -10 }],
    ['planta', { en: [-0.5, 0, -2.6], alto: 1.0, maceta: '#c8322d', semilla: 4 }],

    // --- fuera, por la ventana ---
    ['carretera', { en: [0, -0.04, -9.2], largo: 40, ancho: 7, aceras: true }],
    ['coche', { en: [-3.4, -0.04, -9.3], color: '#e23b3b', faros: false }],
    ['coche', { en: [-9, -0.04, -10.6], color: '#2a5fd0', faros: false }],
    ['farola', { en: [4.4, -0.05, -5.8], alto: 4.5 }],
    ['arbol', { en: [7.5, -0.05, -6.6], alto: 5, color: '#4faa3c', semilla: 3 }],
    ['arbol', { en: [-2.6, -0.05, -7.2], alto: 4.4, tipo: 'pino', semilla: 5 }],
    ['edificio', { en: [10, -0.05, -15], ancho: 12, fondo: 8, pisos: 2, color: '#e8c28f', encendidas: 0.5, semilla: 4 }],
    ['edificio', { en: [-9, -0.05, -16], ancho: 11, fondo: 8, pisos: 4, color: '#c9795a', encendidas: 0.6, semilla: 7 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.0, 0],
    amplitud: 6,
    figurantes: [[-0.9, 0, 0.6], [0, 0, -0.7]], // para el plano 9 véase la cámara 6: un figurante en tendero_terminal (probado aparte)
    camaras: [
      // plano 5: entrada por la puerta de la izquierda y mostrador
      { pos: [1.4, 1.25, 3.6], mira: [-3.2, 1.15, 1.2], focal: 28 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 8, altura: 2, focal: 35 },
      // plano 6: primer plano del dueño
      { a: 'figurante2', plano: 'primer', apunta: 0.88, lado: 0, focal: 50 },
      // plano 7: medio del dueño, con el cartel de la lotería detrás
      { a: 'figurante2', plano: 'medio', apunta: 0.8, lado: -12, altura: 2, focal: 40, desplaza: [0.1, 0] },
      // plano 8: detalle de la terminal
      { a: [1.9, 0.4, -0.2], alto: 1.8, apunta: 0.5, lado: -18, altura: 0, focal: 50 },
      // plano 9: americano del tendero junto a la terminal, con reloj y ventana
      { a: [2.4, 0.05, 0.1], alto: 3.0, apunta: 0.5, lado: -5, altura: 0, focal: 35 },
      // plano 22: medio de los dos sobre el mostrador
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: -6, altura: 2, focal: 40 },
    ],
  },
};
