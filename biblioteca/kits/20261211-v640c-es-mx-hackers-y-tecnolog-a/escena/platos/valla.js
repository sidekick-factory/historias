// La avenida de Las Vegas con la gran valla (2019). Luz base: atardecer (planos 3 y 4); el 24 la pasa a `noche`.
// Cámaras: 3 = desde la calle subiendo hasta la valla; 4 = detalle frontal del cartel; 24 = general en retroceso, de noche.
import '../piezas/valla-apple.js';
import '../piezas/valla-neon.js';
import '../piezas/valla-bienvenida.js';

export default {
  luz: { base: 'atardecer', sol: { az: 62, el: 11 } },
  cielo: { nubes: 6 },
  suelo: '#cdb994',
  fondos: [
    { tipo: 'montanas', distancia: 560, alto: 150, base: -6, color: '#8b6fa8', color2: '#b88a9c', bruma: 0.35, semilla: 4 },
    { tipo: 'ciudad', distancia: 330, alto: 95, base: -2, luces: true, encendidas: 0.55, color: '#5a5f96', bruma: 0.3, semilla: 3 },
    { tipo: 'ciudad', distancia: 170, alto: 60, base: -1, luces: true, encendidas: 0.5, color: '#6b6aa6', bruma: 0.15, semilla: 8 },
  ],
  marcas: { valla: [0, 9, -14], calle: [0, 0, 4], centro: [0, 5, -6] },
  piezas: [
    // la calle
    ['carretera', { en: [0, 0, 5], largo: 170, ancho: 9, anchoAcera: 3.2, color: '#44475a' }],
    ['camino', { en: [0, 0.03, 24.5], gira: 90, largo: 190, ancho: 24, textura: 'hormigon', color: '#d6c7ae' }],
    ['paso_cebra', { en: [-13, 0, 5], ancho: 9, largo: 4, rayas: 7 }],
    ['paso_cebra', { en: [15, 0, 5], ancho: 9, largo: 4, rayas: 7 }],
    // la valla y su edificio: azotea a 5,4 m (la valla apoya en ella)
    ['edificio', { en: [0, 0, -13], ancho: 14, fondo: 10, pisos: 1, altoPiso: 1.8, azotea: false, color: '#f0d9bf', ventana: '#8fd0ff', encendidas: 0.5, semilla: 3 }],
    ['valla_apple', { en: [0, 9, -14], id: 'valla' }],
    ['valla_neon', { en: [0, 3.9, -7.3], texto: 'CASINO', ancho: 4.4, alto: 1.05 }],
    // hoteles a los lados
    ['rascacielos', { en: [-17, 0, -14], ancho: 16, fondo: 14, pisos: 22, altoPiso: 3.3, color: '#b0457a', cristal: '#ffb3d9', encendidas: 0.4, semilla: 4 }],
    ['edificio', { en: [16.5, 0, -13], ancho: 15, fondo: 12, pisos: 11, altoPiso: 3.2, color: '#e8a53a', ventana: '#a9e4ff', encendidas: 0.45, semilla: 7 }],
    ['valla_neon', { en: [-17, 7.5, -5.7], texto: 'HOTEL FLAMINGO', ancho: 7.2, alto: 1.5, color: '#ffd23f', color2: '#ff3fa4', fondo: '#3a0f3d' }],
    ['valla_neon', { en: [12.6, 5.0, -6.5], texto: 'SLOTS', ancho: 3.2, alto: 1.2, color: '#4dffb0', color2: '#ffd23f', fondo: '#0f2b2a' }],
    ['valla_neon', { en: [19.5, 10, -6.5], texto: 'SHOWS', ancho: 3.4, alto: 1.2, color: '#ff6a3d', color2: '#46d8ff', fondo: '#2a1030' }],
    // segunda fila y horizonte
    ['rascacielos', { en: [-40, 0, -34], pisos: 30, ancho: 17, fondo: 17, color: '#3f6fb5', cristal: '#8fd0ff', encendidas: 0.5, semilla: 5 }],
    ['rascacielos', { en: [35, 0, -38], pisos: 26, ancho: 15, fondo: 15, color: '#6a4aa8', cristal: '#c9a8ff', encendidas: 0.5, semilla: 6 }],
    ['rascacielos', { en: [-72, 0, -60], pisos: 34, ancho: 14, fondo: 14, color: '#2f8f9a', cristal: '#9fe8ee', encendidas: 0.45, semilla: 2 }],
    ['piramide', { en: [-85, 0, -110], base: 70, alto: 48, color: '#2a3550' }],
    ['piramide', { en: [75, 0, -140], base: 50, alto: 32, color: '#6a5a8a', escalones: 5 }],
    // atrezo de la plaza delante de la valla
    ['valla_bienvenida', { en: [-9.2, 0, -4.8], lado: 2.6 }],
    ['banderines', { en: [-7, 4.2, -5.2], largo: 9, n: 14, caida: 0.5 }],
    ['arbusto', { fila: { desde: [-6.8, 0, -7.2], hasta: [6.8, 0, -7.2], n: 5 }, color: '#2f9f56', flores: '#ff6a9a' }],
    ['cactus', { en: [4.6, 0, -5.4], alto: 2.4 }],
    ['cactus', { en: [-5.4, 0, -6.2], alto: 1.8 }],
    ['roca', { en: [5.6, 0, -4.4], tam: 0.8, color: '#c9a07a' }],
    // la acera de enfrente (lejos) y la cercana
    ['farola', { en: [-20, 0, -1.1], luz: true, fuerza: 2.2, alcance: 12 }],
    ['farola', { en: [-4, 0, -1.1], luz: true }],
    ['farola', { en: [11, 0, -1.1], luz: false }],
    ['farola', { en: [26, 0, -1.1], luz: true }],
    ['banco_calle', { en: [-7.6, 0, -0.9], largo: 1.6 }],
    ['senal', { en: [8.2, 0, -0.4], tipo: 'limite', texto: '35' }],
    ['semaforo', { en: [-9.6, 0, 0.2], estado: 'verde' }],
    ['semaforo', { en: [12.2, 0, 10.6], estado: 'rojo', gira: 180 }],
    ['contenedor', { en: [19.5, 0, -1.4] }],
    ['kiosco', { en: [-28, 0, -1.2], texto: 'TICKETS', toldo: '#f2c230' }],
    ['kiosco', { en: [24, 0, 11.4], texto: 'SOUVENIRS', gira: 180, color: '#d93a74' }],
    // palmeras: la hilera de la acera cercana y las de la plaza
    ['arbol', { en: [-26, 0, 11.0], tipo: 'palmera', alto: 9.5, semilla: 2 }],
    ['arbol', { en: [-17, 0, 11.2], tipo: 'palmera', alto: 8.0, semilla: 4 }],
    ['arbol', { en: [-8, 0, 11.0], tipo: 'palmera', alto: 10, semilla: 7 }],
    ['arbol', { en: [9, 0, 11.1], tipo: 'palmera', alto: 8.6, semilla: 3 }],
    ['arbol', { en: [18, 0, 11.3], tipo: 'palmera', alto: 9.8, semilla: 6 }],
    ['arbol', { en: [29, 0, 11.0], tipo: 'palmera', alto: 8.2, semilla: 9 }],
    ['arbol', { en: [-11.5, 0, -4.2], tipo: 'palmera', alto: 7.5, semilla: 5 }],
    ['arbol', { en: [9.8, 0, -4.4], tipo: 'palmera', alto: 8.2, semilla: 8 }],
    ['arbol', { en: [-3.8, 0, -9.0], tipo: 'palmera', alto: 6.2, semilla: 11 }],
    // tráfico (un carril por sentido: z = 3 va hacia +X, z = 7 hacia -X)
    ['coche', { en: [-14, 0, 3.1], color: '#f2c230', techo: 'taxi', faros: true }],
    ['coche', { en: [6, 0, 3.1], color: '#2d6fd8' }],
    ['furgoneta', { en: [22, 0, 3.1], rotulo: 'TOURS', colorRotulo: '#d93a3a' }],
    ['coche', { en: [-4, 0, 6.9], color: '#e23b3b', gira: 180, faros: true }],
    ['coche', { en: [14, 0, 6.9], color: '#f6f3ea', gira: 180 }],
    ['coche', { en: [-26, 0, 6.9], color: '#3bb54a', gira: 180 }],
    // arbustos y papeleras junto a la acera de cerca
    ['papelera', { en: [3.4, 0, 10.4] }],
    // la plaza de primer término: macetas, mobiliario y pilonos de neón
    ['maceta', { fila: { desde: [-18, 0, 17.8], hasta: [18, 0, 17.8], n: 7 }, alto: 1.2, tiesto: '#c9683f' }],
    ['valla_neon', { en: [-11, 3.2, 15.2], texto: 'VEGAS', ancho: 1.3, alto: 3.6, color: '#ffd23f', color2: '#ff3fa4', fondo: '#2a0f3d' }],
    ['caja', { en: [-11, 0, 15.1], tam: [0.3, 1.4, 0.3], tipo: 'madera', color: '#2b2f3c' }],
    ['valla_neon', { en: [11, 3.2, 15.2], texto: 'LUCKY', ancho: 1.3, alto: 3.6, color: '#4dffb0', color2: '#ffd23f', fondo: '#0f2b2a' }],
    ['caja', { en: [11, 0, 15.1], tam: [0.3, 1.4, 0.3], tipo: 'madera', color: '#2b2f3c' }],
    ['cabina', { en: [-16, 0, 14.4], texto: 'PHONE', luz: false }],
    ['buzon', { en: [16, 0, 14.4] }],
    ['maquina_vending', { en: [21, 0, 14.0], texto: 'DRINKS' }],
    ['farola', { en: [-6.5, 0, 20], luz: false }],
    ['farola', { en: [6.5, 0, 20], luz: false, gira: 180 }],
    ['banco_calle', { en: [-9, 0, 21.5], gira: 180 }],
    ['arbusto', { en: [0, 0, 28], color: '#2f9f56', flores: '#ff6a9a' }],

    ['farola', { en: [-13, 0, 13.4], luz: true, fuerza: 2.2 }],
    ['farola', { en: [14, 0, 13.4], luz: true, gira: 180 }],
    ['banco_calle', { en: [-3, 0, 14.6], gira: 180 }],
    ['banco_calle', { en: [5, 0, 14.6], gira: 180 }],
    ['arbusto', { fila: { desde: [-26, 0, 16.5], hasta: [-9, 0, 16.5], n: 4 }, color: '#2f9f56', flores: '#ffd23f' }],
    ['arbusto', { fila: { desde: [9, 0, 16.5], hasta: [26, 0, 16.5], n: 4 }, color: '#2f9f56', flores: '#ffd23f' }],
    ['arbol', { en: [-22, 0, 20], tipo: 'palmera', alto: 11, semilla: 12 }],
    ['arbol', { en: [20, 0, 21], tipo: 'palmera', alto: 10, semilla: 13 }],
    ['arbol', { en: [-5, 0, 24], tipo: 'palmera', alto: 12, semilla: 14 }],
    ['arbol', { en: [7, 0, 26], tipo: 'palmera', alto: 9, semilla: 15 }],
  ],
  banco: {
    centro: [0, 6, -8],
    amplitud: 30,
    figurantes: [[-1.4, 0.05, 10.6], [2.0, 0.05, 11.4]],
    camaras: [
      // plano 3: desde la calle, y la cámara sube hasta la valla
      { pos: [3.6, 1.7, 19], mira: [0, 6.5, -10], focal: 30 },
      { pos: [1.4, 3.4, 8], mira: [0, 9, -14], focal: 35 },
      // plano 4: detalle frontal del cartel
      { pos: [0, 10.7, -2.6], mira: [0, 10.7, -14], focal: 33 },
      // plano 24: general en retroceso (probar con --luz noche)
      { pos: [0, 2.9, 27], mira: [0, 8, -14], focal: 28 },
    ],
  },
};
