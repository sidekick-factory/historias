// cafe — café de Nueva York, EE. UU., 1849: sala de madera oscura y papel verde botella, mesa redonda con mantel, dos tazas y una vela.
import '../piezas/cafe-taza.js';
import '../piezas/cafe-cafetera.js';
import '../piezas/cafe-botellero.js';
import '../piezas/cafe-perchero.js';
import '../piezas/cafe-periodico.js';
import '../piezas/cafe-viga.js';
import '../piezas/cafe-escupidera.js';

const W = 5.6, D = 6, H = 3.2, ZP = -D / 2;      // pared del fondo en z = -3
const ZW = ZP + 0.05;                            // lo colgado de la pared (por delante del zócalo)

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 20, el: 58, color: [1.0, 0.8, 0.55], fuerza: 0.7 },
    ambiente: { cielo: [0.52, 0.38, 0.38], suelo: [0.32, 0.22, 0.28] },
    cielo: { arriba: '#241a4a', medio: '#7a3f6a', horizonte: '#f59a55', disco: '#ffd9a0', tamDisco: 1.5, halo: 0.4, estrellas: 0 },
    niebla: { color: '#e0905a', cerca: 30, lejos: 260 },
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: W, fondo: D, alto: H,
    pared: { tipo: 'papel', color: '#1f6a49' },
    suelo: { tipo: 'tablones', color: '#7a4a28' },
    techo: { tipo: 'madera', color: '#4a2a16' },
    zocalo: { tipo: 'madera', color: '#5a3118' }, zocaloAlto: 0.95,
    huecos: [{ pared: 'fondo', x: 0.0, y: 0.95, ancho: 0.95, alto: 1.4 }],
  },
  fondos: [{ tipo: 'pueblo', distancia: 30, alto: 9, base: 0, color: '#5a3a55', color2: '#7a4a5f', luces: true, encendidas: 0.6, bruma: 0.3 }],
  marcas: {
    amigo: [-0.7, 0, 0], senor: [0.7, 0, 0.1],
    mesa: [0, 0.75, 0.4], taza_amigo: [-0.22, 0.75, 0.52], taza_senor: [0.22, 0.75, 0.46], vela: [0, 0.75, 0.3],
  },
  piezas: [
    // --- la mesa del trato ---
    ['alfombra', { en: [0, 0.015, 0.3], redonda: true, ancho: 2.3, color: '#7a1a2c', borde: '#d9a62c', motivo: '#4f0f1c' }],
    ['mesa_simple', { id: 'mesa', en: [0, 0, 0.4], redonda: true, ancho: 0.9, mantel: '#f6efdc', color: '#7a4a28' }],
    ['cafe_taza', { id: 'taza_amigo', en: [-0.22, 0.75, 0.52], escala: 1.5, gira: 20 }],
    ['cafe_taza', { id: 'taza_senor', en: [0.22, 0.75, 0.46], escala: 1.5, gira: -15 }],
    ['candelabro', { id: 'vela_mesa', en: [0, 0.75, 0.28], palmatoria: true, luz: true, fuerza: 1.5, alcance: 4 }],
    ['cafe_periodico', { colgado: false, en: [0.02, 0.75, 0.66], escala: 1.1 }],
    ['silla', { id: 'silla_amigo', en: [-0.98, 0, -0.55], gira: 28, color: '#6b3a1e', cojin: '#a3202f' }],
    ['silla', { id: 'silla_senor', en: [0.98, 0, -0.5], gira: -28, color: '#6b3a1e', cojin: '#a3202f' }],
    ['lampara', { tipo: 'techo', en: [0, H, 0.2], alto: 0.75, color: '#b8841c', luz: true, fuerza: 1.5, alcance: 7 }],

    // --- la pared del fondo ---
    ['cafe_botellero', { id: 'botellero', en: [-1.25, 0, ZW], ancho: 1.3, alto: 2.1, semilla: 3 }],
    ['cartel', { tipo: 'pared', en: [-1.25, 2.62, ZW + 0.01], texto: 'COFFEE HOUSE', ancho: 1.4, altoCartel: 0.34, fondo: '#2a1a12', colorTexto: '#f2c230' }],
    ['cuadro', { id: 'cuadro', en: [1.3, 2.55, ZW + 0.01], tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#d9a62c', semilla: 4 }],
    ['estante', { en: [1.75, 1.3, ZW], ancho: 0.8, lleno: true, semilla: 2 }],
    ['vela', { en: [1.95, 1.32, ZW + 0.14], luz: true, fuerza: 0.9, alcance: 3.5 }],
    ['ventana', { id: 'ventana', en: [0.0, 0.95, ZP - 0.125], ancho: 0.95, alto: 1.4, marco: '#5a3118', cortinas: '#a3202f' }],
    ['reloj_pared', { en: [0.0, 2.78, ZW + 0.01], radio: 0.27, hora: 8.5, anda: false, marco: '#5a3118' }],

    // --- el café detrás: mesas, perchero, plantas ---
    ['mesa_simple', { en: [-1.5, 0, -1.7], redonda: true, ancho: 0.85, mantel: '#d9e6f0', color: '#7a4a28' }],
    ['silla', { en: [-1.95, 0, -1.7], gira: 80, color: '#6b3a1e' }],
    ['silla', { en: [-1.05, 0, -1.9], gira: -60, color: '#6b3a1e', cojin: '#2a57c9' }],
    ['cafe_taza', { en: [-1.4, 0.75, -1.62], escala: 1.4, gira: 40 }],
    ['vela', { en: [-1.6, 0.75, -1.8], luz: false }],
    ['mesa_simple', { en: [1.55, 0, -1.9], redonda: true, ancho: 0.85, mantel: '#f2c9c9', color: '#7a4a28' }],
    ['silla', { en: [1.1, 0, -1.7], gira: 70, color: '#6b3a1e', cojin: '#2f8a4a' }],
    ['cafe_cafetera', { en: [1.5, 0.75, -1.9], escala: 1.2 }],
    ['cafe_taza', { en: [1.8, 0.75, -1.8], escala: 1.4, gira: -30 }],
    ['cafe_perchero', { en: [2.3, 0, -2.6], gira: -10 }],
    ['maceta', { en: [-2.3, 0, -2.5], alto: 1.2, color: '#3f9a4c' }],
    ['maceta', { en: [0.35, 0, -2.6], alto: 0.9, color: '#4aa14a', tiesto: '#a3431f', semilla: 3 }],
    ['barril', { en: [-0.3, 0, -2.55], alto: 0.9 }],
    ['jarra', { en: [-0.3, 0.9, -2.55], tipo: 'copa' }],

    // --- vigas del techo ---
    ['cafe_viga', { en: [0, H, -0.6] }],
    ['cafe_viga', { en: [0, H, -1.9] }],

    ['cafe_escupidera', { en: [-0.45, 0, 1.0] }],
    // --- primer término: una silla retirada y una mesita ---
    ['silla', { en: [-0.95, 0, 1.15], gira: 75, color: '#6b3a1e', cojin: '#2a57c9' }],
    ['maceta', { en: [1.45, 0, 1.2], alto: 1.0, color: '#3f9a4c' }],
  ],
  banco: {
    centro: [0, 0.9, 0], amplitud: 5,
    figurantes: [[-0.7, 0, 0], [0.7, 0, 0.1]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'americano', focal: 35 },
      { a: 'figurante2', plano: 'primer', focal: 35 },
      { a: [0, 1.1, 0.2], alto: 6.5, apunta: 0.5, lado: 22, altura: 8, focal: 30 },
    ],
  },
};
