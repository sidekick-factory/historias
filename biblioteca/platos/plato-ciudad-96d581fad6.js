// Plató «ciudad»: Tiro (332 a. C.), isla fenicia amurallada. Planos P2 (desde el mar), P6 (sobre la muralla) y P21 (la calzada, el ariete y la brecha). Luz: día.
// La línea de muralla corre por z = −9 (cara delantera en z = −8,2):
//   x −24,3…−4,3 muralla_tiro (alto 9) · torres en −25,5 / −5,5 / 8,9 / 27,5 · x −3,2…1,5 lienzo bajo con la almena (adarve a y = 6)
//   x 1,5…6,5 brecha (alto 9; hueco al caer) · x 11,3…27,5 muralla de la derecha.
// Detrás, la isla en terrazas (meseta a y ≈ 6 con la estatua, casas, templo). Delante, el mar y la calzada de asedio (x ±7, z 4…−8).
import '../piezas/tiro-piezas.js';
import '../piezas/ciudad-ariete.js';
import '../piezas/ciudad-extras.js';

const PIEDRA = '#e0bf86';
const PURPURA = '#7b2d8e';
const Y = 5.99;   // meseta de la isla

export default {
  luz: { base: 'dia', sol: { az: 52, el: 36 } },
  cielo: { nubes: 6 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 70, base: -6, color: '#4aa65a', color2: '#3b8f6a', bruma: 0.35 },
  ],
  marcas: {
    almena: [0, 6, -9],
    pie_muralla: [0, 0.5, 3],
    ariete_pos: [0, 0.5, 1],
    brecha_pos: [4, 0, -9],
    mar_p2: [0, 0, 20],
    estatua_pos: [0, 6, -12.5],
    muralla_alta: [-14, 9.35, -9],
  },
  piezas: [
    // el mar (un poco bajo el pie de la muralla) y la isla
    ['mar', { en: [0, -0.1, -150], ancho: 900, fondo: 700, color: '#1f93e8', velocidad: 0.4 }],
    ['ciudad_isla', { color: PIEDRA }],

    // la línea de muralla
    ['muralla', { en: [-14.3, 0, -9], largo: 20, alto: 9, grosor: 1.8, color: PIEDRA, escudo: PURPURA, id: 'muralla_tiro' }],
    ['muralla', { en: [-0.85, 0, -9], largo: 4.7, alto: 5.65, grosor: 1.6, color: PIEDRA, almenas: false, id: 'lienzo_almena' }],
    ['ciudad_merlones', { en: [-0.85, 6, -8.55], xs: [-1.85, 1.95], color: PIEDRA }],
    ['ciudad_merlones', { en: [-0.85, 6, -9.45], xs: [-1.85, 1.95], color: PIEDRA }],
    ['ciudad_fachada', { en: [-14.3, 0, -9], largo: 20, alto: 9, grosor: 1.8, paso: 5, color: PIEDRA }],
    ['ciudad_fachada', { en: [19.4, 0, -9], largo: 16.2, alto: 9, grosor: 1.8, paso: 5.4, color: PIEDRA }],
    ['muralla', { en: [4, 0, -9], largo: 5, alto: 9, grosor: 1.8, color: PIEDRA, id: 'brecha' }],
    ['muralla', { en: [19.4, 0, -9], largo: 16.2, alto: 9, grosor: 1.8, color: PIEDRA, id: 'muralla_der' }],
    ['torre', { en: [-25.5, 0, -9], radio: 2.8, alto: 13, color: PIEDRA, tejado: '#c8402e', ventanas: 3, bandera: PURPURA, id: 'torre_a' }],
    ['torre', { en: [-5.5, 0, -9], radio: 2.4, alto: 12, color: PIEDRA, tejado: '#d9962a', ventanas: 2, id: 'torre_b' }],
    ['torre', { en: [8.9, 0, -9], radio: 2.4, alto: 12.5, color: PIEDRA, tejado: '#c8402e', ventanas: 2, bandera: PURPURA, id: 'torre_c' }],
    ['torre', { en: [27.5, 0, -9], radio: 2.8, alto: 13, color: PIEDRA, tejado: '#d9962a', ventanas: 3, id: 'torre_d' }],
    ['banderines', { en: [-23, 8.0, -8.05], largo: 17, n: 14, caida: 0.9, colores: [PURPURA, '#f2c230', '#e23b3b', '#ffffff'] }],
    ['banderines', { en: [12, 8.0, -8.05], largo: 14, n: 11, caida: 0.8, colores: [PURPURA, '#f2c230', '#e23b3b', '#ffffff'] }],
    // al pie de la muralla: rocas en el agua (el tramo de la calzada queda libre)
    ['roca', { fila: { desde: [-26, -0.5, -7.2], hasta: [-8, -0.5, -7.2], n: 10 }, tam: 1.7, color: '#a8a0b4', semilla: 3 }],
    ['roca', { fila: { desde: [8.5, -0.5, -7.2], hasta: [28, -0.5, -7.2], n: 10 }, tam: 1.7, color: '#a8a0b4', semilla: 7 }],
    ['roca', { en: [-30, -0.6, -4], tam: 3, color: '#9c94ac', semilla: 8, musgo: true }],
    ['roca', { en: [31, -0.6, -4], tam: 3.2, color: '#9c94ac', semilla: 5 }],

    // la estatua del dios del mar sobre la meseta, detrás del adarve, con su tridente
    ['estatua', { en: [0, Y, -12.5], alto: 4.4, color: '#58b8a0', espada: false, id: 'poseidon' }],
    ['ciudad_tridente', { en: [0.82, Y + 1.5, -12.45], alto: 3.8 }],
    ['estandarte', { en: [-2.7, Y, -10.7], mastil: true, color: PURPURA, color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [2.7, Y, -10.7], mastil: true, color: PURPURA, color2: '#f2c230', emblema: 'estrella' }],
    // la ciudad, en la meseta y en las terrazas
    ['casa', { en: [-17, Y, -14], color: '#f8eed8', madera: '#c99a5b', tejado: '#d4522e', semilla: 2 }],
    ['casa', { en: [-9.5, Y, -15], pisos: 2, color: '#f6e2b8', madera: '#c99a5b', tejado: '#e0a030', semilla: 3 }],
    ['casa', { en: [4.5, Y, -16], color: '#fbf2de', madera: '#c99a5b', tejado: '#c8402e', semilla: 5 }],
    ['casa', { en: [12.5, Y, -14.5], pisos: 2, color: '#f6e2b8', madera: '#c99a5b', tejado: '#d4522e', semilla: 6 }],
    ['casa', { en: [20, Y, -15], color: '#f8eed8', madera: '#c99a5b', tejado: '#e0a030', semilla: 7 }],
    ['casa', { en: [-11, 8.49, -23.5], color: '#fbf2de', madera: '#c99a5b', tejado: '#c8402e', semilla: 8 }],
    ['casa', { en: [14, 8.49, -23], pisos: 2, color: '#f6e2b8', madera: '#c99a5b', tejado: '#d4522e', semilla: 9 }],
    ['casa', { en: [-19, 8.49, -26], color: '#f8eed8', madera: '#c99a5b', tejado: '#e0a030', semilla: 10 }],
    ['templo', { en: [1.25, 10.98, -33.5], ancho: 8, fondo: 8, columnas: 6, tejado: '#c8402e', escala: 0.9 }],
    ['arbol', { en: [-14, Y, -11.4], tipo: 'palmera', alto: 5.5, semilla: 3 }],
    ['arbol', { en: [9.5, Y, -11.3], tipo: 'palmera', alto: 6, semilla: 5 }],
    ['arbol', { en: [23.5, Y, -12], tipo: 'palmera', alto: 5, semilla: 2 }],
    ['arbol', { en: [-3.6, Y, -17.5], tipo: 'palmera', alto: 4.6, semilla: 8 }],
    ['catapulta', { en: [-4.8, Y, -11.7], escala: 0.85, gira: 18 }],
    ['barril', { en: [3.0, Y, -9.6], alto: 0.9 }],
    ['barril', { en: [-2.9, Y, -9.6], alto: 0.8 }],
    ['fardo', { en: [-8.8, 9.35, -9.1], n: 3 }],

    // la calzada de asedio con sus máquinas
    ['tiro-calzada', { en: [0, 0, 4.2], largo: 12, ancho: 14, id: 'calzada_llega' }],
    ['tiro-torre', { en: [-4.7, 0.55, -5.3], gira: 180, id: 'torre1' }],
    ['tiro-torre', { en: [-4.9, 0.55, 2.4], gira: 180, id: 'torre2', pieles: '#d4522e' }],
    ['ciudad_ariete', { en: [0, 0.55, 1], id: 'ariete', vaiven: 0.3 }],
    ['escala_asalto', { en: [-2.1, 0.55, -8.15], alto: 6.4, inclinacion: 14 }],
    ['escala_asalto', { en: [-8.2, 0.55, -8.15], alto: 9.3, inclinacion: 12 }],
    ['barril', { fila: { desde: [-6.1, 0.55, 0], hasta: [-6.1, 0.55, 2.2], n: 3 }, alto: 0.8 }],
    ['fardo', { en: [6.1, 0.55, -4.2], n: 4 }],
    ['caja', { en: [6.2, 0.55, -5.6], tam: 0.9, gira: 20 }],
    ['tronco', { en: [-2.5, 0.6, 4.9], largo: 3, gira: 80 }],
    ['roca', { en: [-4.2, 0.55, 3.8], tam: 0.7, semilla: 4 }],
    ['roca', { en: [3.8, 0.55, 3.6], tam: 0.6, semilla: 9 }],
    ['escalera_mano', { en: [3.4, 0.55, -5.9], alto: 3.2 }],

    // barcos en el mar
    ['barco', { en: [-8, -0.1, 21], largo: 3.2, manga: 1.3, calado: 0.3, vela: '#f6eedb', color2: PURPURA, gira: 15 }],
    ['barco', { en: [20, -0.1, 14], largo: 6.5, manga: 2.1, calado: 0.35, color2: '#c0392b', gira: -170, escudos: true }],
    ['barco', { en: [-30, -0.1, 3], largo: 5, manga: 1.8, calado: 0.3, color2: '#f2c230', gira: -160 }],
  ],
  multitudes: {
    ciudadanos: { tipo: 'fila', en: [-21.5, 9.35, -9], hasta: [-7.5, 9.35, -9], n: 9, accion: 'quieto', mira: 'mezcla', altura: 1.7, semilla: 5, variantes: 6,
      base: { ropa: { color: PURPURA, patron: 'franjas', color2: '#f6e7b8' }, sombrero: 'cinta', barba: 'corta', variantes: { colores: [PURPURA, '#8e3aa0', '#6b2a85'], sombreros: ['cinta', 'turbante', 'gorro'] } },
      estado: { pose: 'abajo', expresion: 'contento' } },
    ciudadanos_der: { tipo: 'fila', en: [12.5, 9.35, -9], hasta: [25, 9.35, -9], n: 4, accion: 'quieto', mira: 'mezcla', altura: 1.7, semilla: 8, variantes: 6,
      base: { ropa: { color: PURPURA, patron: 'franjas', color2: '#f6e7b8' }, sombrero: 'cinta', barba: 'corta', variantes: { colores: [PURPURA, '#8e3aa0'] } },
      estado: { pose: 'abajo', expresion: 'contento' } },
  },
  montar(plato) {
    // escombros de la brecha: ocultos en reposo; el plano 21 los muestra (visible = true, y crece con escala) al caer el lienzo
    const esc = plato.pon(['ciudad_escombros', { en: [4, 0.4, -7.3], id: 'escombros', ancho: 5.5 }]);
    esc.visible = false;
    plato.reposo(esc, { visible: false });
  },
  banco: {
    centro: [0, 5, -9],
    amplitud: 30,
    figurantes: [[0, 6, -9], [0, 0.55, 3]],
    camaras: [
      // P2 principio: gran general desde el mar, la isla entera
      { pos: [-6, 9, 40], mira: [1, 5, -12], focal: 28 },
      // P2 final: subida hacia las almenas, a: muralla_tiro
      { a: 'muralla_tiro', alto: 26, apunta: 0.6, lado: -9, altura: 12, focal: 40 },
      // P6: medio contrapicado sobre tirio2 en la almena, estatua detrás
      { a: 'figurante1', plano: 'medio', lado: 14, altura: -12, apunta: 0.5, focal: 38 },
      // P6 p64: ráfaga hacia la calzada lejana
      { pos: [0, 7.4, -8.6], mira: [0, 0.5, 4], focal: 32 },
      // P21: general de la calzada hacia la muralla con el ariete en primer término
      { pos: [0.5, 3.4, 11], mira: [1.5, 5.5, -9], focal: 26 },
      // P21: ráfaga a la brecha
      { pos: [0, 3, 6], mira: [4, 5.5, -9], focal: 30 },
    ],
  },
};
