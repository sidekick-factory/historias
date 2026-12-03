// Plató «cocina» (plano 21): la cocina de casa, de día, con sol por la ventana. El niño sube a una silla para meter la
// mano en el tarro de galletas de la encimera; su hermano mayor, detrás, se las quita; mamá asoma por la puerta.
// Sala de 7 × 5 m (pared del fondo en z = −2,5). La cámara mira desde +Z.
import { Pieza, tex, texturaPropia } from '../motor/src/motor.js';
import reparto from '../reparto.js';
import '../piezas/cocina-galleta.js';
import '../piezas/cocina-tarro.js';
import '../piezas/cocina-encimera.js';
import '../piezas/cocina-altos.js';
import '../piezas/cocina-nevera.js';
import '../piezas/cocina-pasillo.js';
import '../piezas/cocina-menaje.js';

const ZF = -2.5;               // cara interior de la pared del fondo
const ENC = 0.95;              // alto de la encimera
const PUERTA_X = -2.4, VENTANA_X = 1.46;

// Pared de la cocina: amarillo mantequilla con rayas suaves y florecitas.
const papel = () => texturaPropia('cocina-pared-amarilla', 0.8, 256, (g, w, h) => {
  g.fillStyle = '#ffd66b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe08f'; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, w / 8, h);
  g.fillStyle = '#ffc24a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * w / 4 + w / 16, j * h / 4 + (i % 2) * h / 8 + 12, 4, 0, Math.PI * 2); g.fill(); }
});

// Alicatado blanco y celeste detrás de la encimera (partido por la ventana).
const salpicadero = () => {
  const p = new Pieza('cocina-salpicadero', { tinta: 'suelo' });
  const t = tex.baldosa({ color: '#ffffff', color2: '#bfe8ff', junta: '#9ccbe6', n: 4, metros: 0.6 });
  p.caja({ tam: [0.95, 0.6, 0.012], en: [0.47, ENC, ZF + 0.006], textura: t, sombra: false });
  p.caja({ tam: [1.46, 0.6, 0.012], en: [2.77, ENC, ZF + 0.006], textura: t, sombra: false });
  p.caja({ tam: [1.1, 0.12, 0.012], en: [VENTANA_X, ENC, ZF + 0.006], textura: t, sombra: false });
  return p.fin();
};

const marcas = {
  nino: [0.3, 0.48, -1.6],        // de pie sobre el asiento de la silla (y = alto del asiento)
  hermano: [-0.3, 0, -2.12],     // en el suelo, detrás del niño, entre la nevera y la encimera
  mama: [PUERTA_X, 0, -2.62],     // en el vano de la puerta
  tarro: [0.7, ENC, -2.05],       // donde está el tarro (sobre la encimera)
  centro: [0, 0, -1.5],
};

const camaras = [
  { a: 'nino', plano: 'americano', focal: 35 },                                   // plano 21: americano al niño y el tarro
  { a: 'mama', plano: 'americano', focal: 35 },                                   // p191: ráfaga a mamá en la puerta
  { a: ['nino', 'hermano'], plano: 'americano', focal: 35 },                       // los dos hermanos y el tarro
  { pos: [0.4, 1.55, 3.4], mira: [-0.5, 1.1, -2.0], focal: 22 },                  // general de comprobación
];

export default {
  luz: { base: 'dia', sol: { az: 160, el: 36 } },
  cielo: { nubes: 6 },
  suelo: { textura: 'hierba', y: -0.05 },
  sala: {
    ancho: 7, fondo: 5, alto: 3.0, sombra: true,
    pared: papel(),
    suelo: { tipo: 'baldosa', color: '#fff4dc', color2: '#ff9a6b', junta: '#c7745a', n: 4, metros: 1.6 },
    techo: '#fff7e6', zocalo: '#ffffff', zocaloAlto: 0.1,
    huecos: [
      { pared: 'fondo', x: PUERTA_X, y: 0, ancho: 1.0, alto: 2.1 },
      { pared: 'fondo', x: VENTANA_X, y: 1.08, ancho: 1.1, alto: 1.1 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 120, alto: 22, base: -2, color: '#7cc85a' },
    { tipo: 'bosque', distancia: 60, alto: 10, base: -1 },
  ],
  marcas,
  piezas: [
    // fondo: pasillo, puerta, nevera, encimera, muebles altos
    ['cocina-pasillo', { en: [PUERTA_X, 0, -2.75], ancho: 2.0 }],
    ['puerta_interior', { en: [PUERTA_X, 0, -2.625], abierta: 95, id: 'puerta', color: '#ff8a5c', marco: '#ffffff' }],
    ['cocina-nevera', { en: [-1.25, 0, ZF + 0.36], id: 'nevera' }],
    ['reloj_pared', { en: [-1.25, 2.4, ZF + 0.01], id: 'reloj', hora: 10.5, radio: 0.27, marco: '#e23b3b' }],
    ['cocina-encimera', { en: [1.75, 0, ZF + 0.3], ancho: 3.5, alto: ENC, fregadero: -0.29, fogones: 0.875, id: 'encimera' }],
    [salpicadero, {}],
    ['cocina-altos', { en: [2.8, 1.58, ZF], ancho: 1.36 }],
    ['estante', { en: [0.45, 1.68, ZF + 0.01], ancho: 0.85, semilla: 3 }],
    ['estante', { en: [0.45, 2.18, ZF + 0.01], ancho: 0.85, semilla: 7 }],
    ['ventana', { en: [VENTANA_X, 1.08, -2.625], ancho: 1.1, alto: 1.1, cortinas: '#ff6f61', marco: '#ffffff' }],
    ['jarron', { en: [1.2, 1.08, -2.45], escala: 0.55, color: '#2a7de1' }],
    ['maceta', { en: [1.76, 1.08, -2.45], escala: 0.3, tipo: 'cactus', semilla: 2 }],
    // la historia: el tarro, la silla del niño, galletas sueltas
    ['cocina-tarro', { en: marcas.tarro, id: 'tarro' }],
    ['silla', { en: [0.3, 0, -1.6], id: 'silla', color: '#ffc93c' }],
    ['cocina-galleta', { en: [0.95, ENC, -1.98], tumbada: true }],
    ['cocina-galleta', { en: [1.04, ENC, -2.12], tumbada: true, gira: 70 }],
    ['cocina-galleta', { en: [0.92, ENC + 0.016, -1.99], tumbada: true, mordida: true, gira: 40 }],
    // encimera llena
    ['cocina-menaje', { tipo: 'cucharas', en: [0.12, ENC, -2.33], color: '#2fb35a' }],
    ['cocina-menaje', { tipo: 'botes', en: [2.05, ENC, -2.3] }],
    ['cocina-menaje', { tipo: 'olla', en: [2.49, ENC + 0.015, -2.1], color: '#e23b3b' }],
    ['cocina-menaje', { tipo: 'tetera', en: [2.77, ENC + 0.015, -2.34], color: '#ffc93c' }],
    ['cocina-menaje', { tipo: 'tostadora', en: [3.2, ENC, -2.25], color: '#ff8a7a', gira: -15 }],
    ['cocina-menaje', { tipo: 'cazos', en: [-0.4, 2.28, ZF + 0.01], color: '#2a7de1' }],
    ['cocina-menaje', { tipo: 'cazos', en: [3.49, 1.95, -1.2], gira: -90, color: '#2fb35a' }],
    // techo y paredes
    ['lampara', { tipo: 'techo', en: [0.3, 3.0, -0.9], alto: 0.75, color: '#ff6f61', fuerza: 1.2 }],
    ['cartel', { tipo: 'pared', texto: 'DECEMBER', ancho: 0.5, altoCartel: 0.18, en: [-3.49, 1.75, -0.9], gira: 90, fondo: '#ffffff', colorTexto: '#e23b3b' }],
    ['cuadro', { en: [-3.49, 1.7, -1.9], gira: 90, ancho: 0.7, alto: 0.55, tipo: 'paisaje', semilla: 4 }],
    ['cuadro', { en: [PUERTA_X + 0.1, 1.55, -4.34], ancho: 0.6, alto: 0.75, tipo: 'paisaje', semilla: 6 }],
    ['planta', { en: [-3.05, 0, -1.5], alto: 1.4, semilla: 3, maceta: '#2a7de1' }],
    ['papelera', { en: [-3.15, 0, -0.7], color: '#2fb35a' }],
    ['alfombra', { en: [1.5, 0.012, -1.45], ancho: 1.3, largo: 0.75, color: '#2fb35a', borde: '#ffffff', motivo: '#7ccf3a' }],
    // primer término: la mesa de la cocina
    ['mesa_simple', { en: [-1.5, 0, 0.7], redonda: true, ancho: 1.0, mantel: '#ffffff' }],
    ['cocina-menaje', { tipo: 'frutero', en: [-1.5, 0.75, 0.7], color: '#2a7de1' }],
    ['silla', { en: [-0.78, 0, 0.75], gira: -90, color: '#ffc93c' }],
    // fuera, por la ventana
    ['arbol', { en: [0.6, -0.05, -9], alto: 5.5, semilla: 2, frutos: '#e23b3b' }],
    ['arbol', { en: [3.2, -0.05, -12], alto: 6, semilla: 5 }],
    ['valla', { en: [1.5, -0.05, -6], largo: 8, tipo: 'estacas' }],
  ],
  banco: {
    centro: [0, 0, -1.6],
    figurantes: [marcas.nino, marcas.mama],
    camaras,
    corto: {
      reparto: { nino: reparto.nino, hermano: reparto.hermano, mama: reparto.mama },
      planos: camaras.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: {
          nino: { en: 'nino', mira: 'der', pose: 'sostener', expresion: 'codicia' },
          hermano: { en: 'hermano', mira: 'der', pose: 'sostener', expresion: 'pillo' },
          mama: { en: 'mama', mira: 'der', pose: 'jarras', expresion: 'sospecha' },
        },
      })),
    },
  },
};
