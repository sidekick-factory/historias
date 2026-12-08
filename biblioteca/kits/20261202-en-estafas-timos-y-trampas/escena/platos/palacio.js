// Plató palacio: el salón del trono de cuento que describe el email del «príncipe» (planos 4, 5 y 9).
// Paredes fucsia, columnas doradas, alfombra roja hasta el trono, cortinas, candelabros, pilas de oro, cofre y el
// retrato del tío muerto. Mira a +Z; el trono al fondo en el centro.
import '../piezas/palacio-retrato.js';

const ORO = '#f2c230';
const PARED_Z = -5.5;

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 28, el: 52, color: [1.0, 0.82, 0.5], fuerza: 1.25 },
    ambiente: { cielo: [0.62, 0.42, 0.36], suelo: [0.42, 0.26, 0.3] },
    grado: { saturacion: 1.18, contraste: 1.08, vineta: 0.22, resplandor: 0.65 },
  },
  sala: {
    ancho: 11, fondo: 11, alto: 6.6,
    pared: '#d81b74',
    suelo: { tipo: 'baldosa', color: '#f0d39a' },
    techo: '#7d1240',
    zocalo: '#e0a82e', zocaloAlto: 0.45,
    sombra: true,
  },
  marcas: {
    principe: [0, 0, -2.25],
    trono: [0, 0, -3.95],
    oro: [1.4, 0, -1.7],
    cofre: [-1.55, 0, -1.05],
    retrato: [-3.4, 2.2, PARED_Z + 0.02],
    centro: [0, 0, -2.4],
  },
  piezas: [
    // fondo: trono, cortinas, tapices, columnas, retrato
    ['trono', { en: [0, 0, -3.95], alto: 2.9, ancho: 1.25, color: '#d0182c', id: 'trono' }],
    ['cortina', { en: [0, 0, PARED_Z + 0.03], ancho: 4.2, alto: 6.4, abierta: true, color: '#e02a32', barra: ORO }],
    ['tapiz', { en: [0, 6.1, PARED_Z + 0.05], escala: 1.45, color: '#a3122a', color2: ORO, emblema: 'corona' }],
    ['columna', { en: [-2.45, 0, PARED_Z + 0.45], alto: 6.6, radio: 0.4, color: ORO }],
    ['columna', { en: [2.45, 0, PARED_Z + 0.45], alto: 6.6, radio: 0.4, color: ORO }],
    ['columna', { en: [-5.0, 0, PARED_Z + 0.45], alto: 6.6, radio: 0.4, color: ORO }],
    ['columna', { en: [5.0, 0, PARED_Z + 0.45], alto: 6.6, radio: 0.4, color: ORO }],
    ['columna', { fila: { desde: [-5.0, 0, -1.6], hasta: [-5.0, 0, 2.6], n: 2 }, alto: 6.6, radio: 0.4, color: ORO }],
    ['columna', { fila: { desde: [5.0, 0, -1.6], hasta: [5.0, 0, 2.6], n: 2 }, alto: 6.6, radio: 0.4, color: ORO }],
    ['palacio-retrato', { en: [-3.7, 2.35, PARED_Z + 0.01], escala: 1.15, id: 'retrato' }],
    ['tapiz', { en: [3.7, 4.5, PARED_Z + 0.05], escala: 1.15, color: '#1f7a5a', color2: ORO, emblema: 'moneda' }],
    ['estandarte', { en: [-3.7, 5.9, PARED_Z + 0.05], ancho: 1.3, alto: 1.4, color: '#e0a82e', color2: '#c0392b', emblema: 'corona' }],
    ['vidriera', { en: [-5.48, 1.2, -0.0], gira: 90, ancho: 1.5, alto: 3.4, color: ORO, luz: true, semilla: 2 }],
    ['vidriera', { en: [5.48, 1.2, -0.0], gira: -90, ancho: 1.5, alto: 3.4, color: ORO, luz: true, semilla: 5 }],
    ['cortina', { en: [-5.48, 0, -3.3], gira: 90, ancho: 1.4, alto: 6.4, color: '#e02a32', barra: ORO }],
    ['cortina', { en: [5.48, 0, -3.3], gira: -90, ancho: 1.4, alto: 6.4, color: '#e02a32', barra: ORO }],
    // suelo: alfombra roja hasta la tarima
    ['alfombra', { en: [0, 0.015, 1.4], ancho: 2.3, largo: 8.4, color: '#e0242c', borde: ORO, motivo: '#a51520' }],
    ['alfombra', { en: [-3.4, 0.012, -2.2], ancho: 2.4, largo: 2.2, redonda: true, color: '#e0a82e' }],
    // candelabros a los lados del trono y del retrato (charcos de luz)
    ['candelabro', { en: [-1.55, 0, -3.55], escala: 1.25, fuerza: 1.6, alcance: 4.5 }],
    ['candelabro', { en: [1.55, 0, -3.55], escala: 1.25, fuerza: 1.6, alcance: 4.5 }],
    ['candelabro', { en: [-2.7, 0, -4.6], fuerza: 1.4, alcance: 4 }],
    ['candelabro', { en: [3.0, 0, -0.4], fuerza: 1.3, alcance: 4 }],
    ['lampara', { en: [0, 6.6, -1.2], tipo: 'techo', alto: 1.3, color: ORO, fuerza: 1.4, alcance: 7, colorLuz: '#ffd27a' }],
    // el oro: pilas a los lados (oro3 oculta en reposo), montones y cofre
    ['lingotes', { en: [-1.2, 0.01, -2.45], n: 15, tam: 0.42, id: 'oro1' }],
    ['lingotes', { en: [1.35, 0.01, -1.95], n: 21, tam: 0.42, id: 'oro2' }],
    ['lingotes', { en: [1.75, 0.01, -1.2], n: 15, tam: 0.42, gira: -12, id: 'oro3' }],
    ['monedas', { en: [0.75, 0.01, -1.2], tipo: 'monton', n: 40, semilla: 3 }],
    ['monedas', { en: [-0.85, 0.01, -1.75], tipo: 'monton', n: 22, semilla: 8 }],
    ['monedas', { en: [2.55, 0.01, -2.6], tipo: 'pilas', n: 30, semilla: 2 }],
    ['monedas', { en: [-2.3, 0.01, -0.55], tipo: 'monton', n: 18, semilla: 5 }],
    ['cofre_tesoro', { en: [-1.55, 0.01, -1.05], gira: 18, ancho: 1.0, abierto: true, angulo: 0, id: 'cofre' }],
    ['saco_dinero', { en: [-2.45, 0.01, -1.9], gira: 15, alto: 0.8, abierto: true }],
    ['saco_dinero', { en: [2.7, 0.01, -1.6], gira: -20, alto: 0.7 }],
    ['diamante', { en: [-0.75, 0.43, -3.15], tam: 0.32 }],
    ['jarra', { en: [0.75, 0.43, -3.2], tipo: 'copa' }],
    ['fajos', { en: [-2.05, 0.01, -3.05], n: 8, tam: 0.34 }],
    ['jarron', { en: [-4.75, 0.01, -4.2], alto: 1.0, color: ORO, franja: '#c0392b', flores: true }],
    ['jarron', { en: [4.3, 0.01, -4.6], alto: 1.0, color: ORO, franja: '#c0392b', flores: true }],
  ],
  montar(plato) {
    plato.piezas.oro3.visible = false;     // la saca el plano 9 (piezas.oro3.visible = true en alFotograma)
  },
  banco: {
    centro: [0, 0, -2.4],
    figurantes: [[0, 0, -2.25], [-3.0, 0, -1.4]],
    camaras: [
      { a: [0, 1.3, -2.5], alto: 5.4, lado: 0, altura: 11, focal: 32 },                    // 4: conjunto del trono con el príncipe
      { a: 'figurante1', plano: 'primer', lado: -8, focal: 50 },                          // 5: primer del príncipe
      { pos: [1.05, 1.75, 0.6], mira: [1.45, 0.3, -1.65], focal: 40 },                // 9: detalle del oro (con oro3 oculta)
      { pos: [-3.7, 2.15, -0.7], mira: [-3.7, 2.2, -5.5], focal: 50 },            // 9: retrato
      { pos: [-0.95, 1.6, 1.5], mira: [-1.5, 0.0, -0.6], focal: 40 },           // 9: cofre (cerrado)
    ],
  },
};
