// avenida del banco, Nueva York, EE. UU., 1849
// Avenida ancha de adoquín al atardecer con un banco clásico («BANK») al fondo, carruajes aparcados, farolas de gas y
// fachadas de ladrillo. Zona despejada a lo ancho en z≈1 (x de −4 a 12) para la fila de señores y el timador.
export default {
  luz: { base: 'atardecer', sol: { az: 262, el: 11 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#9a8aa8' } },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, luces: true, encendidas: 0.3, bruma: 0.35, semilla: 4 },
    { tipo: 'ciudad', distancia: 95, alto: 24, base: -1, luces: true, encendidas: 0.25, bruma: 0.2, semilla: 9, color: '#9c6a62' },
  ],
  marcas: {
    timador: [-3, 0, 1], fila_ini: [0, 0, 1], fila_fin: [9, 0, 1], saco: [-2.4, 0, 1.4], rico2: [4, 0, 1],
    banco: [4.5, 0, -11], escalinata: [4.5, 0, -5.5],
  },
  piezas: [
    // --- suelo: aceras y bordillo ---
    ['camino', { en: [4.5, 0.02, -4.1], gira: 90, largo: 90, ancho: 3.4, textura: 'sillares', color: '#cbb8b8' }],
    ['camino', { en: [4.5, 0.02, 9.2], gira: 90, largo: 90, ancho: 3.4, textura: 'sillares', color: '#cbb8b8' }],
    ['banderines', { en: [-6, 4.3, -2.6], largo: 7.8, caida: 0.5, colores: ['#c0392b','#f6c32c','#2456c8','#f6eedb'] }],
    ['banderines', { en: [8.2, 4.3, -2.6], largo: 7.3, caida: 0.5, colores: ['#f6eedb','#2456c8','#f6c32c','#c0392b'] }],

    // --- el banco y su plaza ---
    ['banco', { en: [4.5, 0, -11], ancho: 14, alto: 7, fondo: 8, columnas: 6, texto: 'BANCO', color: '#f0e3c4', tejado: '#5e7fb0', id: 'banco' }],
    ['estandarte', { en: [-3.9, 0, -5.2], mastil: true, color: '#b3202c', color2: '#f2c230', emblema: 'moneda' }],
    ['estandarte', { en: [12.9, 0, -5.2], mastil: true, color: '#2456c8', color2: '#f2c230', emblema: 'moneda' }],
    ['arbusto', { en: [-2.9, 0, -6.4], alto: 1.1, color: '#5f8f3a' }],
    ['arbusto', { en: [11.9, 0, -6.4], alto: 1.1, color: '#5f8f3a' }],
    ['banco_calle', { en: [-0.6, 0, -3.3], largo: 1.8 }],
    ['banco_calle', { en: [9.6, 0, -3.3], largo: 1.8 }],

    // --- fachadas laterales de ladrillo ---
    ['edificio', { en: [-9.5, 0, -10.5], ancho: 10, fondo: 9, pisos: 4, altoPiso: 3, color: '#c4573d', ventana: '#f1c36a', encendidas: 0.4, semilla: 3, id: 'casa_izq' }],
    ['edificio', { en: [20.5, 0, -10.5], ancho: 10, fondo: 9, pisos: 5, altoPiso: 3, color: '#d79a45', ventana: '#f1c36a', encendidas: 0.4, semilla: 7 }],
    ['edificio', { en: [-20, 0, -15], ancho: 11, fondo: 10, pisos: 6, altoPiso: 3, color: '#a85a5a', semilla: 5, encendidas: 0.3 }],
    ['edificio', { en: [31, 0, -15], ancho: 11, fondo: 10, pisos: 5, altoPiso: 3, color: '#8f5f78', semilla: 11, encendidas: 0.3 }],
    ['cartel', { tipo: 'pared', texto: 'SOMBRERERO', ancho: 2.4, altoCartel: 0.6, fondo: '#1f3b73', colorTexto: '#f6e6a8', en: [-12.4, 2.3, -5.98] }],
    ['cartel', { tipo: 'pared', texto: 'TÉ Y ESPECIAS', ancho: 3.0, altoCartel: 0.65, fondo: '#2f6b3f', colorTexto: '#fff1c4', en: [22.6, 2.3, -5.98] }],
    ['valla', { tipo: 'metal', largo: 4, en: [-12, 0, -4.4] }],
    ['valla', { tipo: 'metal', largo: 4, en: [-8, 0, -4.4] }],
    ['valla', { tipo: 'metal', largo: 4, en: [21, 0, -4.4] }],
    ['valla', { tipo: 'metal', largo: 4, en: [25, 0, -4.4] }],

    // --- farolas de gas a lo largo del bordillo ---
    ['farola', { en: [-6, 0, -2.6], alto: 4.4, color: '#1f2a3a', fuerza: 2.4, alcance: 10 }],
    ['farola', { en: [1.8, 0, -2.6], alto: 4.4, color: '#1f2a3a', fuerza: 2.4, alcance: 10 }],
    ['farola', { en: [8.2, 0, -2.6], alto: 4.4, color: '#1f2a3a', fuerza: 2.4, alcance: 10 }],
    ['farola', { en: [15.5, 0, -2.6], alto: 4.4, color: '#1f2a3a', fuerza: 2.4, alcance: 10 }],
    ['farola', { en: [-9, 0, 4.9], alto: 4.4, color: '#1f2a3a', fuerza: 2, alcance: 8 }],

    // --- árboles de calle (otoño, casi pelados) ---
    ['arbol', { en: [-7.2, 0, -4.8], alto: 6.5, tipo: 'redondo', color: '#c4622a', tronco: '#5a3a24', semilla: 3 }],
    ['arbol', { en: [14.6, 0, -4.8], alto: 6, tipo: 'redondo', color: '#d0872c', tronco: '#5a3a24', semilla: 6 }],
    ['arbol', { en: [18.5, 0, 8.6], alto: 5.5, tipo: 'redondo', color: '#b8502e', tronco: '#5a3a24', semilla: 9 }],
    ['arbol', { en: [-12, 0, 8.8], alto: 5.8, tipo: 'redondo', color: '#d0872c', tronco: '#5a3a24', semilla: 2 }],

    // --- carruajes aparcados detrás de la fila, con huecos para pasar ---
    ['carro', { en: [-9, 0, -1.9], largo: 2.8, ancho: 1.4, color: '#7a1f2b' }],
    ['carro', { en: [-4.2, 0, -2.0], largo: 2.6, ancho: 1.3, color: '#1f3b73', gira: 180 }],
    ['carro', { en: [2.6, 0, -1.8], largo: 2.8, ancho: 1.4, color: '#1f1b24' }],
    ['carro', { en: [11.2, 0, -2.0], largo: 2.6, ancho: 1.3, color: '#2f6b3f', gira: 180, carga: 'barriles' }],
    ['carro', { en: [17.5, 0, -1.9], largo: 2.8, ancho: 1.4, color: '#a9703c', carga: 'heno' }],
    ['valla', { tipo: 'madera', largo: 4, alto: 1.0, en: [5.6, 0, -3.0] }],

    // --- atrezo de calle ---
    ['barril', { en: [-1.6, 0, -3.5] }],
    ['barril', { en: [-1.0, 0, -3.7], alto: 0.9 }],
    ['caja', { en: [13.4, 0, -3.5], tam: 0.8, tipo: 'madera' }],
    ['fardo', { en: [13.0, 0, -4.2], n: 3 }],
    ['caja', { en: [-10.9, 0, 5.8], tam: 0.7, tipo: 'madera' }],
    ['saco_dinero', { en: [-2.4, 0, 1.4], alto: 0.7, abierto: true, id: 'saco' }],
  ],
  multitudes: {
    // la fila de señores ricos que entregan su reloj (plano 13): de fila_ini a fila_fin, mirando al timador (a la izquierda)
    ricos: {
      tipo: 'fila', en: 'fila_ini', hasta: [9, 0, 1], n: 7, mira: 'izq', accion: 'quieto', semilla: 5, variantes: 7,
      base: { cuerpo: 'tubo', ropa: { color: '#2e6b4f', color2: '#c0392b', patron: 'chaleco' }, sombrero: 'chistera', bigote: 'grande', cejas: 'gruesas',
        variantes: { sombreros: ['chistera'], colores: ['#2e6b4f', '#7a1f2b', '#2456c8', '#c26a1e', '#5b3a8c', '#1f6f7a', '#a83a5a'] } },
      estado: { expresion: 'contento', pose: 'ofrecer' },
    },
  },
  banco: {
    centro: [4.5, 0, -2], amplitud: 22,
    figurantes: [[-3, 0, 1], [9, 0, 1]],
    camaras: [
      { pos: [-7, 1.5, 5.5], mira: [3, 1.8, -2], focal: 24 },
      { a: 'figurante1', plano: 'americano', lado: 14, focal: 40 },
      { a: 'figurante2', plano: 'primer', lado: -18, focal: 50 },
      { pos: [4.5, 5, 14], mira: [4.5, 2.5, -6], focal: 22 },
    ],
  },
};
