import '../piezas/aula-pupitre.js';

// AULA: sala de clase vista desde el lado del profesor (cámara en +Z mirando al fondo). Ventana a la izquierda.
export default {
  luz: { base: 'dia', sol: { az: 262, el: 34, color: [1.0, 0.9, 0.7], fuerza: 1.35 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 10, fondo: 8, alto: 4, pared: '#d9893b', suelo: 'tablones', techo: '#ecd29a',
    zocalo: '#f1e2b8', zocaloAlto: 0.8, sombra: true,
    huecos: [
      { pared: 'izq', x: -1.5, y: 0.95, ancho: 2.6, alto: 1.9 },
      { pared: 'der', x: -0.5, y: 0, ancho: 1.0, alto: 2.1 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 90, alto: 22, base: -2, color: '#5fae48', bruma: 0.3 },
    { tipo: 'ciudad', distancia: 160, alto: 26, base: -2, bruma: 0.4 },
  ],
  marcas: {
    prof: [1.2, 0.5, -2.6], pizarra_sitio: [-1.4, 0.5, -2.6], ruben: [-1.0, 0, 0.3], tito: [1.0, 0, 0.3],
    entrada: [4.2, 0, -0.5], botin_sitio: [2.3, 0.5, -2.8], centro: [0, 0, -1],
  },
  piezas: [
    // tarima y fondo
    ['tarima', { en: [0, 0, -2.4], ancho: 5, fondo: 3, color: '#b98a55', faldon: '#b3202c', id: 'tarima' }],
    ['pizarra', { en: [-1.4, 0.95, -3.97], pie: false, ancho: 2.5, alto: 1.35, texto: '2nd PLACE PAYS TOO · GETS NOTHING', marco: '#5b3a29', id: 'pizarra' }],
    ['cartel', { en: [1.3, 2.7, -3.97], tipo: 'pared', texto: '$204', ancho: 2.3, altoCartel: 1.05, fondo: '#0f8a5f', colorTexto: '#ffe14a', id: 'cartel204' }],
    ['reloj_pared', { en: [3.95, 3.15, -3.97], radio: 0.34, hora: 10.1, anda: false }],
    ['banderines', { en: [-4.6, 3.75, -3.9], largo: 9.2, n: 18, caida: 0.35 }],
    ['cuadro', { en: [3.05, 2.15, -3.97], tipo: 'paisaje', ancho: 0.9, alto: 0.7, marco: '#4a2c14', semilla: 2 }],
    ['cuadro', { en: [-3.9, 2.35, -3.97], tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#4a2c14', semilla: 3 }],
    ['cuadro', { en: [3.9, 1.8, -3.97], tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: '#4a2c14', semilla: 5 }],
    ['atril', { en: [-2.05, 0.5, -3.0], texto: 'ECON', gira: 14 }],
    ['planta', { en: [3.3, 0, -3.4], alto: 1.5, semilla: 2 }],
    ['planta', { en: [-4.4, 0, -3.5], alto: 1.5, semilla: 4 }],
    ['estanteria', { en: [4.35, 0, -3.8], ancho: 1.0, alto: 2.2, semilla: 3 }],
    ['estanteria', { en: [-3.0, 0, -3.8], ancho: 1.0, alto: 1.5, baldas: 3, semilla: 8 }],
    // lado izquierdo: ventana con cortinas
    ['ventana', { en: [-4.99, 0.95, -1.5], gira: 90, ancho: 2.6, alto: 1.9, marco: '#f7f2e6', cortinas: '#c0392b' }],
    ['cortina', { en: [-4.98, 0, -2.95], gira: 90, ancho: 0.7, alto: 3.2, color: '#c0392b' }],
    ['cortina', { en: [-4.98, 0, -0.05], gira: 90, ancho: 0.7, alto: 3.2, color: '#c0392b' }],
    ['mesa_simple', { en: [-4.4, 0, -1.5], gira: 90, ancho: 1.8, fondo: 0.5, alto: 0.85, color: '#9a6535' }],
    ['jarron', { en: [-4.4, 0.85, -1.5], alto: 0.5, color: '#3d7fd9', franja: '#f6c32c' }],
    // lado derecho: puerta (entrada) y calculadora
    ['puerta_oficina', { en: [4.99, 0, -0.5], gira: -90, color: '#5b3a29', marco: '#f3efe6', cristal: false }],
    ['mesa_simple', { en: [3.2, 0, -1.75], ancho: 1.1, fondo: 0.7, alto: 0.75, color: '#a56c3a', mantel: '#e8c53b' }],
    ['calculadora', { en: [3.2, 0.75, -1.75], texto: '$21', color: '#39405a', id: 'calc', escala: 0.9 }],
    // escritorio del profesor (suelo, a la izquierda)
    ['escritorio', { en: [-3.5, 0, -2.4], gira: 25, color: '#a56c3a' }],
    ['libros', { en: [-3.5, 0.75, -2.4], n: 4 }],
    ['papelera', { en: [-2.7, 0, -1.4] }],
    // luz
    ['lampara', { tipo: 'techo', en: [-2.2, 4, -1.2], alto: 0.9, color: '#d9d2c0', fuerza: 1.7, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [1.2, 4, -2.0], alto: 0.9, color: '#d9d2c0', fuerza: 2.4, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [0.2, 4, 2.0], alto: 0.9, color: '#d9d2c0', fuerza: 1.2, alcance: 7 }],
    // suelo: alfombra y pupitres de los lados (primer término)
    ['alfombra', { en: [0, 0.02, 0.1], ancho: 3.4, largo: 2.6, color: '#2a5fa8', borde: '#f2c230', motivo: '#1f4a86' }],
    ['aula_pupitre', { en: [-3.5, 0, 0.2], color: '#c98a3e', asiento: '#2e6fd0' }],
    ['aula_pupitre', { en: [-3.5, 0, 1.7], color: '#c98a3e', asiento: '#c0392b' }],
    ['aula_pupitre', { en: [-2.3, 0, 0.2], color: '#c98a3e', asiento: '#f2c230' }],
    ['aula_pupitre', { en: [-2.3, 0, 1.7], color: '#c98a3e', asiento: '#2e6fd0' }],
    ['aula_pupitre', { en: [2.6, 0, 1.2], color: '#c98a3e', asiento: '#e17a2c' }],
    ['aula_pupitre', { en: [3.8, 0, 1.2], color: '#c98a3e', asiento: '#2e6fd0' }],
    ['aula_pupitre', { en: [3.0, 0, 2.8], color: '#c98a3e', asiento: '#c0392b' }],
    ['aula_pupitre', { en: [-3.5, 0, 3.2], color: '#c98a3e', asiento: '#f2c230' }],
    // el botín (oculto de reposo)
    ['saco_dinero', { en: [2.0, 0.5, -3.0], id: 'saco', alto: 0.95, abierto: true }],
    ['fajos', { en: [2.65, 0.5, -2.75], id: 'botin', n: 18, tam: 0.4 }],
  ],
  montar(plato) {
    plato.reposo(plato.piezas.saco, { visible: false });
    plato.reposo(plato.piezas.botin, { visible: false });
    plato.piezas.saco.visible = false;
    plato.piezas.botin.visible = false;
  },
  banco: {
    centro: [0.3, 1.4, -1.5], amplitud: 7, figurantes: [[1.2, 0.5, -2.6], [-1.0, 0, 0.3]],
    camaras: [
      { pos: [1.2, 1.65, -0.5], mira: [1.2, 1.75, -2.6], focal: 35 },                     // plano 1/3/4: medio del prof
      { pos: [0.4, 1.7, 3.6], mira: [0.2, 1.7, -2.6], focal: 24 },                        // general desde la cámara habitual
      { pos: [-0.6, 1.6, 0.9], mira: [-0.1, 1.55, -2.8], focal: 30 },                    // plano 5: lado pizarra, con la pizarra y el prof
      { pos: [-3.6, 1.7, 1.2], mira: [1.0, 1.5, -2.8], focal: 30 },                       // plano 5 (más al lado)
      { pos: [0.4, 1.5, 1.9], mira: [1.7, 1.5, -2.6], focal: 32 },                        // 11/22/23: prof + calc/botín
    ],
  },
};
