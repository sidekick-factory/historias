// Plató «espigon»: el mar abierto con la calzada de escombros que avanza desde la orilla (z = +) hacia la isla de Tiro (z = −65).
// Luces por plano: P4/P5 día, P7/P8/P9/P12 atardecer, P10/P13 noche (todas sobre este mismo plató).
//
// Corona de la calzada a y = 0,62 (las marcas ya van a esa altura). El agua está en y ≈ 0.
// La calzada va en TRES tramos para que se pueda hundir el del medio: `calzada` (z 0 → −17), `tramo_roto` (z −17 → −23, centrado
// en `tramo_roto_pos`) y `calzada_lejos` (z −23 → −40).
// Cómo se mueve lo que está preparado (todo en `alFotograma(t, { piezas })`; lo que no se toca vuelve solo a su reposo):
//   P10, hundir el tramo:     piezas.tramo_roto.position.y = -2.2 * k;  piezas.tramo_roto.rotation.z = 0.25 * k;   // k = rampa 0 → 1
//   P12, ensanchar:           e = piezas.ensanche; e.visible = true; e.scale.x = 0.5 + 0.5 * k;   // reposo: oculta, escala x 0.5 (= 6 m)
//   P12, torres nuevas:       piezas.torre3.visible = true;  piezas.torre4.visible = true;       // ocultas en reposo (aparecen de golpe)
//                             (o piezas.torre3.scale.setScalar(0.2 + 0.8 * k) para que «broten»)
//   P9, el brulote:           b = piezas.brulote; b.visible = true; b.position.x = -26 + k * 24;   // reposo: oculto en [-30, 0, -26]
//   P4, carro volcando:       piezas.carro.rotation.z = -0.6 * k;  (la caja se inclina hacia +X, hacia el mar)
import '../piezas/tiro-piezas.js';
import '../piezas/espigon-orilla.js';
import '../piezas/espigon-monton.js';
import '../piezas/espigon-islote.js';
import '../piezas/espigon-brulote.js';

const Y = 0.62;                       // corona de la calzada
const roca = (en, tam, semilla, color = '#a8a49a') => ['roca', { en, tam, semilla, color }];
const PUR = '#7b2d8e';

const isla = [0, 0, -65];
const IY = 2.2;                        // meseta de la isla sobre el agua

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 16, base: -2, color: '#6f8fc4', semilla: 3, bruma: 0.6 },
  ],
  marcas: {
    punta_calzada: [0, Y, -26],
    borde_calzada: [0, Y, -10],
    borde_dcha: [3.2, Y, -10],        // el filo de la calzada por donde cae el carro al mar
    bote1_pos: [7, 0, -12],
    bote1_cubierta: [5.7, 0.43, -12],   // pies del tirio1 sobre la proa del bote (el mástil queda a su derecha)
    bote1_popa: [7.7, 0.43, -12],     // pies del arquero1 en la popa
    bote2_pos: [-7, 0, -18],
    bote2_cubierta: [-5.6, 0.43, -18],  // pies del arquero2 en la proa
    bote2_popa: [-7.8, 0.43, -18],
    rey_calzada: [0, Y, -8],
    obreros: [0, Y, -14],
    tramo_roto_pos: [0, Y, -20],
    orilla: [0, 0.45, 3],
    isla: isla,
  },
  piezas: [
    // el mar, la orilla y la isla
    ['mar', { en: [0, 0, -400], ancho: 3000, fondo: 1400, color: '#1c8de0', velocidad: 0.5 }],
    ['espigon_orilla', { en: [0, 0, -0.6], ancho: 100, fondo: 18 }],
    ['espigon_islote', { en: [isla[0], 0, isla[2]], radio: 26, alto: IY }],
    ['muralla', { en: [0, IY, -58.6], largo: 30, alto: 8, grosor: 2, puerta: true, anchoPuerta: 3.4, altoPuerta: 4.5, escudo: PUR, id: 'muralla_isla' }],
    ['puerta', { en: [0, IY, -58.6], ancho: 3.4, alto: 4.5 }],
    ['muralla', { en: [-15, IY, -64.5], largo: 11, alto: 8, grosor: 2, gira: 90 }],
    ['muralla', { en: [15, IY, -64.5], largo: 11, alto: 8, grosor: 2, gira: -90 }],
    ['torre', { en: [-15, IY, -58.4], radio: 3.2, alto: 16, tejado: PUR, bandera: '#f2c230', ventanas: 3 }],
    ['torre', { en: [15, IY, -58.4], radio: 3.2, alto: 16, tejado: PUR, bandera: '#f2c230', ventanas: 3 }],
    ['torre', { en: [-9, IY, -58.4], radio: 2.2, alto: 12.5, tejado: '#e08a1e', ventanas: 2, cuadrada: true }],
    ['torre', { en: [9, IY, -58.4], radio: 2.2, alto: 12.5, tejado: '#e08a1e', ventanas: 2, cuadrada: true }],
    ['estatua', { en: [0, IY + 8, -58.6], alto: 4, color: '#f0e6c8', id: 'poseidon_lejos' }],
    ['templo', { en: [0, IY, -68], ancho: 11, fondo: 8, alto: 7, columnas: 6, tejado: '#e08a1e' }],
    ['casa', { en: [-9, IY, -63], ancho: 5, pisos: 2, tejado: '#e08a1e', color: '#f6ead0', semilla: 2 }],
    ['casa', { en: [9, IY, -63], ancho: 5, pisos: 2, tejado: '#d2562a', color: '#f2e0b8', semilla: 3 }],
    ['casa', { en: [-14, IY, -67], ancho: 5, tejado: '#d2562a', semilla: 4 }],
    ['casa', { en: [14, IY, -67], ancho: 5, tejado: '#e08a1e', semilla: 5 }],
    ['estandarte', { en: [-4.2, IY, -57.2], mastil: true, color: PUR, color2: '#f2c230', emblema: 'estrella', alto: 3, ancho: 1.2 }],
    ['estandarte', { en: [4.2, IY, -57.2], mastil: true, color: PUR, color2: '#f2c230', emblema: 'estrella', alto: 3, ancho: 1.2 }],
    ['barco', { en: [-27, 0, -58], gira: 180, escala: 0.9, vela: '#f6eedb', color2: PUR, calado: 0.5 }],
    ['barco', { en: [26, 0, -52], gira: 0, escala: 0.8, vela: '#f6eedb', color2: '#2456c8', calado: 0.5 }],
    ['barco', { en: [-38, 0, -80], gira: 20, escala: 1.4, vela: '#f6eedb', color2: PUR, calado: 0.5 }],

    // la calzada: tres tramos (el del medio se hunde en P10) y su ensanche (oculto hasta P12)
    ['tiro-calzada', { en: [0, 0, 0], largo: 17, ancho: 6, semilla: 3, id: 'calzada' }],
    ['tiro-calzada', { en: [0, 0, -17], largo: 6, ancho: 6, semilla: 5, id: 'tramo_roto' }],
    ['tiro-calzada', { en: [0, 0, -23], largo: 17, ancho: 6, semilla: 7, id: 'calzada_lejos' }],
    ['tiro-calzada', { en: [0, -0.03, -0.5], largo: 39, ancho: 12, semilla: 9, color: '#d6bf96', id: 'ensanche', escala: [0.5, 1, 1] }],

    // torres de asedio en la punta (3 y 4: ocultas hasta P12, sobre el ensanche)
    ['tiro-torre', { en: [-1.5, Y - 0.02, -26], pieles: '#c9622e', gira: 4, id: 'torre1' }],
    ['tiro-torre', { en: [1.7, Y - 0.02, -28.5], pieles: '#d9722e', gira: -6, id: 'torre2' }],
    ['tiro-torre', { en: [-4.3, Y - 0.04, -23], pieles: '#c9622e', gira: 3, id: 'torre3' }],
    ['tiro-torre', { en: [4.3, Y - 0.04, -24.5], pieles: '#d9722e', gira: -4, id: 'torre4' }],

    // los botes de los tirios (púrpura y blanco) y el brulote (oculto en reposo; lo anima P9)
    ['barco', { en: [7, 0, -12], gira: 180, escala: 0.55, calado: 0.6, color: '#7a4a9a', vela: '#f6eedb', color2: PUR, escudos: false, id: 'bote1' }],
    ['barco', { en: [-7, 0, -18], gira: 0, escala: 0.55, calado: 0.6, color: '#8e5ab0', vela: '#f6eedb', color2: '#9b3fb8', escudos: false, id: 'bote2' }],
    ['espigon_brulote', { en: [-30, 0, -26], id: 'brulote' }],

    // el carro al borde, la carga y los montones de escombros
    ['carro', { en: [2.3, Y, -10.2], gira: 0, carga: null, id: 'carro' }],
    roca([1.9, Y + 0.62, -10.0], 0.5, 11),
    roca([2.5, Y + 0.65, -10.4], 0.45, 12, '#c7b48f'),
    roca([2.2, Y + 0.9, -10.2], 0.4, 13),
    ['espigon_monton', { en: [-2.1, Y, -4.5], n: 10, vigas: 2, semilla: 3 }],
    ['espigon_monton', { en: [2.2, Y, -17.8], n: 8, vigas: 1, semilla: 5, tam: 0.9 }],
    ['espigon_monton', { en: [-2.2, Y, -13.0], n: 8, vigas: 2, semilla: 8, columna: false }],
    ['espigon_monton', { en: [2.0, Y, -4.0], n: 7, vigas: 1, semilla: 9, tam: 0.8 }],
    ['columna', { en: [-2.4, Y, -29], alto: 2.4, rota: true, gira: 20 }],
    ['roca', { en: [-1.6, Y, -9.4], tam: 0.9, semilla: 4, gira: 40 }],
    ['roca', { en: [1.0, Y, -15.0], tam: 0.8, semilla: 6, gira: 10 }],
    ['fardo', { en: [-2.3, Y, -20.5], n: 3 }],
    ['barril', { en: [2.4, Y, -22], alto: 0.9 }],
    ['antorcha', { en: [-2.5, Y, -6.5], pie: true, fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [2.6, Y, -17], pie: true, fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [0.3, Y, -24.5], pie: true, fuerza: 2.4, alcance: 8 }],
    ['banderines', { en: [-2.5, 4.2, -6.5], largo: 5.1, n: 7, caida: 0.5, gira: 0, colores: [PUR, '#f2c230', '#2456c8', '#f6eedb'] }],

    // piedras y restos en el agua junto a la calzada (donde caen las cargas)
    roca([4.6, -0.2, -9], 1.2, 21),
    roca([5.4, -0.25, -14.5], 1.5, 22, '#b9b2a2'),
    roca([-4.8, -0.2, -11], 1.3, 23),
    roca([-5.2, -0.3, -22.5], 1.6, 24, '#b9b2a2'),
    roca([4.9, -0.2, -26], 1.2, 25),
    roca([-11, -0.2, -20], 1.3, 27),
    roca([-7.5, -0.2, -22.5], 1.0, 28, '#b9b2a2'),
    ['tronco', { en: [-14, 0.06, -21], gira: [0, 70, 0], largo: 2.4 }],
    roca([-4.4, -0.15, -3.5], 1.0, 26),
    ['tronco', { en: [4.2, 0.06, -5.5], gira: [0, 32, 0], largo: 2.6 }],
    ['tronco', { en: [-5.2, 0.06, -15], gira: [0, -20, 0], largo: 2.2 }],
    ['barril', { en: [6.8, -0.1, -6.5], alto: 0.8, gira: [75, 0, 20] }],
    ['caja', { en: [-6, -0.1, -7.5], tam: 0.7, gira: 30 }],

    // la orilla: campamento al fondo, rocas, palmeras y primeros términos
    roca([-10, 0.3, 2.2], 1.9, 31, '#b6aa94'),
    roca([9, 0.3, 3.0], 1.6, 32, '#b6aa94'),
    roca([12, 0.35, 2], 1.1, 33),
    ['arbol', { en: [-17, 0.45, 6], tipo: 'palmera', alto: 7, semilla: 2 }],
    ['arbol', { en: [15, 0.45, 8], tipo: 'palmera', alto: 8, semilla: 5 }],
    ['tienda', { en: [-12, 0.45, 9], color: '#f3e8cf', color2: '#2456c8' }],
    ['tienda', { en: [11, 0.45, 12], radio: 1.9, color: '#f3e8cf', color2: '#e08a1e' }],
    ['fardo', { en: [-6, 0.45, 4.2], n: 3, semilla: 3 }],
    ['espigon_monton', { en: [-4, 0.45, 2.4], n: 9, vigas: 2, semilla: 12 }],
    ['espigon_monton', { en: [5, 0.45, 3.4], n: 9, vigas: 1, semilla: 14, tam: 1.2 }],
    ['hierba', { dispersa: { n: 14, zona: [-30, 2, 30, 12], semilla: 8, separa: 3, escala: [0.8, 1.3] }, color: '#a6b84a', alto: 0.5, y: 0.45 }],
  ],
  multitudes: {
    obreros: { tipo: 'grupo', en: 'obreros', n: 9, zona: [4.2, 8], accion: 'marcha', variantes: 5, semilla: 4, mira: 'mezcla',
      base: { ropa: { color: '#b08d57', cinturon: '#5b3a29' }, sombrero: 'casco', variantes: { colores: ['#b08d57', '#a07f4c', '#c09b62'] } },
      estado: { objeto: 'cubo', pose: 'sostener' } },
  },
  montar(plato) {
    // ocultas / lejos en reposo (el motor apunta el reposo DESPUÉS de montar)
    for (const id of ['ensanche', 'torre3', 'torre4', 'brulote']) {
      const g = plato.piezas[id];
      g.visible = false;
      plato.reposo(g, { visible: false });
    }
  },
  banco: {
    centro: [0, 0.6, -14],
    amplitud: 22,
    figurantes: [[5.7, 0.43, -12], [0, Y, -8]],
    camaras: [
      // P4: baja en la calzada, barrido al bote1
      { pos: [0.6, 1.3, -7], mira: [6, 0.9, -12], focal: 28 },
      // P5: primer plano sobre el bote (figurante1) y la calzada detrás
      { a: 'figurante1', plano: 'primer', lado: -25, focal: 50 },
      // P7: baja y cercana, lado 20, sobre el rey
      { a: 'figurante2', plano: 'americano', lado: 20, altura: 2, focal: 35 },
      // P8: desde el bote hacia la calzada
      { pos: [6, 1.3, -12.5], mira: [0, 1.2, -14], focal: 30 },
      // P9: lateral mirando la punta (con el brulote visible: ver `--luz atardecer`)
      { pos: [-18, 4, -22], mira: [0, 2, -26], focal: 24 },
      // P10: inclinada con balanceo sobre el tramo roto
      { pos: [3.5, 2.6, -10], mira: [0, 0.5, -20], focal: 28, balanceo: -9 },
      // P12: general desde la orilla
      { pos: [0, 3, 6], mira: [0, 3, -40], focal: 24 },
      // P13: primer plano del rey con mar oscuro detrás
      { a: 'figurante2', plano: 'primer', lado: 70, focal: 45 },
    ],
  },
};
