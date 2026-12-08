// Plató «campamento»: el campamento otomano delante de las murallas de tierra de Constantinopla. Planos 3 y 22 (día),
// 8 (noche) y 23 (atardecer).
// La muralla exterior (`muralla`, 120 m, alto 11, grueso 3) corre a lo largo de X con su cara en z = −12,5 (centro z = −14);
// el paseo de ronda está a y = 11,35 y sus almenas dejan huecos en x = 0, ±1,395, ±2,79… El portón (`porton`) está en el arco
// del centro (4,6 × 6,8 m), flanqueado por dos torres cuadradas (x = ±7). Detrás, la muralla interior (z = −26, alto 15)
// con sus torres, y la ciudad con su gran cúpula al fondo. Delante, el campamento: el ejército formado (`tropa`), la tienda
// del sultán con su brasero a la izquierda y el cañón gigante a la derecha.
import '../piezas/campamento-cupula.js';
import '../piezas/campamento-franjas.js';

const ZM = -14;           // eje de la muralla exterior
const CARA = ZM + 1.5;    // su cara delantera
const RONDA = 11.35;      // el suelo del paseo de ronda (alto 11 + 0,35 del remate)
const ZR = ZM + 0.7;      // donde están los defensores: pegados a las almenas de delante

const TORRE = { cuadrada: true, conTejado: false, radio: 3, alto: 16, ventanas: 2, color: '#c9bfae' };
const TORRE_IN = { cuadrada: true, conTejado: false, radio: 3.2, alto: 24, ventanas: 3, color: '#d3c7b2' };
const PIEDRA = '#c9bfae';

export default {
  luz: { base: 'dia', sol: { az: 38, el: 30 } },
  cielo: { nubes: 12 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'colinas', distancia: 360, alto: 60, base: -2, color: '#8fa9d6', semilla: 3, bruma: 0.5 },
    { tipo: 'ciudad', distancia: 190, alto: 46, base: -1, semilla: 5, bruma: 0.3, luces: true, encendidas: 0.35 },
  ],
  marcas: {
    sultan: [0, 0, 3],
    tropa: [0, 0, -6.2],
    sultan_noche: [-5.1, 0, 7.4],
    paso_obreros: [-10.5, 0, 5.4],
    paso_obreros_fin: [1, 0, 5.4],
    almena1: [-2.79, RONDA, ZR],
    almena2: [1.395, RONDA, ZR],
    almena_salida: [6.6, RONDA, ZR],
    boca_canon: [6.15, 2.07, -3.4],
    impacto: [2.6, 6.5, CARA + 0.3],
    porton_frente: [0, 0.2, CARA + 0.8],
    tienda: [-7, 0, 1.5],
  },
  piezas: [
    // ── la muralla exterior, con su portón y sus torres ──
    ['muralla', { en: [0, 0, ZM], largo: 120, alto: 11, grosor: 3, color: PIEDRA, puerta: true, anchoPuerta: 4.6, altoPuerta: 6.8, escudo: '#7b2d8e', id: 'muralla' }],
    ['puerta', { en: [0, 0, ZM], ancho: 4.6, alto: 6.8, grosor: 0.22, color: '#8a5a33', id: 'porton' }],
    ['campamento-franjas', { en: [0, 0, CARA], largo: 120, alturas: [1.8, 3.8, 8.2], hueco: 6, altoHueco: 8.7 }],
    ['torre', { en: [-7, 0, ZM + 0.5], ...TORRE, bandera: '#7b2d8e', id: 'torre_izq' }],
    ['torre', { en: [7, 0, ZM + 0.5], ...TORRE, bandera: '#7b2d8e', id: 'torre_der' }],
    ['torre', { en: [-20, 0, ZM + 0.5], ...TORRE }],
    ['torre', { en: [20, 0, ZM + 0.5], ...TORRE }],
    ['torre', { en: [-34, 0, ZM + 0.5], ...TORRE, bandera: '#7b2d8e' }],
    ['torre', { en: [34, 0, ZM + 0.5], ...TORRE }],
    ['torre', { en: [-50, 0, ZM + 0.5], ...TORRE }],
    ['torre', { en: [50, 0, ZM + 0.5], ...TORRE }],
    ...[-50, -34, -20, -7, 7, 20, 34, 50].map((x) => ['campamento-franjas', { en: [x, 0, ZM + 3.5], largo: 6.02, alturas: [1.8, 3.8, 8.2, 12.4] }]),
    // estandartes bizantinos colgados de las torres del portón
    ['estandarte', { en: [-7, 14.6, ZM + 3.52], ancho: 2.6, alto: 5, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['estandarte', { en: [7, 14.6, ZM + 3.52], ancho: 2.6, alto: 5, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['estandarte', { en: [-20, 14.6, ZM + 3.52], ancho: 2.2, alto: 4.4, color: '#f2c230', color2: '#7b2d8e', emblema: 'corona' }],
    ['estandarte', { en: [20, 14.6, ZM + 3.52], ancho: 2.2, alto: 4.4, color: '#f2c230', color2: '#7b2d8e', emblema: 'corona' }],
    // antorchas en la cara de la muralla (luz de noche)
    ['antorcha', { en: [-3.4, 4.2, CARA + 0.01], fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [3.4, 4.2, CARA + 0.01], fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [-13.5, 4.2, CARA + 0.01], fuerza: 2, alcance: 7 }],
    ['antorcha', { en: [13.5, 4.2, CARA + 0.01], fuerza: 2, alcance: 7 }],
    // escalas de asalto contra la muralla
    ['escala_asalto', { en: [-12, 0, CARA], alto: 11.3, inclinacion: 14 }],
    ['escala_asalto', { en: [14.5, 0, CARA], alto: 11.3, inclinacion: 14 }],
    ['escala_asalto', { en: [-25.5, 0, CARA], alto: 11.3, inclinacion: 14 }],
    // escombros al pie del muro
    ['roca', { fila: { desde: [-30, 0, CARA + 1.2], hasta: [30, 0, CARA + 1.4], n: 9 }, tam: 1.1, color: '#a8a0b0', semilla: 4 }],

    // ── la muralla interior, más alta, y la ciudad ──
    ['muralla', { en: [0, 0, -26], largo: 130, alto: 15, grosor: 3, color: '#d3c7b2', puerta: true, anchoPuerta: 4.6, altoPuerta: 6.8, escudo: '#7b2d8e', adornos: true }],
    ['torre', { en: [-13.5, 0, -25.5], ...TORRE_IN, bandera: '#7b2d8e' }],
    ['torre', { en: [13.5, 0, -25.5], ...TORRE_IN, bandera: '#f2c230' }],
    ['torre', { en: [-27, 0, -25.5], ...TORRE_IN }],
    ['torre', { en: [27, 0, -25.5], ...TORRE_IN, bandera: '#7b2d8e' }],
    ['torre', { en: [-42, 0, -25.5], ...TORRE_IN }],
    ['torre', { en: [42, 0, -25.5], ...TORRE_IN }],
    ['casa', { dispersa: { n: 9, zona: [-16, -46, 16, -32], semilla: 7, separa: 7, escala: [1.2, 1.6] }, tejado: '#c8573a', color: '#f2e4c6' }],
    ['campamento-cupula', { en: [12, -9, -92], escala: 2.2, id: 'cupula' }],

    // ── el campamento: camino al portón y explanada ──
    ['camino', { en: [0, 0.01, 0], largo: 26, ancho: 5.5, textura: 'tierra', color: '#c99a5e' }],
    ['camino', { en: [0, 0.012, CARA + 3.2], gira: 90, largo: 110, ancho: 5, textura: 'tierra', color: '#c99a5e' }],

    // la tienda del sultán, su brasero, alfombra y estandartes
    ['tienda', { en: [-7, 0, 1.5], radio: 3, alto: 5.6, color: '#fff3d6', color2: '#1f8a70', id: 'tienda_sultan' }],
    ['alfombra', { en: [-7, 0.015, 5.9], ancho: 2.2, largo: 2.6, color: '#2456c8', borde: '#f2c230', motivo: '#1a3a8a' }],
    ['brasero', { en: [-4.25, 0, 6.95], fuerza: 2.6, alcance: 9, id: 'brasero' }],
    ['estandarte', { en: [-10.6, 0, 4.4], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [-3.4, 0, 4.4], mastil: true, color: '#1f8a70', color2: '#f2c230', emblema: 'sol' }],
    ['cofre', { en: [-9.2, 0, 5.2], tesoro: true, abierto: 50, gira: 20 }],
    ['jarra', { en: [-8.6, 0, 6.6], tipo: 'anfora' }],

    // tiendas de rayas
    ['tienda', { en: [-13.5, 0, -2], radio: 2, alto: 3.6, color2: '#c0392b' }],
    ['tienda', { en: [-18.5, 0, 2.5], radio: 2.2, alto: 3.8, color2: '#2456c8' }],
    ['tienda', { en: [-15, 0, 8.5], radio: 1.8, alto: 3.3, color2: '#c0392b' }],
    ['tienda', { en: [-21, 0, -5.5], radio: 2.1, alto: 3.6, color2: '#7b2d8e' }],
    ['tienda', { en: [-24, 0, 6], radio: 2, alto: 3.5, color2: '#c0392b' }],
    ['tienda', { en: [13.5, 0, 1.5], radio: 2.1, alto: 3.7, color2: '#2456c8' }],
    ['tienda', { en: [18.5, 0, -4], radio: 2.2, alto: 3.8, color2: '#c0392b' }],
    ['tienda', { en: [17.5, 0, 7.5], radio: 1.9, alto: 3.4, color2: '#1f8a70' }],
    ['tienda', { en: [23.5, 0, 2], radio: 2, alto: 3.6, color2: '#c0392b' }],
    ['tienda', { en: [12, 0, 11], radio: 1.7, alto: 3.2, color2: '#c0392b' }],

    // el cañón gigante apuntando a la muralla, con pólvora y balas
    ['canon', { en: [7, 0, -1], escala: 2.2, gira: 110, id: 'canon' }],
    ['barril', { en: [10.2, 0, 2.4] }],
    ['barril', { en: [11, 0, 3.2], alto: 0.9, gira: 30 }],
    ['barril', { en: [10.5, 1, 2.6], alto: 0.8 }],
    ['caja', { en: [3.6, 0, 1.8], tam: 0.8, gira: 15 }],
    ['saco', { en: [4.4, 0, 2.6] }],

    // máquinas y pertrechos
    ['catapulta', { en: [-17, 0, -10], gira: 90, escala: 1.2, cargada: true }],
    ['armero', { en: [11.5, 0, -6.5], color2: '#c0392b', color3: '#f2c230' }],
    ['carro', { en: [-12, 0, 11.5], carga: 'sacos', gira: 20 }],
    ['fardo', { en: [-10.2, 0, 9.5], n: 4 }],
    ['estandarte', { en: [-6.2, 0, -2.6], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [6.4, 0, -6.2], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],

    // fuego del campamento: hoguera y antorchas de pie
    ['hoguera', { en: [15.5, 0, 4.5], fuerza: 2.4, alcance: 9 }],
    ['antorcha', { en: [-11.2, 0, 3.6], pie: true, fuerza: 2, alcance: 7 }],
    ['antorcha', { en: [-1.9, 0, 4.2], pie: true, fuerza: 2, alcance: 7 }],

    // primer término
    ['roca', { en: [-2.6, 0, 11.5], tam: 0.9, semilla: 3, musgo: true }],
    ['roca', { en: [5.5, 0, 9.5], tam: 1.2, semilla: 6 }],
    ['hierba', { fila: { desde: [-9, 0, 12.5], hasta: [9, 0, 12.8], n: 7 }, alto: 0.6, semilla: 2 }],
    ['barril', { en: [2.8, 0, 9.8], alto: 0.9, gira: 40 }],
    ['saco', { en: [-1.4, 0, 9.6], tumbado: true }],
  ],
  multitudes: {
    ejercito: {
      tipo: 'formacion', en: 'tropa', filas: 4, columnas: 10, separa: [1.05, 1.1], accion: 'quieto', variantes: 6, semilla: 4,
      base: { ropa: { color: '#c0392b', color2: '#f2c230', patron: 'franjas' }, sombrero: 'turbante',
        variantes: { sombreros: ['turbante', 'casco'], colores: ['#c0392b', '#d63b3b', '#a83232'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, -4],
    figurantes: [[0, 0, 3], [-2.79, RONDA, ZR]],
    camaras: [
      // 3: general a la muralla, con el ejército y el campamento
      { pos: [9, 5, 21], mira: [-1, 6.5, -12], focal: 24 },
      // 3 (p16): americano del sultán con el ejército detrás
      { a: 'sultan', plano: 'americano', lado: 10, altura: 4, focal: 40 },
      // 8: primer plano y medio del sultán de noche junto al brasero
      { a: 'sultan_noche', plano: 'primer', lado: -10, focal: 50 },
      { a: 'sultan_noche', plano: 'medio', lado: -15, altura: 3, focal: 35 },
      // 22: conjunto desde abajo a la muralla, el sultán en primer término
      { pos: [0.9, 0.35, 5.2], mira: [-1.5, 9.2, -13.3], focal: 24 },
      // 23: general al portón
      { a: 'porton', alto: 24, apunta: 0.3, lado: 8, altura: 8, focal: 30 },
    ],
  },
};
