// Plató «cocina»: una cocina de hoy (sala de 8 × 6 × 3 m, paredes turquesa, piso de baldosa clara). Planos 19 y 20.
// El refrigerador (`refri`) está separado de la pared en la marca `refri`; el plano 20 lo desliza hasta `refri_fin`
// (esa franja del piso, x de −0,5 a 3,9 y z de −2 a −1,2, está libre). La espuma (`espuma`) está oculta en reposo.
import '../piezas/cocina-refri.js';
import '../piezas/cocina-espuma.js';
import '../piezas/cocina-encimera.js';
import '../piezas/cocina-muebles.js';

const PRUEBA_ESPUMA = false;  // true solo para el banco: enseña la espuma

const PARED = -3;             // cara interior de la pared del fondo
const MURO = -3.125;          // eje del muro del fondo (para la ventana)
const ENC = 0.945;            // altura de la encimera

export default {
  luz: 'interior_calido',
  sala: {
    ancho: 8, fondo: 6, alto: 3,
    pared: '#3cc8d8', techo: '#fff4e0',
    suelo: { tipo: 'baldosa', color: '#fbf4e6', color2: '#f2b98f', junta: '#c9a88a', metros: 2.4 },
    zocalo: '#f3efe6', zocaloAlto: 0.1,
    huecos: [
      { pared: 'fondo', x: -1.2, y: 1.2, ancho: 1.3, alto: 1.0 },
      { pared: 'izq', x: 1.5, y: 0, ancho: 0.95, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 60, alto: 22, base: -4, color: '#f2b8a0' },
    { tipo: 'colinas', distancia: 120, alto: 20, base: -3 },
  ],
  marcas: {
    refri: [0, 0, -1.6],
    refri_fin: [3.4, 0, -1.6],
    tu: [-0.8, 0, -1.3],
    espuma: [1.3, 0, -1.25],
  },
  piezas: [
    // el refrigerador de la historia
    ['cocina_refri', { en: [0, 0, -1.6], id: 'refri' }],
    // la espuma (oculta en reposo: ver montar)
    ['cocina_espuma', { en: [1.3, 0, -1.25], id: 'espuma', largo: 5.2, ancho: 1.7, n: 60, hueco: [-1.9, -0.9, 2.7, 0.08] }],

    // pared del fondo: muebles bajos, azulejos, muebles altos, ventana, campana
    ['cocina_encimera', { en: [0, 0, PARED], largo: 7.8, fregadero: -1.2, estufa: 1.6, color: '#e2574c' }],
    ['cocina_azulejo', { en: [-2.9, ENC, PARED], ancho: 2.0, alto: 0.655 }],
    ['cocina_azulejo', { en: [-1.2, ENC, PARED], ancho: 1.4, alto: 0.255 }],
    ['cocina_azulejo', { en: [1.7, ENC, PARED], ancho: 4.4, alto: 0.655 }],
    ['cocina_alacena', { en: [-2.95, 1.6, PARED], largo: 1.9 }],
    ['cocina_alacena', { en: [0.35, 1.6, PARED], largo: 1.5 }],
    ['cocina_alacena', { en: [2.975, 1.6, PARED], largo: 1.85 }],
    ['cocina_campana', { en: [1.6, 1.75, PARED] }],
    ['ventana', { en: [-1.2, 1.2, MURO], ancho: 1.3, alto: 1.0, cortinas: '#ffd23f' }],
    ['reloj_pared', { en: [-1.2, 2.6, PARED + 0.01], radio: 0.22, marco: '#e2574c' }],

    // sobre la encimera
    ['cocina_microondas', { en: [-3.3, ENC, -2.78] }],
    ['cocina_tostador', { en: [-2.55, ENC, -2.8] }],
    ['maceta', { en: [-2.05, ENC, -2.82], alto: 0.4, tiesto: '#ff7bb0', semilla: 3 }],
    ['cocina_jabon', { en: [-0.62, ENC, -2.86] }],
    ['cocina_tarros', { en: [0.7, ENC, -2.85] }],
    ['cocina_hervidor', { en: [1.47, 0.957, -2.75] }],
    ['cocina_utensilios', { en: [2.75, 1.52, PARED] }],
    ['cocina_tabla', { en: [3.45, ENC, -2.98] }],

    // techo
    ['lampara', { en: [1.5, 3, -1.1], tipo: 'techo', alto: 0.6, color: '#ff5d73', fuerza: 1.6, alcance: 7 }],
    ['lampara', { en: [-2.5, 3, 0.9], tipo: 'techo', alto: 0.85, color: '#ffd23f', fuerza: 1.4, alcance: 5 }],

    // pared izquierda: puerta, balda, planta grande
    ['puerta_interior', { en: [-4.125, 0, 1.5], gira: 90, color: '#ffb347' }],
    ['estante', { en: [-3.99, 1.55, -1.2], gira: 90, ancho: 1.1, semilla: 2 }],
    ['planta', { en: [-3.4, 0, -1.9], alto: 1.4, maceta: '#3d7fd9', semilla: 4 }],

    // pared derecha
    ['cuadro', { en: [3.99, 1.7, 0.5], gira: -90, tipo: 'abstracto', ancho: 0.9, alto: 0.7, semilla: 3 }],
    ['estante', { en: [3.99, 1.45, -0.55], gira: -90, ancho: 0.9, semilla: 5 }],

    // comedor (delante a la izquierda)
    ['alfombra', { en: [-2.5, 0.012, 0.95], redonda: true, ancho: 2.2, color: '#e8508a', borde: '#ffd23f' }],
    ['mesa_simple', { en: [-2.5, 0, 0.95], redonda: true, ancho: 1.0, mantel: '#ffffff', color: '#c98a45' }],
    ['silla', { en: [-3.25, 0, 0.95], gira: 90, color: '#3d7fd9' }],
    ['silla', { en: [-1.75, 0, 0.95], gira: -90, color: '#3d7fd9' }],
    ['cocina_frutero', { en: [-2.5, 0.75, 0.95] }],

    // por el piso
    ['alfombra', { en: [1.6, 0.012, 0.55], gira: 90, ancho: 1.0, largo: 2.4, color: '#3d7fd9', borde: '#ffd23f', motivo: '#ff7bb0' }],
    ['cocina_bolsa', { en: [0.75, 0, 1.0], gira: 12 }],
    ['cocina_trapeador', { en: [-1.75, 0, -0.85] }],
    ['cocina_basura', { en: [3.55, 0, 0.35] }],
    ['maceta', { en: [3.3, 0, 1.7], alto: 1.0, tiesto: '#e2574c', semilla: 6 }],
  ],
  montar(plato) {
    const espuma = plato.piezas.espuma;
    if (!PRUEBA_ESPUMA) { plato.reposo(espuma, { visible: false }); espuma.visible = false; }
  },
  banco: {
    centro: [0, 0, -1.4],
    amplitud: 8,
    figurantes: [[-0.8, 0, -1.3], [2.3, 0, -0.2]],
    camaras: [
      // plano 19: entero de `tu` empujando el refri, lado 20
      { pos: [0.85, 1.3, 2.0], mira: [-0.4, 1.0, -1.45], focal: 35 },
      // plano 20 (arranque): conjunto, de frente, con la espuma
      { pos: [0.6, 1.5, 3.6], mira: [0.6, 0.85, -1.5], focal: 35 },
      // plano 20 (final): la cámara ha seguido al refri hasta refri_fin
      { pos: [2.9, 1.5, 3.6], mira: [2.9, 0.85, -1.5], focal: 35 },
    ],
  },
};
