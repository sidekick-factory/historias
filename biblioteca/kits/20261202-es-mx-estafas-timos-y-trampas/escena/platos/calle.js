// Plató `calle`: una calle de París en 1925. Planos 20 (dia), 21 y 22 (noche).
// La calle corre a lo largo de Z (calzada |x| < 4,2; aceras hasta |x| = 7). A la izquierda, fachadas seguidas con la
// comisaría; a la derecha, dos fachadas, el quiosco y la esquina con la flecha «VIENA»; detrás, una bocacalle, el parque
// y la torre Eiffel, que asoma por encima a la derecha.
import '../piezas/torre-eiffel.js';
import '../piezas/calle-fachada.js';
import '../piezas/calle-morris.js';
import '../piezas/calle-acera.js';
import { esNoche } from '../piezas/calle-fachada.js';

// fachada de la acera izquierda (mira a +X) y de la derecha (mira a −X); `z` = su centro a lo largo de la calle
const izq = (z, o) => ['calle_fachada', { en: [-7, 0, z], gira: 90, ...o }];
const der = (z, o) => ['calle_fachada', { en: [7, 0, z], gira: -90, ...o }];

const camaras = [
  // 20) entero de los dos en mitad de la calle; al fondo a la derecha, la flecha VIENA y la torre
  { pos: [0.05, 2.0, 3.6], mira: [0.6, 1.2, -6], focal: 26 },
  // 21) americano del gendarme en la puerta de la comisaría, bajo el farol azul, con el rótulo POLICE
  { pos: [-1.0, 1.45, -5.75], mira: [-6.6, 1.55, -6.55], focal: 34 },
  // 22) medio del chatarrero escondido tras el quiosco, con la torre detrás
  { pos: [2.9, 1.4, -8.6], mira: [4.2, 1.5, -14.3], focal: 45 },
  // 22, al subir (p189): la torre iluminada
  { pos: [2.9, 1.6, -8.6], mira: [32, 42, -135], focal: 35 },
];

export default {
  luz: { base: 'dia', sol: { az: -20, el: 50 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#9590a8' } },
  fondos: [
    { tipo: 'ciudad', distancia: 320, alto: 34, base: -4, color: '#d8ccb6', color2: '#5c7094', luces: true, encendidas: 0.35, semilla: 3 },
  ],
  marcas: {
    conde: [0.55, 0, 0.5],
    chatarrero: [-0.55, 0, 0.5],
    salida: [3.6, 0, -22.2],
    gendarme: [-6.2, 0, -7.4],
    esconde: [4.7, 0, -14.3],
  },
  piezas: [
    // ---- suelo de la calle ----
    ['calle_acera', { en: [-5.6, 0, -30.5], gira: 90, largo: 85 }],
    ['calle_acera', { en: [5.6, 0, -2.4], gira: -90, largo: 28.8 }],
    ['calle_acera', { en: [5.6, 0, -48], gira: -90, largo: 50 }],
    ['camino', { en: [25, 0.012, -48], largo: 50, ancho: 36, textura: 'hierba', color: '#5aae3e' }],

    // ---- fachadas: acera izquierda ----
    izq(5, { ancho: 10, pisos: 4, rotulo: 'BOULANGERIE', colorTienda: '#b8323a', toldo: '#e23b3b', semilla: 2 }),
    izq(-6, { ancho: 12, pisos: 4, bajo: 'comisaria', color: '#ebdcc0', id: 'comisaria', semilla: 3, encendidas: 0.3 }),
    izq(-18, { ancho: 12, pisos: 5, bajo: 'cafe', rotulo: 'CAFÉ', colorTienda: '#1f6b4f', toldo: '#d8402f', semilla: 4 }),
    izq(-30, { ancho: 12, pisos: 4, rotulo: 'LIBRAIRIE', colorTienda: '#2456c8', toldo: '#f2c230', color: '#f3e5c6', semilla: 5 }),
    izq(-42, { ancho: 12, pisos: 5, rotulo: 'FLEURS', colorTienda: '#c0392b', toldo: '#2fa866', semilla: 6 }),
    izq(-54, { ancho: 12, pisos: 4, rotulo: 'CHAPEAUX', colorTienda: '#1f6b4f', toldo: '#e23b3b', semilla: 7 }),
    izq(-66, { ancho: 12, pisos: 5, rotulo: 'BISTROT', colorTienda: '#b8323a', toldo: '#f2c230', semilla: 8 }),
    // ---- fachadas: acera derecha (hasta la esquina en z = −15) ----
    der(4, { ancho: 10, pisos: 5, rotulo: 'PÂTISSERIE', colorTienda: '#d0507a', toldo: '#f6eedb', semilla: 9 }),
    der(-8, { ancho: 14, pisos: 4, rotulo: 'LIBRAIRIE', colorTienda: '#2456c8', toldo: '#f2c230', color: '#f3e3c2', semilla: 10 }),
    // ---- fachadas que cierran la calle al fondo ----
    ['calle_fachada', { en: [-12, 0, -78], ancho: 12, pisos: 5, rotulo: 'HÔTEL', colorTienda: '#7a2a3a', toldo: '#e23b3b', semilla: 11 }],
    ['calle_fachada', { en: [0, 0, -78], ancho: 12, pisos: 4, rotulo: 'CAFÉ', colorTienda: '#2456c8', toldo: '#f6eedb', semilla: 12 }],

    // ---- la torre, al fondo a la derecha, por encima del parque ----
    ['torre-eiffel', { en: [32, 0, -135], alto: 80, luces: true, id: 'torre' }],
    ['arbol', { dispersa: { n: 12, zona: [10, -72, 42, -27], semilla: 4, escala: [1.2, 1.7], separa: 5 }, color: '#4f9a3c', alto: 6 }],
    ['valla', { en: [7.25, 0, -48], gira: 90, largo: 48, tipo: 'metal', color: '#2a3a30' }],

    // ---- la comisaría y lo que actúa ----
    ['kiosco', { en: [5.55, 0, -12.6], gira: -22, texto: 'JOURNAUX', color: '#2a6f4f', toldo: '#e23b3b', id: 'kiosco' }],
    ['cartel', { en: [5.3, 0, -23.7], tipo: 'flecha', texto: 'VIENA', ancho: 2.8, altoCartel: 0.8, alto: 3.8, fondo: '#1c4fa8', colorTexto: '#ffffff', id: 'flecha' }],

    // ---- farolas (de noche, charcos de luz) ----
    ['farola', { en: [-4.65, 0, 2.5] }],
    ['farola', { en: [-4.65, 0, -12.6] }],
    ['farola', { en: [-4.65, 0, -27] }],
    ['farola', { en: [-4.65, 0, -44], luz: false }],
    ['farola', { en: [4.65, 0, 0.5], gira: 180 }],
    ['farola', { en: [4.65, 0, -10.2], gira: 180 }],
    ['farola', { en: [4.65, 0, -30], gira: 180 }],
    ['farola', { en: [4.65, 0, -50], gira: 180, luz: false }],

    // ---- mobiliario y vida de la calle ----
    ['calle_morris', { en: [-5.2, 0, -25] }],
    ['mesa_simple', { fila: { desde: [-5.3, 0, -14.6], hasta: [-5.3, 0, -20.6], n: 3 }, redonda: true, ancho: 0.7, fondo: 0.7, alto: 0.74, color: '#3a3d4a', mantel: '#f4f1e8' }],
    ['silla', { fila: { desde: [-5.3, 0, -15.25], hasta: [-5.3, 0, -21.25], n: 3 }, color: '#b8854f' }],
    ['silla', { fila: { desde: [-5.3, 0, -13.95], hasta: [-5.3, 0, -19.95], n: 3 }, gira: 180, color: '#b8854f' }],
    ['carro', { en: [-3.2, 0, -21], gira: 90, carga: 'barriles', color: '#a9703c' }],
    ['puesto', { en: [-5.5, 0, -37], gira: 90, genero: 'fruta', color: '#2a8f6f', color2: '#f6eedb' }],
    ['banco_calle', { en: [6.3, 0, -36], gira: -90 }],
    ['banco_calle', { en: [6.3, 0, -42], gira: -90 }],
    ['caja', { en: [6.35, 0, -10.9], tam: [0.5, 0.4, 0.4], tipo: 'carton' }],
    ['fardo', { en: [6.3, 0, -14.0], n: 2, color: '#e9e2cf', semilla: 3 }],
    ['barril', { en: [-6.4, 0, -22.6], alto: 0.9 }],
    ['charco', { en: [-0.9, 0.012, 1.7], ancho: 1.5, fondo: 0.6, color: '#6d8fd0', borde: '#6f6a82' }],
    ['cartel', { en: [-6.98, 1.7, 0.6], gira: 90, tipo: 'pared', texto: 'DÉFENSE\nD\'AFFICHER', ancho: 1.1, altoCartel: 0.5, fondo: '#f6eedb', colorTexto: '#2a1a2e' }],
  ],
  // las bombillas de la torre solo se encienden de noche (cuando las farolas cuentan enteras)
  montar(plato) {
    const t = plato.piezas && plato.piezas.torre;
    if (!t || !plato._anima) return;
    const bombillas = [];
    t.traverse((m) => { if (m.isMesh && !m.castShadow) bombillas.push(m); });
    plato._anima.push({ g: t, fn: (tt, g) => { const n = esNoche(g); for (const b of bombillas) b.visible = n; } });
  },
  banco: {
    centro: [0, 0, -6],
    amplitud: 20,
    figurantes: [[0.55, 0, 0.5], [-0.55, 0, 0.5]],
    camaras,
    duracion: camaras.length,
    corto: {
      reparto: {
        conde: { ropa: { color: '#7b2fbe', patron: 'traje' }, sombrero: 'chistera', bigote: 'fino', pelo: 'corto', colorPelo: '#2a1e1a' },
        chatarrero: { ropa: { color: '#e0782a', patron: 'peto' }, sombrero: 'boina', bigote: 'grande' },
        gendarme: { ropa: { color: '#24418f', patron: 'botones' }, sombrero: 'policia' },
      },
      planos: [
        { plato: 'banco', de: 0, camara: { ...camaras[0], empuje: 0 }, desenfoque: 0, actores: {
          conde: { en: 'conde', mira: 'izq', pose: 'ofrecer', expresion: 'risa', objeto: 'maletin' },
          chatarrero: { en: 'chatarrero', mira: 'der', pose: 'sostener', expresion: 'contento' } } },
        { plato: 'banco', de: 1, camara: { ...camaras[1], empuje: 0 }, desenfoque: 0, actores: {
          gendarme: { en: 'gendarme', mira: 'der', pose: 'cruzados', expresion: 'dormido' } } },
        { plato: 'banco', de: 2, camara: { ...camaras[2], empuje: 0 }, desenfoque: 0, actores: {
          chatarrero: { en: 'esconde', mira: 'izq', pose: 'taparse', expresion: 'llorando' } } },
        { plato: 'banco', de: 3, camara: { ...camaras[3], empuje: 0 }, desenfoque: 0, actores: {
          chatarrero: { en: 'esconde', mira: 'izq', pose: 'taparse', expresion: 'llorando' } } },
      ],
    },
  },
};
