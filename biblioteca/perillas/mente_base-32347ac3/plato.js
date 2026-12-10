// Plató «mente»: estudio de explicación abstracto, sin país ni época. Suelo liso, podios, balanza y torre de atrezo.
export default {
  luz: 'dia',
  cielo: { nubes: 4 },
  suelo: '#8fd3c4',
  fondos: [{ tipo: 'colinas', distancia: 300, alto: 40, base: -3, color: '#7fb8e8' }],
  marcas: {
    centro: [0, 0, 0],
    ruben: [-2.0, 0, 0.8],
    tito: [2.0, 0, 0.8],
    balanza_sitio: [-4.2, 0, -2.5],
    torre_sitio: [4.2, 0, -2.5],
  },
  piezas: [
    ['alfombra', { en: [0, 0.01, 0], ancho: 7, largo: 4.5 }],
    ['pizarra', { en: [0, 0, -5.5], pie: true, texto: '?', escala: 2, id: 'pizarra' }],
    ['balanza', { en: [-4.2, 0, -2.5], escala: 1.6, id: 'balanza' }],
    ['torre', { en: [4.2, 0, -2.5], alto: 4, escala: 0.8, id: 'torre', techo: true }],
    ['podio', { en: [0, 0, -8], id: 'podio' }],
    ['diamante', { en: [-7, 0, -5], id: 'diamante' }],
    ['lampara', { en: [0, 3.2, -3], tipo: 'techo' }],
    ['maceta', { en: [-7.5, 0, 1] }],
    ['maceta', { en: [7.5, 0, 1] }],
    ['libros', { en: [7, 0, -5] }],
  ],
  banco: { centro: [0, 1, -2], amplitud: 14 },
};
