// Guarida: el cuarto de un hacker en Alemania, 1986-87, de noche (planos 10, 17 y 19).
// Sala de 6 × 5 m, paredes violeta oscuro. La mesa está de lado (gira -90) en medio del cuarto: el hacker teclea a su
// izquierda (marca `hacker`), mirando a la derecha, a sus dos pantallas de tubo: la verde «NUCLEAR?» (`pantalla_hacker`)
// y la roja «TOP SECRET» (`pantalla_secreta`). Al fondo, la ventana con la ciudad, el reloj (`reloj_guarida`) y, a la
// derecha, la puerta (`puerta`) con el pasillo encendido detrás: por ahí entra el espía hasta su marca (`espia`).
import { Pieza } from '../motor/src/motor.js';
import '../piezas/guarida-crt.js';
import '../piezas/guarida-pizza.js';
import '../piezas/guarida-lata.js';
import '../piezas/guarida-poster.js';
import '../piezas/guarida-modem.js';

const ALTO = 2.8, FONDO_Z = -2.5, EJE_FONDO = -2.625;

// Pasillo encendido detrás de la puerta (se ve al abrirla y recorta al espía al entrar).
const pasillo = () => {
  const p = new Pieza('guarida_pasillo', { tinta: 'edificio' });
  p.caja({ tam: [1.8, 2.6, 0.1], en: [0, 0, -1.3], color: '#e8c27a' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.1, 2.6, 1.3], en: [sx * 0.9, 0, -0.65], color: '#d9ad62' });
  p.plano({ suelo: true, tam: [1.8, 1.3], en: [0, 0.005, -0.65], color: '#7a5a44' });
  p.caja({ tam: [1.8, 0.1, 1.3], en: [0, 2.6, -0.65], color: '#cfa25a' });
  p.esfera({ radio: 0.09, en: [0, 2.35, -0.7], emite: '#fff2c4', fuerza: 3, tinta: false, sombra: false });
  p.luz({ en: [0, 2.1, -0.6], color: '#ffd9a0', fuerza: 1.6, alcance: 3.2 });
  return p.fin();
};

// Cables por el suelo: del ordenador al enchufe de la pared y del módem a la toma del teléfono.
const cables = () => {
  const p = new Pieza('guarida_cables');
  p.tubo({ puntos: [[0.82, 0.74, 0.7], [0.88, 0.4, 0.62], [0.9, 0.015, 0.45], [1.0, 0.015, -0.6], [0.95, 0.015, -1.8], [0.7, 0.015, -2.44], [0.7, 0.3, -2.47]], radio: 0.016, lados: 6, color: '#1e1c26' });
  p.tubo({ puntos: [[0.15, 0.5, 1.75], [-0.05, 0.25, 1.6], [-0.1, 0.015, 1.3], [-0.9, 0.015, 0.0], [-0.9, 0.015, -1.0], [-0.6, 0.015, -2.44], [-0.6, 0.35, -2.47]], radio: 0.012, lados: 6, color: '#e9e4d4' });
  p.caja({ tam: [0.09, 0.12, 0.03], en: [0.7, 0.26, -2.485], color: '#f3efe6' });
  p.caja({ tam: [0.09, 0.12, 0.03], en: [-0.6, 0.3, -2.485], color: '#f3efe6' });
  return p.fin();
};

// Disquetes de 5¼ desparramados (grandes para que se lean).
const disquetes = (o) => {
  const p = new Pieza('guarida_disquetes');
  const etiquetas = ['#f3f1ea', '#ffe14a', '#5cc8ff', '#ff5fae', '#f3f1ea'];
  for (let i = 0; i < (o.n || 4); i++) {
    const x = (i % 2) * 0.1 - 0.05 + i * 0.03, z = Math.floor(i / 2) * 0.12 - 0.08, g = i * 37 - 30;
    p.caja({ tam: [0.2, 0.006, 0.2], en: [x, i * 0.007, z], gira: g, color: '#24222c' });
    p.caja({ tam: [0.12, 0.003, 0.05], en: [x, i * 0.007 + 0.006, z], gira: g, color: etiquetas[i % etiquetas.length], funde: true, tinta: false });
  }
  return p.fin();
};

export default {
  luz: {
    base: 'noche',
    sol: { az: 205, el: 32, fuerza: 0.85 },                      // la luna entra por la ventana del fondo
    ambiente: { cielo: [0.15, 0.13, 0.4], suelo: [0.12, 0.08, 0.26] },
    grado: { vineta: 0.32, contraste: 1.08, saturacion: 1.2 },
  },
  sala: {
    ancho: 6, fondo: 5, alto: ALTO,
    pared: '#5a33a0', techo: '#2a1d4a',
    suelo: { tipo: 'tablones', color: '#7a5f6e' },
    zocalo: '#2e1d55', zocaloAlto: 0.12,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -1.7, y: 0.95, ancho: 1.4, alto: 1.3 },   // ventana
      { pared: 'fondo', x: 2.0, y: 0, ancho: 0.95, alto: 2.05 },     // puerta
    ],
  },
  suelo: { textura: { tipo: 'tablones', color: '#7a5f6e' }, y: -0.006 },   // el suelo sigue hacia la cámara
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 34, base: -14, color: '#2a3478', luces: true, encendidas: 0.35, semilla: 4, bruma: 0.3 },
    { tipo: 'ciudad', distancia: 60, alto: 22, base: -12, color: '#1d2358', luces: true, encendidas: 0.5, semilla: 9 },
  ],
  marcas: {
    hacker: [-0.4, 0, 0.8],      // teclea ante la pantalla verde, mira a la derecha
    espia: [1.8, 0, 1.0],        // junto a la puerta, ya dentro
    entrada: [2.0, 0, -2.15],    // el espía aparece en el umbral
    pasillo: [2.0, 0, -3.3],     // detrás de la puerta (fuera del cuarto)
    mesa: [0.45, 0.75, 0.6],
    centro: [0.4, 0, 0.3],
  },
  piezas: [
    // --- la mesa del hacker y lo de encima ---
    ['escritorio', { en: [0.33, 0, 0.45], gira: -90, ancho: 1.9, fondo: 0.8, color: '#9a6440', patas: '#2a2238', id: 'mesa_hacker' }],
    ['guarida_crt', { en: [0.3, 0.75, 1.0], gira: -40, texto: 'NUCLEAR?', acento: '#4dff7a', fondo: '#03200d', colorLuz: '#5dff9a', fuerza: 1.4, alcance: 3, id: 'pantalla_hacker' }],
    ['guarida_crt', { en: [0.36, 0.75, 0.2], gira: -62, texto: 'TOP SECRET', acento: '#ff3b5c', fondo: '#22020c', teclado: false, colorLuz: '#ff4a6a', fuerza: 1.4, semilla: 2, id: 'pantalla_secreta' }],
    ['lampara', { tipo: 'mesa', en: [0.45, 0.75, -0.38], color: '#2d4fb8', fuerza: 2.6, alcance: 6, colorLuz: '#ffeccc' }],
    [disquetes, { en: [0.05, 0.752, 0.55], n: 4 }],
    ['guarida_lata', { en: [0.6, 0.75, 1.3], colores: ['#e23b3b'] }],
    ['guarida_lata', { en: [0.1, 0.75, -0.25], colores: ['#2f6fe0'] }],
    // el módem sobre una caja, en primer término
    ['caja', { en: [0.5, 0, 1.78], tam: [0.55, 0.5, 0.5], tipo: 'madera', color: '#a8794e' }],
    ['guarida_modem', { en: [0.42, 0.5, 1.78], gira: -25, id: 'modem' }],
    ['silla_oficina', { en: [-1.15, 0, 1.75], gira: 35, color: '#2d4fb8' }],
    [cables, {}],
    ['regleta', { en: [0.95, 0.01, -0.9], gira: 90 }],

    // --- la pared del fondo ---
    ['ventana', { en: [-1.7, 0.95, EJE_FONDO], ancho: 1.4, alto: 1.3, marco: '#d9d2e8', cortinas: '#2d4fb8' }],
    ['maceta', { en: [-2.15, 0.96, -2.43], tipo: 'cactus', alto: 0.38, tiesto: '#c93a5a' }],
    ['guarida_lata', { en: [-1.25, 0.96, -2.43], colores: ['#f2d43a'] }],
    ['guarida_poster', { en: [-0.6, 1.5, FONDO_Z + 0.01], tipo: 'ondas', torcido: -3 }],
    ['reloj_pared', { en: [0.2, 2.0, FONDO_Z + 0.01], radio: 0.4, hora: 2.6, velocidad: 1, marco: '#1e1c2a', color: '#fff9ea', id: 'reloj_guarida' }],
    ['cuadro', { en: [1.0, 1.45, FONDO_Z + 0.01], tipo: 'mapa', ancho: 0.75, alto: 0.55, marco: '#1e1c2a' }],
    ['puerta_interior', { en: [2.0, 0, -2.56], color: '#6a4c8a', marco: '#d9d2e8', id: 'puerta' }],
    [pasillo, { en: [2.0, 0, -2.75] }],

    // --- la cama (izquierda, bajo la ventana) ---
    ['cama', { en: [-1.98, 0, -1.6], color: '#2d8fd0', sabana: '#e6e9ff', madera: '#5a3a2a' }],
    ['guarida_pizza', { en: [-1.45, 0.56, -1.35], n: 1, abierta: true, semilla: 3 }],
    ['estante', { en: [-2.99, 1.5, -1.6], gira: 90, ancho: 1.1, color: '#5a3a2a', semilla: 4 }],
    ['guarida_poster', { en: [-2.99, 1.55, 0.3], gira: 90, tipo: 'cohete', torcido: 2 }],

    // --- la derecha: estantería, lámpara de pie y cajas ---
    ['estanteria', { en: [2.82, 0, -0.9], gira: -90, color: '#5a3a2a', semilla: 3 }],
    ['guarida_poster', { en: [2.99, 1.55, 0.6], gira: -90, tipo: 'rayo', ancho: 0.55 }],
    ['lampara', { tipo: 'pie', en: [2.55, 0, 1.75], color: '#c93a5a', fuerza: 1.3, alcance: 5, colorLuz: '#ffe6bf' }],
    ['caja', { en: [1.15, 0, -0.35], tam: [0.6, 0.45, 0.5], tipo: 'carton', gira: 8 }],
    ['caja', { en: [1.12, 0.45, -0.33], tam: [0.45, 0.35, 0.4], tipo: 'carton', gira: -6, color: '#b98d58' }],
    ['guarida_pizza', { en: [1.15, 0.8, -0.35], n: 4, semilla: 2 }],

    // --- el suelo: lo que se acumula ---
    ['alfombra', { en: [-0.5, 0.012, 0.9], redonda: true, ancho: 2.4, color: '#b8307a' }],
    ['guarida_pizza', { en: [-1.6, 0.013, 0.55], n: 5, semilla: 5 }],
    ['guarida_lata', { en: [-1.0, 0.013, 2.05], n: 4, separa: 0.22, semilla: 7 }],
    ['guarida_lata', { en: [1.6, 0.01, 2.0], n: 3, separa: 0.2, semilla: 11 }],
    ['papelera', { en: [1.05, 0.01, 1.2], color: '#2d4fb8', papeles: 4 }],
    ['libros', { en: [-2.5, 0.01, 0.9], n: 6, semilla: 3 }],
    ['caja', { en: [-2.55, 0, 1.75], tam: [0.6, 0.4, 0.5], tipo: 'carton', gira: -12, color: '#b98d58' }],
    ['libros', { en: [-2.55, 0.4, 1.75], n: 3, semilla: 8 }],
  ],
  banco: {
    centro: [0.4, 0, 0.6],
    figurantes: [[-0.4, 0, 0.8], [1.8, 0, 1.0]],
    camaras: [
      // plano 10 / 17: primer del hacker con su pantalla verde (a su derecha)
      { pos: [-0.72, 1.5, 2.75], mira: [-0.02, 1.22, 0.9], focal: 38 },
      // plano 17: la ráfaga acaba en el reloj
      { a: 'reloj_guarida', alto: 2.4, lado: -14, altura: -4, focal: 40 },
      // plano 19: conjunto del hacker y el espía junto a la puerta
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: -6, altura: 10, apunta: 0.42, focal: 28 },
      // plano 17: la pantalla «TOP SECRET» con el hacker al lado
      { pos: [-0.55, 1.45, 2.3], mira: [0.15, 1.18, 0.45], focal: 40 },
    ],
  },
};
