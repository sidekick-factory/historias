// Plató «oficina»: la oficina del proyecto militar falso «SDINET», de noche, con luz de lámpara. Torres de carpetas
// «SDINET»/«TOP SECRET» casi hasta el techo, cartel de pared, la mesa de una secretaria que no existe (silla vacía que se
// mece, placa «SECRETARY», taza humeante, maceta, lámpara encendida) y la puerta con ranura de buzón.
// Partido de la biblioteca (plato-oficina-e3a2865f2e.js): sala, ventana, cartel y mesa; todo lo demás es nuevo.
//
// LA CARTA (`id: 'carta'`, pieza `oficina_carta`, sobre de pie de 0,5 x 0,3 m centrado en su origen): en reposo está
// ESCONDIDA (no ha llegado). Un plano la saca con `lleva(piezas.carta, punto, { camara, gira })` de ayudas.js
// (la pone visible y de cara a la cámara). Sobre la mesa tumbada: gira [-90, 0, 0] y punto = marca `carta` (y = 0,78).
// Para que esté a la vista en reposo, pon CARTA_EN_REPOSO = true.
import { pieza } from '../motor/src/motor.js';
import '../piezas/oficina-carpetas.js';
import '../piezas/oficina-carta.js';
import '../piezas/oficina-placa.js';
import '../piezas/oficina-taza.js';
import '../piezas/oficina-silla.js';
import '../piezas/oficina-ranura.js';
import '../piezas/oficina-luna.js';
import '../piezas/oficina-rayo.js';

const CARTA_EN_REPOSO = false;
const RAYO_EN_REPOSO = false;      // true = el rayo de sol está visible de entrada (para probarlo en el banco)
const ANCHO = 6, FONDO = 6, ALTO = 3.2;
const ZF = -FONDO / 2;          // cara interior de la pared del fondo
const XD = ANCHO / 2;           // cara interior de la pared derecha
const TAB = 0.75;               // tablero de la mesa de la secretaria

// hojas sueltas por el suelo y el tablero (da vida y rompe las rectas)
const hojas = () => pieza('hojas', (p) => {
  p.caja({ tam: [0.3, 0.008, 0.22], en: [0, 0, 0], gira: [0, 20, 0], color: '#fffaf0' });
  p.caja({ tam: [0.3, 0.008, 0.22], en: [0.12, 0.008, 0.06], gira: [0, -25, 0], color: '#f4efe0' });
  p.caja({ tam: [0.3, 0.008, 0.22], en: [-0.1, 0.016, 0.1], gira: [0, 55, 0], color: '#fffaf0' });
});

// plafón fluorescente del techo (solo emisivo: sin luz puntual, el plató ya lleva las suyas)
const plafon = () => pieza('plafon', (p) => {
  p.caja({ tam: [1.2, 0.06, 0.34], en: [0, -0.06, 0], color: '#cfd6e6' });
  p.caja({ tam: [1.1, 0.02, 0.26], en: [0, -0.072, 0], color: '#fff6dc', emite: '#ffeec0', fuerza: 1.6, tinta: false });
}, { tinta: 'edificio' });

// conducto de ventilación a lo largo de X
const conducto = () => pieza('conducto', (p) => {
  p.caja({ tam: [5.6, 0.3, 0.4], en: [0, -0.3, 0], color: '#9aa6c0' });
  for (let i = -2; i <= 2; i++) p.caja({ tam: [0.08, 0.34, 0.44], en: [i * 1.0, -0.32, 0], color: '#6f7a96' });
}, { tinta: 'edificio' });

// viga de techo de madera a lo ancho (rompe el plano liso del techo)
const viga = () => pieza('viga', (p) => {
  p.caja({ tam: [6, 0.24, 0.2], en: [0, -0.24, 0], color: '#6b3a1e' });
}, { tinta: 'edificio' });

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 20, el: 52, color: [1.0, 0.66, 0.4], fuerza: 0.42 },
    ambiente: { cielo: [0.3, 0.26, 0.5], suelo: [0.2, 0.15, 0.32] },
    cielo: { arriba: '#0a1240', medio: '#18287a', horizonte: '#3a4cb0', disco: '#f3f1ff', tamDisco: 2.6, halo: 0.5, estrellas: 1 },
    niebla: { color: '#1c2a7e', cerca: 40, lejos: 300 },
    nubes: { luz: '#5f6fc4', sombra: '#2c3582' },
    fondo: { tinte: '#4a57b8', bruma: 0.3 },
    grado: { saturacion: 1.22, contraste: 1.1, vineta: 0.3, resplandor: 0.9 },
  },
  cielo: { nubes: 3 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'enlucido', color: '#1f8aa0' },
    suelo: { tipo: 'tablones', color: '#8a4a26' },
    techo: '#2a3f7a',
    zocalo: { tipo: 'madera', color: '#7a4020' }, zocaloAlto: 0.95,
    huecos: [
      { pared: 'fondo', x: 1.95, y: 1.0, ancho: 1.3, alto: 1.5 },
      { pared: 'der', x: 0.4, y: 0, ancho: 0.92, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 36, base: -6, color: '#243496', color2: '#3a4ac0', luces: true, encendidas: 0.6, semilla: 4 },
    { tipo: 'ciudad', distancia: 65, alto: 16, base: -3, color: '#1a2670', color2: '#2c3aa8', luces: true, encendidas: 0.5, semilla: 2 },
  ],
  marcas: {
    escritorio: [0, 0, -1.8],
    silla: [1.0, 0, -2.3],               // sacada de la mesa, a su derecha (a la vista entera)
    cliff: [-1.6, 0, -0.6],
    carpetas_pila: [-2.3, 0, -1.4],
    puerta: [2.95, 0, 0.4],              // en la pared derecha (x = 3), la hoja mira a -X
    ranura: [2.9, 0.3, 0.4],             // la boca del buzón: de aquí sale la carta
    carta: [0.2, 0.8, -1.8],             // sobre la mesa, delante de la silla
    carta_suelo: [2.0, 0.03, 0.45],      // tramo de suelo que recorre la carta hacia la mesa (opcional)
    ventana: [1.95, 1.75, ZF],
    centro: [0, 0, -1.2],
  },
  piezas: [
    // pared del fondo: cartel, reloj, ventana
    ['cartel', { tipo: 'pared', texto: 'SDInet', en: [-0.6, 2.5, ZF + 0.012], ancho: 2.6, altoCartel: 0.78, fondo: '#1d3a8a', colorTexto: '#ffffff', borde: '#ffd23f', id: 'cartel_sdinet' }],
    ['cartel', { tipo: 'pared', texto: 'DEFENSE PROJECT', en: [-0.6, 1.95, ZF + 0.012], ancho: 2.6, altoCartel: 0.24, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['reloj_pared', { en: [1.05, 2.75, ZF + 0.012], radio: 0.2, hora: 11.5, anda: false }],
    ['ventana', { en: [1.95, 1.0, ZF - 0.125], ancho: 1.3, alto: 1.5, cortinas: '#d6402f' }],
    ['oficina_luna', { en: [1.95, 1.9, ZF + 0.7], fuerza: 0.8, alcance: 4 }],
    // las torres de carpetas
    ['oficina_carpetas', { en: [-2.3, 0, -1.4], alto: 3.0, semilla: 1, id: 'carpetas' }],
    ['oficina_carpetas', { en: [-2.72, 0, -2.45], alto: 2.5, semilla: 2, sellos: false, gira: 4 }],
    ['oficina_carpetas', { en: [-2.0, 0, -2.55], alto: 1.7, semilla: 3, gira: -5 }],
    ['oficina_carpetas', { en: [-1.35, 0, -2.6], alto: 1.1, semilla: 5, sellos: false, gira: 8 }],
    ['oficina_carpetas', { en: [-2.7, 0, -0.35], alto: 1.0, semilla: 4, sellos: false, gira: -10 }],
    ['caja', { en: [-2.5, 0, 0.7], tam: [0.6, 0.42, 0.45], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-2.48, 0.42, 0.68], tam: [0.5, 0.36, 0.4], tipo: 'carton', gira: -6 }],
    [hojas, { en: [-1.0, 0.02, -0.05] }],
    [hojas, { en: [-2.0, 0.02, -0.7] }],
    // la mesa de la secretaria que no existe
    ['alfombra', { en: [-0.2, 0.012, -1.15], ancho: 4.0, largo: 2.8, color: '#8f1f3c', borde: '#f2c230', motivo: '#b32a50' }],
    ['escritorio', { en: [0, 0, -1.8], gira: 180, ancho: 1.6, fondo: 0.8, color: '#c47a3a', id: 'escritorio' }],
    ['oficina_silla', { en: [1.0, 0, -2.3], id: 'silla' }],
    ['oficina_placa', { en: [-0.22, TAB, -1.52], id: 'placa' }],
    ['lampara', { tipo: 'mesa', en: [-0.55, TAB, -2.0], color: '#2f9d5a', fuerza: 1.3, alcance: 4.5 }],
    ['oficina_taza', { en: [0.58, TAB, -1.68] }],
    ['planta', { en: [0.62, TAB, -2.05], alto: 0.48, semilla: 4 }],
    ['libros', { en: [0.3, TAB, -2.1], n: 3, semilla: 5 }],
    [hojas, { en: [0.62, TAB, -1.45], escala: 0.8 }],
    ['papelera', { en: [-0.75, 0, -1.6], semilla: 2 }],
    ['oficina_carta', { en: [0.2, 0.77, -1.8], gira: [-90, 0, 0], id: 'carta' }],
    ['oficina_rayo', { en: [1.95, 0, ZF + 0.02], id: 'rayo_sol' }],
    // pared del fondo, a la derecha
    ['archivador', { en: [0.35, 0, ZF + 0.31], color: '#d6402f' }],
    ['planta', { en: [0.35, 1.32, ZF + 0.32], alto: 0.55, semilla: 3 }],
    ['maceta', { en: [2.65, 0, ZF + 0.45], alto: 1.5, semilla: 4 }],
    ['caja', { en: [1.5, 0, ZF + 0.35], tam: [0.5, 0.35, 0.4], tipo: 'madera', gira: -8 }],
    ['caja', { en: [1.55, 0.35, ZF + 0.35], tam: [0.4, 0.3, 0.35], tipo: 'carton', gira: 10 }],
    // pared derecha: puerta con ranura de buzón
    ['puerta_oficina', { en: [XD + 0.125, 0, 0.4], gira: -90, color: '#c0392b' }],
    ['oficina_ranura', { en: [3.098, 0.3, 0.4], gira: -90 }],
    ['cartel', { tipo: 'pared', texto: 'SECRETARY\nOFFICE', en: [XD - 0.012, 2.35, 0.4], gira: -90, ancho: 0.8, altoCartel: 0.34, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['cuadro', { en: [XD - 0.012, 1.9, -1.8], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'retrato', marco: '#f2c230', semilla: 3 }],
    ['lampara', { tipo: 'pie', en: [2.55, 0, -1.0], color: '#e8a020', fuerza: 1.5, alcance: 5.5 }],
    ['planta', { en: [2.6, 0, 1.7], alto: 1.2, semilla: 6 }],
    // primer término: cajas, hojas, cubo
    ['caja', { en: [-2.3, 0, 2.1], tam: [0.7, 0.5, 0.5], tipo: 'madera', gira: 15 }],
    ['caja', { en: [-2.2, 0.5, 2.05], tam: [0.5, 0.36, 0.4], tipo: 'carton', gira: -12 }],
    ['caja', { en: [-1.5, 0, 2.5], tam: [0.5, 0.4, 0.45], tipo: 'carton', gira: 30 }],
    ['oficina_carpetas', { en: [2.35, 0, 2.3], alto: 0.9, semilla: 8, gira: -10 }],
    ['oficina_carpetas', { en: [-0.9, 0, 2.6], alto: 0.45, semilla: 9, gira: 25 }],
    ['papelera', { en: [1.4, 0, 2.2], semilla: 3 }],
    [hojas, { en: [0.3, 0.02, 1.8], gira: 30 }],
    [hojas, { en: [-0.8, 0.02, 1.1], gira: -40 }],
    [hojas, { en: [1.1, 0.02, 1.1], gira: 70 }],
    [hojas, { en: [1.7, 0.02, 2.0], gira: 10 }],
    ['alfombra', { en: [1.4, 0.014, 1.6], ancho: 1.3, largo: 2.2, color: '#243d9a', borde: '#f2c230', motivo: '#3d63c9', gira: 90 }],
    ['caja', { en: [2.5, 0, 2.7], tam: [0.6, 0.5, 0.5], tipo: 'madera', gira: -20 }],
    ['caja', { en: [-0.4, 0, 2.85], tam: [0.45, 0.35, 0.4], tipo: 'carton', gira: 8 }],
    [hojas, { en: [-1.9, 0.02, 1.6], gira: 15 }],
    [hojas, { en: [0.5, 0.02, 2.5], gira: -60 }],
    [hojas, { en: [2.0, 0.02, 1.0], gira: 100 }],
    // pared izquierda
    ['estanteria', { en: [-2.84, 0, 1.4], gira: 90, ancho: 1.1, alto: 1.9, semilla: 3 }],
    ['cuadro', { en: [-2.985, 1.85, -0.5], gira: 90, ancho: 0.95, alto: 0.7, tipo: 'mapa', marco: '#f2c230', semilla: 2 }],
    // techo
    [conducto, { en: [0, ALTO, ZF + 0.35] }],
    [viga, { en: [0, ALTO, -1.7] }],
    [viga, { en: [0, ALTO, 0.0] }],
    [viga, { en: [0, ALTO, 1.6] }],
    [viga, { en: [0, ALTO, 2.9] }],
    ['lampara', { tipo: 'techo', en: [1.2, ALTO, 1.4], alto: 0.5, color: '#e8a020', luz: false }],
    ['lampara', { tipo: 'techo', en: [-1.0, ALTO, 2.3], alto: 0.9, color: '#e8a020', luz: false }],
    [plafon, { en: [1.2, ALTO, -0.6] }],
    [plafon, { en: [-0.2, ALTO, 1.0] }],
    ['cartel', { tipo: 'pared', texto: 'SALIDA', en: [XD - 0.012, 2.7, 1.5], gira: -90, ancho: 0.6, altoCartel: 0.2, fondo: '#1f9d55', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', texto: 'NO ENTRAR', en: [-2.985, 2.5, 1.4], gira: 90, ancho: 0.7, altoCartel: 0.22, fondo: '#d42222', colorTexto: '#ffffff' }],
    ['pizarra', { pie: false, en: [-2.97, 0.9, -1.1], gira: 90, ancho: 1.1, alto: 0.8, texto: 'SDInet' }],
    ['lampara', { tipo: 'techo', en: [-1.4, ALTO, -0.8], alto: 0.7, color: '#e8a020', fuerza: 1.6, alcance: 6.5 }],
  ],
  montar(plato) {
    if (!CARTA_EN_REPOSO) { plato.piezas.carta.visible = false; plato.reposo(plato.piezas.carta); }   // el reposo se apunta después de montar
    if (!RAYO_EN_REPOSO) { plato.piezas.rayo_sol.visible = false; plato.reposo(plato.piezas.rayo_sol); }
  },
  banco: {
    centro: [0, 0, -1.3],
    amplitud: 6,
    figurantes: [[-1.6, 0, -0.6], [1.0, 0, 1.4]],
    camaras: [
      { pos: [0.5, 1.6, 5.2], mira: [0, 1.5, -1.8], focal: 26 },                        // planos 18 y 25: general
      { a: 'figurante1', plano: 'medio', lado: -10 },                                    // plano 18: astro y la torre
      { a: 'carpetas', plano: 'detalle', lado: -10 },                                    // plano 19: carpetas
      { a: 'placa', plano: 'detalle', lado: 0 },                                                  // plano 19: placa y taza
      { pos: [1.9, 0.55, 0.95], mira: [3.05, 0.3, 0.4], focal: 35 },                                                 // plano 23: la ranura
      { pos: [0.7, 1.5, 0.2], mira: [0.2, 0.8, -1.8], focal: 40 },                                                 // plano 23: la carta sobre la mesa
      { a: 'figurante1', plano: 'primer', lado: -8 },
      { a: 'silla', plano: 'entero', lado: -10 },                                        // plano 19/25: la silla vacía
    ],
  },
};
