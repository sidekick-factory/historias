// Plató «sdinet»: la oficina trampa de papeleo aburridísimo que inventa el astrónomo (plano 14).
// Pared turquesa, alfombra roja, suelo y muebles de madera. Cartel «SDInet / PROYECTO SECRETO» (id cartel_sdinet, con
// partes.pendulo) y cuatro pilas de carpetas «TOP SECRET» con id y base fija (pilas, pila1, pila2, pila3): en reposo están
// a su altura completa (hasta cerca del techo); el plano las encoge y las hace crecer con scale.y desde el suelo.
import { pieza, tex } from '../motor/src/motor.js';
import '../piezas/sdinet-pila.js';
import '../piezas/sdinet-cartel.js';

const ANCHO = 7, FONDO = 6, ALTO = 3.2;
const ZF = -FONDO / 2, XD = ANCHO / 2;
const TAB = 0.75;   // tablero del escritorio

// techo que sigue por delante de la sala: así las cámaras lejanas no ven el cielo por encima
const techoExt = () => pieza('techo_ext', (p) => { p.plano({ suelo: true, tam: [ANCHO + 0.5, 12], en: [0, ALTO + 0.01, FONDO / 2 + 6], gira: [180, 0, 0], color: '#f4ecd8', sombra: false }); }, { tinta: 'suelo' });
// suelo que sigue por delante de la sala (cámaras lejanas)
const sueloExt = () => pieza('suelo_ext', (p) => { p.plano({ suelo: true, tam: [ANCHO + 0.5, 12], en: [0, 0, FONDO / 2 + 6], textura: tex.tablones({ color: '#b5622c' }), sombra: false }); }, { tinta: 'suelo' });
const hojas = () => pieza('hojas', (p) => {
  p.caja({ tam: [0.3, 0.008, 0.22], en: [0, 0, 0], gira: [0, 20, 0], color: '#fffaf0' });
  p.caja({ tam: [0.3, 0.008, 0.22], en: [0.12, 0.008, 0.06], gira: [0, -25, 0], color: '#f4efe0' });
  p.caja({ tam: [0.3, 0.008, 0.22], en: [-0.1, 0.016, 0.1], gira: [0, 55, 0], color: '#fffaf0' });
});
const plafon = () => pieza('plafon', (p) => {
  p.caja({ tam: [1.2, 0.06, 0.34], en: [0, -0.06, 0], color: '#cfd6e6' });
  p.caja({ tam: [1.1, 0.02, 0.26], en: [0, -0.072, 0], color: '#fff6dc', emite: '#ffeec0', fuerza: 1.5, tinta: false });
}, { tinta: 'edificio' });
const viga = () => pieza('viga', (p) => { p.caja({ tam: [ANCHO, 0.24, 0.2], en: [0, -0.24, 0], color: '#6b3a1e' }); }, { tinta: 'edificio' });
const conducto = () => pieza('conducto', (p) => {
  p.caja({ tam: [ANCHO - 0.4, 0.3, 0.4], en: [0, -0.3, 0], color: '#f2c230' });
  for (let i = -2; i <= 2; i++) p.caja({ tam: [0.08, 0.34, 0.44], en: [i * 1.2, -0.32, 0], color: '#c58f10' });
}, { tinta: 'edificio' });

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 35, el: 48, color: [1.0, 0.72, 0.42], fuerza: 0.55 },
    ambiente: { cielo: [0.42, 0.4, 0.62], suelo: [0.3, 0.22, 0.4] },
    cielo: { arriba: '#e6d8bc', medio: '#efe2c8', horizonte: '#f4e9d2', estrellas: 0, halo: 0, tamDisco: 0 },
    nubes: { luz: '#efe2c8', sombra: '#e6d8bc' },
    grado: { saturacion: 1.25, contraste: 1.1, vineta: 0.24, resplandor: 0.7 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'enlucido', color: '#10b5b8' },
    suelo: { tipo: 'tablones', color: '#b5622c' },
    techo: '#f4ecd8',
    zocalo: { tipo: 'madera', color: '#8a4a22' }, zocaloAlto: 0.9,
    huecos: [
      { pared: 'fondo', x: 2.3, y: 0.95, ancho: 1.2, alto: 1.4 },
      { pared: 'izq', x: 1.5, y: 0, ancho: 0.92, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 36, base: -6, color: '#3a56c8', color2: '#6a86ee', semilla: 4 },
    { tipo: 'ciudad', distancia: 65, alto: 16, base: -3, color: '#2f46b0', color2: '#5470e0', semilla: 2 },
  ],
  marcas: {
    astro: [0.6, 0, 0.6],
    escritorio_sdi: [-0.8, 0, -2.0],
    pilas_m: [-2.5, 0, -1.5],
    cartel_m: [0.3, 2.45, ZF + 0.05],
    pila1_m: [-2.0, 0, -2.55],
    pila2_m: [-3.0, 0, -2.4],
    pila3_m: [2.9, 0, -1.6],
    centro: [-0.5, 0, -1.2],
  },
  piezas: [
    // pared del fondo
    ['sdinet_cartel', { en: [0.3, 1.98, ZF + 0.04], ancho: 1.9, id: 'cartel_sdinet' }],
    ['reloj_pared', { en: [2.4, 2.75, ZF + 0.012], radio: 0.24, hora: 4.9, anda: false }],
    ['ventana', { en: [2.3, 0.95, ZF - 0.125], ancho: 1.2, alto: 1.4, cortinas: '#e0342f' }],
    ['cuadro', { en: [-1.0, 2.35, ZF + 0.012], ancho: 0.8, alto: 0.6, tipo: 'retrato', marco: '#f2c230', semilla: 5 }],
    ['archivador', { en: [-1.0, 0, ZF + 0.32], color: '#e0342f' }],
    ['archivador', { en: [-0.5, 0, ZF + 0.32], color: '#f2c230' }],
    ['maceta', { en: [1.4, 0, ZF + 0.45], alto: 1.3, semilla: 4 }],
    ['cartel', { tipo: 'pared', texto: 'FORMULARIO 27-B', en: [-0.75, 1.55, ZF + 0.012], ancho: 0.95, altoCartel: 0.2, fondo: '#f2c230', colorTexto: '#2a1a2e' }],
    // escritorio del proyecto
    ['alfombra', { en: [0.2, 0.012, -0.9], ancho: 4.0, largo: 3.4, color: '#9c1030', borde: '#f2c230', motivo: '#c4203f' }],
    ['escritorio', { en: [-0.8, 0, -2.0], gira: 180, ancho: 1.4, fondo: 0.7, color: '#d98a3a', id: 'escritorio' }],
    ['silla_oficina', { en: [-0.8, 0, -2.65], color: '#2a6fdb', gira: 8 }],
    ['lampara_flexo', { en: [-1.3, TAB, -2.0], color: '#e0342f', luz: true, fuerza: 1.3, alcance: 3.2 }],
    ['libros', { en: [-0.45, TAB, -2.05], n: 4, semilla: 5 }],
    [hojas, { en: [-0.95, TAB, -1.85], escala: 0.9 }],
    ['planta', { en: [-0.2, TAB, -2.2], alto: 0.42, semilla: 3 }],
    ['papelera', { en: [0.2, 0, -2.0], semilla: 2, color: '#e0342f' }],
    // las pilas de carpetas (crecen desde el suelo)
    ['sdinet_pila', { en: [-2.5, 0, -1.5], alto: 3.0, semilla: 1, id: 'pilas' }],
    ['sdinet_pila', { en: [-2.0, 0, -2.55], alto: 2.5, ancho: 0.6, semilla: 2, id: 'pila1' }],
    ['sdinet_pila', { en: [-3.0, 0, -2.4], alto: 2.2, ancho: 0.6, semilla: 3, id: 'pila2' }],
    ['sdinet_pila', { en: [2.9, 0, -1.6], alto: 2.4, semilla: 4, id: 'pila3' }],
    // pared derecha
    ['estanteria', { en: [XD - 0.16, 0, -0.3], gira: -90, ancho: 1.1, alto: 2.0, semilla: 3 }],
    ['cartel', { tipo: 'pared', texto: 'TOP SECRET', en: [XD - 0.012, 2.55, 0.9], gira: -90, ancho: 1.2, altoCartel: 0.4, fondo: '#d11f1f', colorTexto: '#ffffff' }],
    ['cuadro', { en: [XD - 0.012, 1.9, 1.7], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'mapa', marco: '#f2c230', semilla: 2 }],
    ['lampara', { tipo: 'pie', en: [3.0, 0, 0.6], color: '#f2c230', fuerza: 1.4, alcance: 5 }],
    ['planta', { en: [3.05, 0, 2.0], alto: 1.2, semilla: 6 }],
    // pared izquierda
    ['puerta_oficina', { en: [-XD - 0.125, 0, 1.5], gira: 90, color: '#e0342f' }],
    ['cartel', { tipo: 'pared', texto: 'SALIDA', en: [-XD + 0.012, 2.6, 1.5], gira: 90, ancho: 0.6, altoCartel: 0.2, fondo: '#1f9d55', colorTexto: '#ffffff' }],
    ['archivador', { en: [-XD + 0.31, 0, 0.0], gira: 90, color: '#2a6fdb' }],
    ['pizarra', { pie: false, en: [-XD + 0.012, 0.9, -0.55], gira: 90, ancho: 0.9, alto: 0.7, texto: 'PAPELEO' }],
    ['caja', { en: [-3.1, 0, 2.3], tam: [0.6, 0.45, 0.5], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-3.08, 0.45, 2.28], tam: [0.5, 0.36, 0.4], tipo: 'madera', gira: -6 }],
    // primer término y medio
    ['sdinet_pila', { en: [-2.3, 0, 1.2], alto: 0.9, ancho: 0.6, semilla: 7, gira: 15 }],
    ['sdinet_pila', { en: [2.4, 0, 2.2], alto: 1.2, ancho: 0.6, semilla: 8, gira: -12 }],
    ['sdinet_pila', { en: [-1.1, 0, 2.7], alto: 0.5, ancho: 0.6, semilla: 9, gira: 20 }],
    ['caja', { en: [1.8, 0, 2.6], tam: [0.6, 0.5, 0.5], tipo: 'madera', gira: -20 }],
    ['caja', { en: [-1.9, 0, 2.2], tam: [0.5, 0.4, 0.45], tipo: 'carton', gira: 30 }],
    ['papelera', { en: [1.9, 0, 1.4], semilla: 3, color: '#2a6fdb' }],
    ['alfombra', { en: [1.5, 0.014, 1.5], ancho: 1.1, largo: 1.8, color: '#1148c9', borde: '#f2c230', motivo: '#3d6ee0', gira: 90 }],
    [hojas, { en: [0.2, 0.02, 1.8], gira: 30 }],
    [hojas, { en: [-0.9, 0.02, 0.9], gira: -40 }],
    [hojas, { en: [1.2, 0.02, 0.2], gira: 70 }],
    [hojas, { en: [-1.5, 0.02, 0.2], gira: 10 }],
    [hojas, { en: [0.0, 0.02, 2.6], gira: -60 }],
    [hojas, { en: [-2.4, 0.02, -0.4], gira: 100 }],
    // techo
    [techoExt, { en: [0, 0, 0] }],
    [sueloExt, { en: [0, 0, 0] }],
    [conducto, { en: [0, ALTO, ZF + 0.35] }],
    [viga, { en: [0, ALTO, -1.4] }],
    [viga, { en: [0, ALTO, -2.3] }],
    [plafon, { en: [1.0, ALTO, -0.6] }],
    [plafon, { en: [-1.0, ALTO, 1.0] }],
    ['lampara', { tipo: 'techo', en: [-1.2, ALTO, -0.2], alto: 0.7, color: '#e8a020', fuerza: 1.7, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [1.8, ALTO, -0.9], alto: 0.9, color: '#17a398', luz: false }],
    ['lampara', { tipo: 'techo', en: [2.2, ALTO, 1.6], alto: 0.5, color: '#e8a020', luz: false }],
  ],
  banco: {
    centro: [-0.4, 1.0, -1.2],
    amplitud: 7,
    figurantes: [[0.6, 0, 0.6], [-0.9, 0, -0.9]],
    camaras: [
      { a: 'cartel_sdinet', plano: 'medio', lado: 0 },                                   // plano 14: el cartel
      { a: ['figurante1', 'pilas'], plano: 'conjunto', lado: 0 },                         // plano 14 (p101): astro y pilas
      { pos: [0.4, 1.6, 5.4], mira: [-0.3, 1.5, -1.8], focal: 26 },                       // general
      { a: ['figurante1', 'pilas'], alto: 4.2, apunta: 0.5, lado: 0 },                    // conjunto más cerrado (sugerido)
      { a: 'figurante1', plano: 'medio', lado: -8 },
    ],
  },
};
