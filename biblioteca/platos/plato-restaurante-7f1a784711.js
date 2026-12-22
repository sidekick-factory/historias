// Plató «restaurante»: un restaurante elegante de langostas, Nueva York, EE. UU., 1871 (comedor de lujo, noche: paredes azul
// profundo, dorados, manteles blancos, arañas y velas). Mesa redonda al centro, tres comensales, el contribuyente a un lado.
import '../piezas/restaurante-langosta.js';
import '../piezas/restaurante-mantel.js';
import '../piezas/restaurante-arana.js';
import '../piezas/restaurante-cubierto.js';
import '../piezas/restaurante-aparador.js';
import '../piezas/restaurante-acuario.js';
import '../piezas/restaurante-moldura.js';

const ORO = '#e3a92a';
const MESA = [0, 0, -0.8];

// Cámaras de los planos reales (18: la mesa y las langostas; 19: barrido de la mesa al contribuyente).
const CAM = {
  p18: { pos: [0, 1.35, 4.4], mira: [0, 1.1, -1.0], focal: 24 },                       // conjunto de los tres
  p18_langostas: { pos: [0.1, 1.5, 2.5], mira: [0, 0.9, -0.95], focal: 30 },            // ráfaga a las langostas (p161)
  p19_barrido: { pos: [0.9, 1.4, 4.5], mira: [1.9, 1.1, 0.2], focal: 24 },              // mitad del barrido: mesa → él
  p19_medio: { a: 'contribuyente', plano: 'medio', lado: -14, focal: 40 },
  p19_cuenta: { a: 'cuenta', plano: 'medio', lado: -10, focal: 35 },
  p19_primer: { a: 'contribuyente', plano: 'primer', focal: 50 },
};

const reparto = {
  jefe: { ancho: 1.3, ropa: { color: '#d6203f', color2: '#e3a92a', patron: 'chaleco', corbata: '#ffffff' }, sombrero: 'chistera', barba: 'corta' },
  yesero: { altura: 1.55, ropa: { color: '#f2e6c4', patron: 'peto' }, sombrero: 'gorra', bigote: 'fino' },
  oficinista: { ancho: 0.85, ropa: { color: '#8a5fd6', corbata: '#f6c32c' }, sombrero: 'visera', gafas: 'redondas' },
  contribuyente: { altura: 1.6, ropa: { color: '#f28a2e', patron: 'remiendos' }, sombrero: 'gorro' },
  camarero: { ropa: { color: '#f4f1ea', color2: '#16183a', patron: 'chaleco' }, pelo: 'corto', bigote: 'fino' },
};
const sentados = {
  jefe: { en: 'jefe', mira: 'der', pose: 'celebrar', expresion: 'codicia' },
  yesero: { en: 'yesero', mira: 'der', pose: 'celebrar', expresion: 'codicia' },
  oficinista: { en: 'oficinista', mira: 'izq', pose: 'celebrar', expresion: 'codicia' },
};
const camarero = { en: 'camarero', mira: 'der', pose: 'sostener', expresion: 'neutro' };
const ciudadano = { en: 'contribuyente', mira: 'izq', pose: 'sostener', expresion: 'triste', objeto: 'pergamino' };

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 20, el: 58, color: [0.62, 0.66, 1.0], fuerza: 0.5 },
    ambiente: { cielo: [0.5, 0.5, 0.82], suelo: [0.42, 0.33, 0.56] },
    cielo: { arriba: '#080c2e', medio: '#1d2a78', horizonte: '#3d4cae', disco: '#f3f1ff', estrellas: 1 },
    niebla: { color: '#1a2250', cerca: 40, lejos: 400 },
    tarjeta: { dir: 0.5, amb: 1.7 },
    grado: { exposicion: 1.02, saturacion: 1.22, contraste: 1.1, vineta: 0.3, resplandor: 0.9 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 11, fondo: 9, alto: 4.2,
    pared: '#2b3fa6', pared_izq: '#3a2f9c', pared_der: '#3a2f9c',
    suelo: { tipo: 'tablones', color: '#6c3524' },
    techo: '#3a2a86', zocalo: '#eadba6', zocaloAlto: 1.05,
    huecos: [
      { pared: 'fondo', x: -3.4, y: 0.95, ancho: 1.5, alto: 2.3 },
      { pared: 'fondo', x: 3.4, y: 0.95, ancho: 1.5, alto: 2.3 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 40, alto: 22, base: -1, luces: true, encendidas: 0.8, color: '#1b2150', color2: '#27306a' },
    { tipo: 'ciudad', distancia: 80, alto: 34, base: -3, luces: true, encendidas: 0.6, color: '#141a48', semilla: 4 },
  ],
  marcas: {
    mesa: MESA,
    jefe: [-1.2, 0, -0.9],
    yesero: [0, 0, -1.9],
    oficinista: [1.2, 0, -0.9],
    contribuyente: [3.1, 0, 1.4],
    camarero: [-3, 0, 0.8],
  },
  piezas: [
    // ---- pared del fondo ----
    ['ventana', { en: [-3.4, 0.95, -4.5], ancho: 1.5, alto: 2.3, marco: ORO, cortinas: '#c98a1c' }],
    ['ventana', { en: [3.4, 0.95, -4.5], ancho: 1.5, alto: 2.3, marco: ORO, cortinas: '#c98a1c' }],
    ['cortina', { en: [-3.4, 0, -4.42], ancho: 2.3, alto: 3.5, color: '#d99a22', abierta: true }],
    ['cortina', { en: [3.4, 0, -4.42], ancho: 2.3, alto: 3.5, color: '#d99a22', abierta: true }],
    ['espejo', { en: [0, 1.85, -4.48], ancho: 1.7, alto: 1.7, marco: ORO }],
    ['cuadro', { en: [-1.75, 2.1, -4.48], ancho: 0.8, alto: 1.1, tipo: 'retrato', marco: ORO, semilla: 3 }],
    ['cuadro', { en: [1.75, 2.1, -4.48], ancho: 0.8, alto: 1.1, tipo: 'retrato', marco: ORO, semilla: 6 }],
    ['cartel', { en: [0, 3.55, -4.46], tipo: 'pared', texto: 'THE GILDED LOBSTER', ancho: 3.4, altoCartel: 0.5, fondo: '#162a86', colorTexto: '#ffd35a' }],
    ['restaurante_aparador', { en: [0, 0, -4.48], ancho: 2.2 }],
    ['candelabro', { en: [-1.75, 0, -4.05], luz: false }],
    ['candelabro', { en: [1.75, 0, -4.05], luz: false }],
    ['planta', { en: [-5.0, 0, -4.0], alto: 1.5, semilla: 3 }],
    ['planta', { en: [5.0, 0, -4.0], alto: 1.5, semilla: 8 }],
    // ---- paredes laterales ----
    ['cuadro', { en: [-5.47, 2.3, -2.2], gira: 90, ancho: 1.4, alto: 1.0, tipo: 'paisaje', marco: ORO, semilla: 2 }],
    ['cuadro', { en: [-5.47, 2.3, 0.8], gira: 90, ancho: 1.2, alto: 1.5, tipo: 'retrato', marco: ORO, semilla: 9 }],
    ['cuadro', { en: [5.47, 2.3, -2.2], gira: -90, ancho: 1.4, alto: 1.0, tipo: 'paisaje', marco: ORO, semilla: 5 }],
    ['cuadro', { en: [5.47, 2.3, 0.8], gira: -90, ancho: 1.2, alto: 1.5, tipo: 'retrato', marco: ORO, semilla: 11 }],
    ['candelabro', { en: [-5.0, 0, -1.2], luz: true, fuerza: 1.0 }],
    ['candelabro', { en: [5.0, 0, -0.4], luz: false }],
    ['restaurante_acuario', { en: [4.7, 0, -3.2], gira: -32, ancho: 1.6 }],
    ['planta', { en: [-5.0, 0, 2.6], alto: 1.4, semilla: 5 }],
    // ---- molduras doradas (cornisa y friso) ----
    ['restaurante_moldura', { en: [0, 3.9, -4.5], largo: 11, alto: 0.3 }],
    ['restaurante_moldura', { en: [-5.5, 3.9, 0], gira: 90, largo: 9, alto: 0.3 }],
    ['restaurante_moldura', { en: [5.5, 3.9, 0], gira: -90, largo: 9, alto: 0.3 }],
    ['restaurante_moldura', { en: [-5.5, 1.1, 0], gira: 90, largo: 9, alto: 0.12, saliente: 0.1 }],
    ['restaurante_moldura', { en: [5.5, 1.1, 0], gira: -90, largo: 9, alto: 0.12, saliente: 0.1 }],
    ['restaurante_moldura', { en: [0, 1.1, -4.5], largo: 11, alto: 0.12, saliente: 0.1 }],
    ['alfombra', { en: [3.1, 0.02, 1.7], ancho: 2.2, largo: 3.0, color: '#6a2a8a', borde: ORO, motivo: '#4d1c68' }],
    // pilastras doradas y medallón del techo
    ['restaurante_moldura', { en: [-2.43, 2.0, -4.5], gira: [0, 0, 90], largo: 3.8, alto: 0.25, saliente: 0.12 }],
    ['restaurante_moldura', { en: [2.43, 2.0, -4.5], gira: [0, 0, 90], largo: 3.8, alto: 0.25, saliente: 0.12 }],
    ['alfombra', { en: [0, 4.17, -0.8], gira: [180, 0, 0], ancho: 3.8, largo: 3.8, redonda: true, color: '#5a3cc0', borde: ORO, motivo: '#7a5ce0' }],
    ['alfombra', { en: [0, 0.015, 2.7], ancho: 1.6, largo: 3.4, color: '#2a46b8', borde: ORO, motivo: '#1c2f86' }],
    // ---- techo ----
    ['restaurante_arana', { en: [0, 4.2, -0.8], radio: 0.75, alto: 1.2, fuerza: 1.6 }],
    ['restaurante_arana', { en: [-3.4, 4.2, -2.3], radio: 0.55, alto: 0.9, fuerza: 1.4 }],
    ['restaurante_arana', { en: [3.4, 4.2, 1.2], radio: 0.55, alto: 0.9, fuerza: 1.6 }],
    ['restaurante_arana', { en: [-3.4, 4.2, 2.6], radio: 0.5, alto: 0.9, luz: false }],
    // ---- suelo y mesa central ----
    ['alfombra', { en: [0, 0.02, -0.8], ancho: 4.6, largo: 4.6, redonda: true, color: '#1c7a64', borde: ORO, motivo: '#15594a' }],
    ['mesa_simple', { en: MESA, id: 'mesa', redonda: true, ancho: 2.0, color: '#7a3a22', mantel: '#ffffff' }],
    ['restaurante_mantel', { en: MESA, radio: 1.0, alto: 0.75 }],
    ['candelabro', { en: [-0.62, 0.762, -1.55], palmatoria: true, luz: true, fuerza: 0.5, alcance: 3.0 }],
    ['jarron', { en: [0.62, 0.762, -1.55], alto: 0.38, color: '#2f5fd0', franja: ORO, flores: true }],
    ['restaurante_langosta', { en: [-0.58, 0.762, -0.45], gira: 180, id: 'langostas0' }],
    ['restaurante_langosta', { en: [0.58, 0.762, -0.45], gira: 0, id: 'langostas1' }],
    ['restaurante_langosta', { en: [0, 0.762, -1.45], gira: -14, id: 'langostas2' }],
    ['restaurante_cubierto', { en: [-0.78, 0.762, -1.3], gira: 55 }],
    ['restaurante_cubierto', { en: [0.78, 0.762, -1.3], gira: -55 }],
    ['restaurante_cubierto', { en: [0.0, 0.762, -0.02], gira: 180 }],
    // sillas (detrás de cada comensal, de cara a la mesa)
    ['silla', { en: [-1.7, 0, -0.9], gira: 90, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['silla', { en: [0, 0, -2.4], gira: 0, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['silla', { en: [1.7, 0, -0.9], gira: -90, cojin: '#c98a1c', color: '#8a4b2e' }],
    // ---- el contribuyente y la cuenta ----
    ['contrato', { en: [4.7, 0, 1.1], ancho: 1.1, gira: -30, id: 'cuenta' }],
    ['candelabro', { en: [4.9, 0, 3.0], luz: false }],
    // ---- mesas del fondo ----
    ['mesa_simple', { en: [-3.8, 0, -2.6], redonda: true, ancho: 1.5, color: '#7a3a22', mantel: '#f7f3ea' }],
    ['restaurante_mantel', { en: [-3.8, 0, -2.6], radio: 0.75, alto: 0.75, suelo: 0.1 }],
    ['candelabro', { en: [-3.8, 0.762, -2.6], palmatoria: true, luz: false }],
    ['silla', { en: [-3.8, 0, -3.5], gira: 0, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['silla', { en: [-2.9, 0, -2.6], gira: -90, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['mesa_simple', { en: [3.6, 0, -2.2], redonda: true, ancho: 1.5, color: '#7a3a22', mantel: '#f7f3ea' }],
    ['restaurante_mantel', { en: [3.6, 0, -2.2], radio: 0.75, alto: 0.75, suelo: 0.1 }],
    ['candelabro', { en: [3.6, 0.762, -2.2], palmatoria: true, luz: false }],
    ['jarron', { en: [3.3, 0.762, -2.0], alto: 0.3, color: '#c98a1c', franja: '#2f5fd0', flores: true }],
    ['silla', { en: [2.7, 0, -2.2], gira: 90, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['silla', { en: [3.6, 0, -3.1], gira: 0, cojin: '#c98a1c', color: '#8a4b2e' }],
    ['mesa_simple', { en: [-4.2, 0, 1.2], redonda: true, ancho: 1.4, color: '#7a3a22', mantel: '#f7f3ea' }],
    ['restaurante_mantel', { en: [-4.2, 0, 1.2], radio: 0.7, alto: 0.75, suelo: 0.1 }],
    ['candelabro', { en: [-4.2, 0.762, 1.2], palmatoria: true, luz: false }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0.9, -0.8], amplitud: 8,
    figurantes: [[-1.2, 0, -0.9], [3.1, 0, 1.4]],
    camaras: [CAM.p18, CAM.p18_langostas, CAM.p19_barrido, CAM.p19_medio, CAM.p19_primer, CAM.p19_cuenta],
    corto: {
      reparto,
      planos: [
        { plato: 'banco', de: 0, camara: { ...CAM.p18, empuje: 0 }, actores: { ...sentados, camarero: { ...camarero, en: [-1.9, 0, 0.6] } } },
        { plato: 'banco', de: 1, camara: { ...CAM.p18_langostas, empuje: 0 }, actores: sentados },
        { plato: 'banco', de: 2, camara: { ...CAM.p19_barrido, empuje: 0 }, actores: { ...sentados, contribuyente: ciudadano } },
        { plato: 'banco', de: 3, camara: { ...CAM.p19_medio, empuje: 0 }, actores: { ...sentados, contribuyente: ciudadano } },
        { plato: 'banco', de: 4, camara: { ...CAM.p19_primer, empuje: 0 }, actores: { contribuyente: ciudadano } },
        { plato: 'banco', de: 5, camara: { ...CAM.p19_cuenta, empuje: 0 }, actores: { contribuyente: ciudadano } },
      ],
    },
  },
};
