// La suite de lujo de un gran hotel de París (1925): el conde reúne a los chatarreros alrededor de la mesa (planos 5, 6, 8,
// de día con `interior_calido`) y, de noche (`noche`, planos 11–16), habla a solas con el chatarrero junto a la ventana por
// la que se ve la Torre Eiffel iluminada.
//
// Sala de 10 × 8 m (x −5..5, z −4..4) y 4 m de alto. La mesa va a lo largo de Z (x = −1): el conde en la cabecera del
// fondo, de cara a cámara; los chatarreros a los lados. El rincón de la ventana, al fondo a la derecha (x = 2,7).
import { texturaPropia } from '../motor/src/motor.js';
import '../piezas/torre-eiffel.js';
import '../piezas/hotel-arana.js';
import '../piezas/hotel-vista.js';
import '../piezas/hotel-aplique.js';
import '../piezas/hotel-chimenea.js';
import '../piezas/hotel-mesa.js';

// papel pintado burdeos: franjas y flores de lis doradas
const DOM = typeof document !== 'undefined';   // fuera del navegador (node --check) los colores de reserva
const papel = !DOM ? '#962340' : texturaPropia('hotel-papel-burdeos', [0.6, 0.6], 256, (g, w, h) => {
  g.fillStyle = '#962340'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7f1a35'; g.fillRect(w * 0.5, 0, w * 0.5, h);
  g.fillStyle = '#d9a845'; g.fillRect(w * 0.49, 0, w * 0.02, h); g.fillRect(0, 0, w * 0.01, h); g.fillRect(w * 0.99, 0, w * 0.01, h);
  const lis = (x, y, s) => {
    g.beginPath(); g.ellipse(x, y - s * 0.4, s * 0.16, s * 0.42, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(x - s * 0.3, y - s * 0.1, s * 0.12, s * 0.3, -0.7, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(x + s * 0.3, y - s * 0.1, s * 0.12, s * 0.3, 0.7, 0, Math.PI * 2); g.fill();
    g.fillRect(x - s * 0.35, y + s * 0.05, s * 0.7, s * 0.1);
  };
  g.fillStyle = '#e8b85a'; lis(w * 0.25, h * 0.3, 34); lis(w * 0.75, h * 0.8, 34);
  g.fillStyle = '#c99a3c'; lis(w * 0.75, h * 0.3, 18); lis(w * 0.25, h * 0.8, 18);
});
// zócalo dorado de paneles (boiserie)
const zocalo = !DOM ? '#e2b04a' : texturaPropia('hotel-zocalo-oro', [0.9, 0.95], 256, (g, w, h) => {
  g.fillStyle = '#e2b04a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c48e2c'; g.fillRect(0, h * 0.0, w, h * 0.06);
  g.strokeStyle = '#a8761f'; g.lineWidth = 7; g.strokeRect(w * 0.1, h * 0.16, w * 0.8, h * 0.66);
  g.strokeStyle = '#f6d47c'; g.lineWidth = 4; g.strokeRect(w * 0.13, h * 0.19, w * 0.74, h * 0.6);
  g.fillStyle = '#b47f24'; g.fillRect(0, h * 0.92, w, h * 0.08);
});
// techo de escayola crema con casetones
const techo = !DOM ? '#f3e2bd' : texturaPropia('hotel-techo', [2, 2], 256, (g, w, h) => {
  g.fillStyle = '#f3e2bd'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d9b876'; g.lineWidth = 10; g.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
  g.strokeStyle = '#fff3d6'; g.lineWidth = 4; g.strokeRect(w * 0.12, h * 0.12, w * 0.76, h * 0.76);
});

const MARCAS = {
  cabecera: [-1.0, 0, -2.6],
  colega1: [-1.85, 0, -1.65],
  colega2: [-0.15, 0, -1.65],
  colega3: [-2.4, 0, 0.45],
  chatarrero: [0.4, 0, 0.5],
  puerta: [-3.85, 0, -3.2],
  rincon_conde: [2.15, 0, -2.75],
  rincon_chatarrero: [3.25, 0, -2.75],
  mesa: [-1.0, 0.75, -0.5],
  maqueta: [-1.35, 0.76, -1.75],
};

// Cámaras de los planos reales (en el mismo orden que las fotos del banco: 0.5, 1.5, 2.5 ...)
const CAMARAS = [
  { pos: [-0.8, 1.95, 5.2], mira: [-1.05, 1.4, -1.0], focal: 25 },                 // 5) conjunto de la sala: araña y mesa
  { pos: [-0.95, 1.6, -0.15], mira: [-1.15, 1.3, -2.1], focal: 35 },             // 6) medio a la maqueta, conde detrás
  { pos: [-1.0, 3.4, 4.1], mira: [-1.0, 0.95, -0.8], focal: 24 },                // 8) conjunto de la mesa (más alta)
  { pos: [2.7, 1.45, 0.3], mira: [2.7, 1.35, -2.75], focal: 35 },                // 11/13/16) americano del rincón
  { pos: [2.445, 1.55, -1.08], mira: [2.15, 1.5, -2.75], focal: 40 },            // 12/14) primer del conde (torre a su derecha)
  { pos: [2.955, 1.55, -1.08], mira: [3.25, 1.5, -2.75], focal: 40 },            // 15) primer del chatarrero (torre a su izquierda)
];

const REPARTO = {
  conde: { ropa: { color: '#7b2fbe', patron: 'traje' }, sombrero: 'chistera', bigote: 'fino', pelo: 'corto', colorPelo: '#2a1a14' },
  chatarrero: { ropa: { color: '#e0782a', patron: 'peto' }, sombrero: 'boina', bigote: 'grande' },
  colega1: { ropa: { color: '#1aa39a' }, sombrero: 'gorra' },
  colega2: { ropa: { color: '#c0392b' }, sombrero: 'sombrero' },
  colega3: { ropa: { color: '#6b7a99' }, sombrero: 'gorro', barba: 'corta' },
};
const MESA = {
  conde: { en: MARCAS.cabecera, pose: 'abrir', expresion: 'orgulloso' },
  chatarrero: { en: MARCAS.chatarrero, mira: 'izq', pose: 'frotar', expresion: 'codicia' },
  colega1: { en: MARCAS.colega1, mira: 'der', expresion: 'sorpresa' },
  colega2: { en: MARCAS.colega2, mira: 'izq', expresion: 'sorpresa' },
  colega3: { en: MARCAS.colega3, mira: 'der', expresion: 'sorpresa' },
};
const RINCON = {
  conde: { en: MARCAS.rincon_conde, mira: 'der', pose: 'frotar', expresion: 'pillo' },
  chatarrero: { en: MARCAS.rincon_chatarrero, mira: 'izq', expresion: 'sospecha' },
};
const ACTORES = [MESA, { conde: { ...MESA.conde, pose: 'senalar', expresion: 'pillo' } }, MESA, RINCON, RINCON, RINCON];

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  sala: {
    ancho: 10, fondo: 8, alto: 4.0,
    pared: papel, zocalo: zocalo, zocaloAlto: 0.95,
    suelo: { tipo: 'tablones', color: '#b8743e' },
    techo: techo,
    huecos: [
      { pared: 'fondo', x: 2.7, y: 0.35, ancho: 1.7, alto: 2.9 },     // la ventana de la torre
      { pared: 'fondo', x: -3.85, y: 0, ancho: 1.3, alto: 2.6 },      // la puerta
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 190, alto: 26, base: -10, color: '#8d9cc8', semilla: 3, luces: true, encendidas: 0.25, bruma: 0.5 },
    { tipo: 'ciudad', distancia: 55, alto: 22, base: -20, color: '#c9a98a', color2: '#5d6f9e', semilla: 7, luces: true, encendidas: 0.35, bruma: 0.2 },
  ],
  marcas: MARCAS,
  piezas: [
    // --- fuera: la torre de verdad, vista por la ventana desde un piso alto
    ['hotel_vista', { en: [2.7, -6, -70], alto: 24, id: 'torre_ventana' }],

    // --- la pared del fondo: ventana con cortinas, puerta, pilastras, retrato y apliques
    ['ventana', { en: [2.7, 0.35, -4.125], ancho: 1.7, alto: 2.9, marco: '#f4ead2', id: 'ventana' }],
    ['cortina', { en: [2.7, 0, -3.99], ancho: 3.0, alto: 3.62, color: '#d4283c', barra: '#f0b93a', abierta: true }],
    ['puerta_interior', { en: [-3.85, 0, -4.125], ancho: 1.3, alto: 2.6, color: '#f2e6cc', marco: '#e9b443', pomo: '#f6c32c', abierta: -55, id: 'puerta' }],
    ['hotel_pasillo', { en: [-3.85, 0, -4.125] }],
    ['columna', { en: [-2.65, 0, -3.86], alto: 3.7, radio: 0.3, color: '#f3ecdf' }],
    ['columna', { en: [0.65, 0, -3.86], alto: 3.7, radio: 0.3, color: '#f3ecdf' }],
    ['cuadro', { en: [-1.0, 2.6, -3.99], ancho: 1.15, alto: 1.45, tipo: 'retrato', marco: '#f0b93a', semilla: 4 }],
    ['hotel_aplique', { en: [-2.0, 2.25, -3.99] }],
    ['hotel_aplique', { en: [0.0, 2.25, -3.99] }],
    ['hotel_cornisa', { en: [0, 3.7, -3.99], largo: 10 }],
    ['hotel_cornisa', { en: [-4.99, 3.7, 0], largo: 8, gira: 90 }],
    ['hotel_cornisa', { en: [4.99, 3.7, 0], largo: 8, gira: -90 }],

    // --- la mesa de la reunión
    ['alfombra', { en: [-1.0, 0.012, -0.5], ancho: 3.8, largo: 5.6, color: '#2b63b0', borde: '#f0b93a', motivo: '#173f7d' }],
    ['mesa_reuniones', { en: MARCAS.mesa.map((v, i) => (i === 1 ? 0 : v)), gira: 90, largo: 3.4, ancho: 1.3, color: '#7a3e22', pata: '#c98a22', id: 'mesa' }],
    ['torre-eiffel', { en: MARCAS.maqueta, alto: 0.7, color: '#c9773e', id: 'maqueta' }],
    ['hotel_champan', { en: [-1.3, 0.75, 0.55] }],
    ['jarra', { en: [-0.7, 0.75, -0.95], tipo: 'copa' }],
    ['jarra', { en: [-1.4, 0.75, -0.3], tipo: 'copa' }],
    ['jarra', { en: [-0.65, 0.75, 0.75], tipo: 'copa' }],
    ['contrato', { en: [-0.75, 0.765, 0.15], tumbado: true, gira: -10 }],
    ['candelabro', { en: [-1.0, 0.75, -0.6], palmatoria: true, luz: false }],
    ['silla', { en: [-1.85, 0, -0.6], gira: 90, color: '#7a3e22', cojin: '#d4283c' }],
    ['silla', { en: [-0.15, 0, -0.55], gira: -90, color: '#7a3e22', cojin: '#d4283c' }],
    ['silla', { en: [-1.0, 0, 1.75], gira: 180, color: '#7a3e22', cojin: '#d4283c' }],
    ['silla', { en: [-1.85, 0, 0.95], gira: 90, color: '#7a3e22', cojin: '#d4283c' }],
    ['hotel_arana', { en: [-1.0, 4.0, -0.5], caida: 1.35, id: 'arana' }],

    // --- la pared izquierda: chimenea con espejo, consola, cuadro
    ['hotel_chimenea', { en: [-4.99, 0, -1.2], gira: 90 }],
    ['hotel_consola', { en: [-4.99, 0, 2.0], gira: 90 }],
    ['jarron', { en: [-4.72, 0.85, 2.0], alto: 0.5, color: '#2b63b0', franja: '#f0b93a', flores: true }],
    ['cuadro', { en: [-4.99, 2.25, 2.0], gira: 90, ancho: 1.3, alto: 0.95, tipo: 'paisaje', marco: '#f0b93a', semilla: 2 }],
    ['planta', { en: [-4.4, 0, -3.4], alto: 1.5, maceta: '#f0b93a', semilla: 3 }],

    // --- el rincón de la ventana (derecha): sofá, lámpara de pie, planta, velador con lámpara
    ['alfombra', { en: [2.8, 0.01, -2.2], ancho: 2.6, largo: 2.6, redonda: true, color: '#e0b04a', borde: '#2b63b0' }],
    ['sofa', { en: [2.7, 0, -3.45], ancho: 2.0, color: '#2f8f6a', patas: '#c98a22', cojines: 3 }],
    ['lampara', { en: [3.85, 0, -3.5], tipo: 'pie', alto: 1.8, color: '#f0b93a', fuerza: 1.5, alcance: 5 }],
    ['planta', { en: [1.5, 0, -3.5], alto: 1.45, maceta: '#f0b93a', semilla: 7 }],
    ['sofa', { en: [4.5, 0, -1.4], gira: -90, ancho: 2.0, color: '#2f8f6a', patas: '#c98a22' }],
    ['mesa_simple', { en: [4.5, 0, 0.15], redonda: true, ancho: 0.6, alto: 0.6, color: '#7a3e22' }],
    ['lampara', { en: [4.5, 0.6, 0.15], tipo: 'mesa', fuerza: 1.2 }],
    ['cuadro', { en: [4.99, 2.3, -1.4], gira: -90, ancho: 1.5, alto: 1.0, tipo: 'paisaje', marco: '#f0b93a', semilla: 5 }],
    ['planta', { en: [4.4, 0, 1.4], alto: 1.2, maceta: '#f0b93a', semilla: 9 }],

    // --- primer término (delante de la mesa)
    ['planta', { en: [-3.6, 0, 2.7], alto: 1.6, maceta: '#f0b93a', semilla: 11 }],
    ['candelabro', { en: [0.75, 0, 2.6], luz: false }],
    ['planta', { en: [-2.95, 0, 2.7], alto: 1.3, maceta: '#f0b93a', semilla: 13 }],
  ],
  banco: {
    centro: [-1.0, 0, -0.5],
    amplitud: 9,
    figurantes: [MARCAS.chatarrero, MARCAS.cabecera],
    camaras: CAMARAS,
    corto: {
      reparto: REPARTO,
      planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores: ACTORES[i], desenfoque: 0 })),
    },
  },
};
