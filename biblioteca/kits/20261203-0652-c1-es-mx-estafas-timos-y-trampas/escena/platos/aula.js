import '../piezas/aula-marcador.js';
import '../piezas/aula-atril.js';
import '../piezas/aula-pupitre.js';

// AULA: el frente de un salón de clases universitario visto desde los pupitres (cámara en +Z mirando al fondo).
// Ventana grande en la pared izquierda (por ahí entra el sol; cada plano cambia la luz con su propio `luz`).
const MARC = [2.0, 0.5, -2.6];   // todos los marcadores comparten esta marca
const cifras = { m204: '$204', m19: '$19', m18: '$18', m20: '$20', m21: '$21', m203: '$203' };
const ZF = -4.47;                // cara interior de la pared del fondo (+ un poco)

export default {
  luz: { base: 'interior_calido', sol: { az: 268, el: 30, color: [1.0, 0.92, 0.75], fuerza: 1.6 } },
  cielo: { nubes: 7 },
  sala: {
    ancho: 10, fondo: 9, alto: 4.2, pared: '#4a95e0', suelo: 'tablones', techo: '#e9e3d2',
    zocalo: '#f1ead4', zocaloAlto: 0.9, sombra: true,
    huecos: [
      { pared: 'izq', x: -1.3, y: 0.9, ancho: 3.2, alto: 2.2 },
      { pared: 'der', x: -1.0, y: 0, ancho: 1.0, alto: 2.1 },
      { pared: 'fondo', x: -3.6, y: 1.15, ancho: 1.6, alto: 1.9 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 90, alto: 22, base: -2, color: '#5fae48', bruma: 0.3 },
    { tipo: 'ciudad', distancia: 160, alto: 26, base: -2, bruma: 0.4 },
  ],
  marcas: {
    profe: [0, 0.5, -3], atril: [0, 0.5, -2.3], billete: [-1.5, 0.5, -2.6], marcador: MARC,
    beto: [-1.4, 0, 0.6], lupe: [1.4, 0, 0.6], pila: [0.4, 0, -1.1], pizarra: [-1.3, 2.4, -4.4],
  },
  piezas: [
    // tarima y frente
    ['tarima', { en: [0, 0, -3.2], ancho: 6, fondo: 2.4, color: '#b98a55', faldon: '#b3202c', id: 'tarima' }],
    ['aula_atril', { en: [0, 0.5, -2.3], texto: 'SUBASTA', alto: 1.05, id: 'atril' }],
    ['pizarra', { en: [-1.3, 1.75, ZF], pie: false, ancho: 2.4, alto: 1.3, texto: '1º SE LLEVA EL BILLETE\n2º PAGA… Y NADA', marco: '#5b3a29', id: 'pizarra' }],
    ['caja', { en: [-1.5, 0.5, -2.6], tam: [0.9, 0.4, 0.5], tipo: 'madera' }],
    ['billete', { en: [-1.5, 0.9, -2.6], ancho: 1.3, valor: '20', color: '#7ccf7a', id: 'billete20' }],
    ['fajos', { en: [0.4, 0, -1.1], n: 24, tam: 0.45, id: 'pila' }],
    ...Object.entries(cifras).map(([id, texto]) => ['aula_marcador', { en: MARC, texto, id }]),
    // pared del fondo
    ['cartel', { en: [2.0, 3.3, ZF], tipo: 'pared', texto: 'NEGOCIOS 101', ancho: 2.6, altoCartel: 0.6, fondo: '#2b3558', colorTexto: '#ffe14a' }],
    ['reloj_pared', { en: [4.35, 3.5, ZF], radio: 0.34, hora: 10.1, anda: false }],
    ['banderines', { en: [-5.0, 3.95, ZF + 0.1], largo: 10, n: 20, caida: 0.35 }],
        ['cuadro', { en: [3.7, 3.0, ZF], tipo: 'retrato', ancho: 0.6, alto: 0.75, marco: '#4a2c14', semilla: 3 }],
    ['estanteria', { en: [4.35, 0, -4.3], ancho: 1.2, alto: 2.4, semilla: 3 }],
    ['ventana', { en: [-3.6, 1.15, ZF], ancho: 1.6, alto: 1.9, marco: '#f7f2e6', cortinas: '#e0592a' }],
    ['planta', { en: [2.75, 0.5, -3.9], alto: 1.4, semilla: 2 }],
    ['planta', { en: [-2.75, 0.5, -3.9], alto: 1.4, semilla: 4 }],
    // pared izquierda: ventana con cortinas
    ['ventana', { en: [-4.99, 0.9, -1.3], gira: 90, ancho: 3.2, alto: 2.2, marco: '#f7f2e6', cortinas: '#e0592a' }],
    ['cortina', { en: [-4.97, 0, -3.3], gira: 90, ancho: 0.8, alto: 3.4, color: '#e0592a' }],
    ['cortina', { en: [-4.97, 0, 0.7], gira: 90, ancho: 0.8, alto: 3.4, color: '#e0592a' }],
    ['mesa_simple', { en: [-4.4, 0, -1.3], gira: 90, ancho: 2.2, fondo: 0.5, alto: 0.85, color: '#9a6535' }],
    ['jarron', { en: [-4.4, 0.85, -1.3], alto: 0.5, color: '#f2c230', franja: '#c0392b' }],
    ['estante', { en: [-4.97, 2.9, 2.2], gira: 90, ancho: 1.4, semilla: 3 }],
    // pared derecha: puerta
    ['puerta_oficina', { en: [4.99, 0, -1.0], gira: -90, color: '#5b3a29', marco: '#f3efe6', cristal: false }],
    ['cartel', { en: [4.97, 2.6, 0.9], gira: -90, tipo: 'pared', texto: 'AULA 12', ancho: 0.9, altoCartel: 0.3, fondo: '#b3202c', colorTexto: '#ffffff' }],
    ['archivador', { en: [4.5, 0, 2.2], gira: -90, color: '#9aa3b2' }],
    // escritorio del profe
    ['escritorio', { en: [-4.0, 0, -3.3], gira: 15, color: '#a56c3a' }],
    ['libros', { en: [-4.0, 0.75, -3.3], n: 5 }],
    ['silla_oficina', { en: [-4.0, 0, -2.0], gira: 200, color: '#c0392b' }],
    ['papelera', { en: [-2.9, 0, -1.9] }],
    // luces
    ['lampara', { tipo: 'techo', en: [-2.0, 4.2, -1.8], alto: 1.0, color: '#d9d2c0', fuerza: 1.8, alcance: 8 }],
    ['lampara', { tipo: 'techo', en: [1.6, 4.2, -2.4], alto: 1.0, color: '#d9d2c0', fuerza: 2.4, alcance: 8 }],
    ['lampara', { tipo: 'techo', en: [0.2, 4.2, 1.8], alto: 1.0, color: '#d9d2c0', fuerza: 1.4, alcance: 8 }],
    // suelo: alfombra y pupitres a los lados (primer término)
    ['alfombra', { en: [0, 0.02, 0.8], ancho: 3.6, largo: 2.8, color: '#2f7d5b', borde: '#f1ead4', motivo: '#1f5a40' }],
    ['aula_pupitre', { en: [-2.9, 0, -0.4], color: '#c98a3e', asiento: '#f2c230' }],
    ['aula_pupitre', { en: [-4.1, 0, -0.4], color: '#c98a3e', asiento: '#d6423a' }],
    ['aula_pupitre', { en: [-3.3, 0, 1.6], color: '#c98a3e', asiento: '#d6423a' }],
    ['aula_pupitre', { en: [-4.3, 0, 2.8], color: '#c98a3e', asiento: '#f2c230' }],
    ['aula_pupitre', { en: [2.9, 0, -0.4], color: '#c98a3e', asiento: '#d6423a' }],
    ['aula_pupitre', { en: [4.1, 0, -0.4], color: '#c98a3e', asiento: '#f2c230' }],
    ['aula_pupitre', { en: [3.3, 0, 1.6], color: '#c98a3e', asiento: '#f2c230' }],
    ['aula_pupitre', { en: [4.3, 0, 2.8], color: '#c98a3e', asiento: '#d6423a' }],
  ],
  montar(plato) {
    for (const id of ['pila', ...Object.keys(cifras)]) {
      const p = plato.piezas[id];
      plato.reposo(p, { visible: false });
      p.visible = false;
    }
  },
  banco: {
    centro: [0, 1.4, -1.5], amplitud: 8, figurantes: [[0, 0.5, -3], [-1.4, 0, 0.6]],
    camaras: [
      { pos: [0, 1.2, -0.8], mira: [0, 2.0, -3.0], focal: 35 },
      { pos: [0.4, 1.5, 2.2], mira: [0.7, 1.3, -2.0], focal: 28 },
      { pos: [-0.8, 1.6, -0.6], mira: [-1.3, 2.4, -4.4], focal: 32 },
      { pos: [-2.5, 1.4, 3.2], mira: [0, 1.3, -0.5], focal: 30 },
      { pos: [1.7, 1.45, 1.9], mira: [1.4, 1.45, 0.6], focal: 35 },
      { pos: [0.3, 1.4, 0.8], mira: [0.3, 1.4, -2.6], focal: 28 },
      { pos: [0, 1.7, 4.2], mira: [0, 1.7, -2.6], focal: 24 },
      { pos: [-1.5, 1.5, 3.6], mira: [0.5, 1.9, -3.0], focal: 22, balanceo: -4 },
    ],
  },
};
