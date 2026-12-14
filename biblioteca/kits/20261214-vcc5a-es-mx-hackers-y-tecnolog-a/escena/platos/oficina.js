// Despacho de un profesor de matemáticas en un colegio universitario de Lynchburg (Virginia, EE. UU.), 1994: sala beige-terracota con dos mesas, ordenadores CRT beige tipo torre, pizarra de pared con primos y ventana al campus.
// ----------------------------------------------------------------------------------------------------------------
// MARCAS (x, y, z):  prof [0.9, 0, -1.9]  (el profesor, delante de la mesa del ordenador nuevo, a la derecha de la torre)
//                    pc_nuevo [-0.1, 0.75, -2.6]   pc_viejo [-3.0, 0.75, -2.6]   pizarra [2.5, 1.2, -3.4]
//                    silla [-1.0, 0, -1.6] (la silla de la mesa nueva)   hoja [-0.7, 0.75, -2.45] (la hoja tachada)
//                    ventana [-1.65, 1.0, -3.5]  reloj [0.4, 2.5, -3.5]
// IDS:  pc_nuevo   (oficina_pc, estado 'a': 1.33373 con x roja; partes.pant_a / partes.pant_b = "1.33382" con ✓ verde, oculta;
//                   para el plano 22 pon pant_a.visible = false y pant_b.visible = true)
//       pc_viejo   (oficina_pc beige amarillento; partes.pant_a = "= 1.33382" con ✓ verde)
//       pizarra    (la pizarra de pared con los primos)    hoja_tachada (oficina_hoja)     reloj   (reloj_pared, anda)
//       mesa_nueva, mesa_vieja (escritorios)   silla_nueva, silla_vieja   sol_ventana (la ventana)
// Cámaras: pared del fondo en z = -3.5; mira desde +Z. Luz 'dia' (planos 1,3,4,5,10) y 'amanecer' (22).
import '../piezas/oficina-pc.js';
import '../piezas/oficina-telefono.js';
import '../piezas/oficina-hoja.js';
import '../piezas/oficina-menudos.js';

export default {
  luz: { base: 'dia', sol: { az: 205, el: 38 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 8, fondo: 7, alto: 3.2,
    pared: '#e0703a', pared_izq: '#f0b43a', pared_der: '#2c93a8',
    suelo: 'tablones', techo: '#fff1d0', zocalo: '#6b2f18', zocaloAlto: 0.18,
    sombra: true,
    huecos: [{ pared: 'fondo', x: -1.65, y: 1.0, ancho: 1.2, alto: 1.5 }],
  },
  fondos: [
    { tipo: 'colinas', distancia: 220, alto: 60, base: -2, color: '#4f9a6a', color2: '#2f7a8a', bruma: 0.2 },
    { tipo: 'bosque', distancia: 90, alto: 14, base: -1, color: '#3c9a3a' },
  ],
  marcas: {
    prof: [0.9, 0, -1.9], pc_nuevo: [-0.1, 0.75, -2.6], pc_viejo: [-3.0, 0.75, -2.6], pizarra: [2.5, 1.2, -3.4],
    silla: [-1.0, 0, -1.6], hoja: [-0.7, 0.75, -2.45], ventana: [-1.65, 1.0, -3.5], reloj: [0.4, 2.5, -3.5], centro: [0, 0, -2],
  },
  piezas: [
    // suelo
    ['alfombra', { en: [0.2, 0.02, -1.6], ancho: 3.6, largo: 2.4, color: '#1f8aa0', borde: '#f2b21e', motivo: '#c8402a' }],
    ['alfombra', { en: [-3.0, 0.02, -1.7], ancho: 1.8, largo: 1.4, color: '#c8402a', borde: '#f2b21e', motivo: '#8a1f2a' }],
    // pared del fondo, de izquierda a derecha
    ['escritorio', { id: 'mesa_vieja', en: [-3.0, 0, -2.6], ancho: 1.5, color: '#b86a2c', patas: '#4a2a18' }],
    ['oficina_pc', { id: 'pc_viejo', en: 'pc_viejo', color: '#d8c98a', etiqueta: '486', ecuacion: '4195835 / 3145727', resultado: '= 1.33382', marca: 'ok', fondo: '#0b5a30', escala: 0.95 }],
    ['estante', { en: [-3.0, 1.85, -3.49], ancho: 1.5, semilla: 3 }],
    ['cuadro', { en: [-3.7, 2.35, -3.49], tipo: 'retrato', ancho: 0.5, alto: 0.65, marco: '#7a3b1e', semilla: 4 }],
    ['ventana', { id: 'sol_ventana', en: [-1.65, 1.0, -3.5], ancho: 1.2, alto: 1.5, marco: '#fff6e0', cortinas: '#d9382c' }],
    ['planta', { en: [-1.65, 0, -3.1], alto: 1.5, maceta: '#c8402a', color: '#3fae4a', semilla: 4 }],
    ['escritorio', { id: 'mesa_nueva', en: [-0.15, 0, -2.6], ancho: 2.0, color: '#d0842f', patas: '#4a2a18' }],
    ['oficina_pc', { id: 'pc_nuevo', en: 'pc_nuevo', ecuacion: '4195835 / 3145727', resultado: '= 1.33373', marca: 'x', resultado2: '= 1.33382', marca2: 'ok', etiqueta: 'PENTIUM' }],
    ['lampara_flexo', { en: [-0.95, 0.75, -2.85], color: '#f2b21e', gira: 12 }],
    ['oficina_hoja', { id: 'hoja_tachada', en: 'hoja', gira: [0, 14, 0], texto: '1.33382' }],
    ['oficina_taza', { en: [0.55, 0.75, -2.35], color: '#e23b3b' }],
    ['oficina_telefono', { en: [0.62, 0.75, -2.75], gira: -15 }],
    ['oficina_disquetes', { en: [-0.45, 0.75, -2.35], n: 5 }],
    ['libros', { en: [-0.62, 0.75, -2.88], n: 4, semilla: 2 }],
    ['reloj_pared', { id: 'reloj', en: 'reloj', radio: 0.3, hora: 9.5, anda: false, marco: '#2c93a8' }],
    ['cartel', { tipo: 'pared', en: [-0.55, 2.0, -3.49], texto: 'MATEMÁTICAS', ancho: 1.3, altoCartel: 0.32, fondo: '#2c93a8', colorTexto: '#fff6dc' }],
    ['cuadro', { en: [0.6, 2.0, -3.49], tipo: 'mapa', ancho: 0.8, alto: 0.6, marco: '#7a3b1e', semilla: 2 }],
    ['estanteria', { en: [1.25, 0, -3.34], ancho: 0.9, alto: 2.3, baldas: 5, color: '#b86a2c', semilla: 5 }],
    ['pizarra', { id: 'pizarra', en: [2.5, 1.2, -3.49], pie: false, ancho: 1.5, alto: 1.0, marco: '#7a3b1e', texto: '2 3 5 7 11 13\n17 19 29 31 41 43' }],
    ['mesa_simple', { en: [2.5, 0, -3.1], ancho: 1.5, fondo: 0.6, color: '#b86a2c' }],
    ['impresora', { en: [2.15, 0.75, -3.1], color: '#e0d2a2' }],
    ['libros', { en: [2.85, 0.75, -3.1], n: 5, semilla: 7 }],
    ['jarron', { en: [2.55, 0.75, -3.05], alto: 0.36, color: '#d9382c', franja: '#f2b21e' }],
    ['caja', { en: [3.55, 0, -2.5], tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [3.55, 0.6, -2.5], tam: 0.45, tipo: 'carton', gira: 18 }],
    // medio plano
    ['silla_oficina', { id: 'silla_nueva', en: 'silla', gira: 28, color: '#2f5fd8' }],
    ['silla_oficina', { id: 'silla_vieja', en: [-1.75, 0, -1.3], gira: 40, color: '#f2b21e' }],
    ['papelera', { en: [-2.0, 0, -2.9], color: '#2f5fd8', papeles: 5 }],
    ['planta', { en: [3.5, 0, -1.4], alto: 1.2, maceta: '#f2b21e', color: '#2aa84a', semilla: 9 }],
    ['archivador', { en: [-3.7, 0, -1.2], gira: 90, color: '#2f5fd8', cajones: 3 }],
    ['lampara', { tipo: 'techo', en: [0.3, 3.2, -1.6], alto: 0.5, color: '#f2b21e', luz: false }],
    ['lampara', { tipo: 'pie', en: [2.0, 0, -2.3], color: '#d9382c', fuerza: 1.4 }],
    ['estanteria', { en: [-3.82, 0, 0.0], gira: 90, ancho: 1.4, alto: 2.0, semilla: 8, color: '#b86a2c' }],
    ['cuadro', { en: [3.99, 1.9, -1.0], gira: -90, tipo: 'paisaje', ancho: 1.1, alto: 0.8, marco: '#f2b21e', semilla: 6 }],
    ['cartel', { tipo: 'pared', en: [-3.99, 1.9, -1.5], gira: 90, texto: 'HORAS DE OFICINA', ancho: 1.2, altoCartel: 0.3, fondo: '#d9382c' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, -2.6], amplitud: 8,
    figurantes: [[0.9, 0, -1.9], [0, 0, 6]],
    camaras: [
      { a: 'pc_nuevo', plano: 'primer', focal: 35 },
      { a: [1.1, 0.35, -2.5], alto: 5.6, lado: 8, focal: 35 },
      { a: 'pizarra', plano: 'medio', focal: 35 },
      { a: 'hoja_tachada', plano: 'detalle', focal: 35, desplaza: [0.1, 0] },
      { a: 'prof', plano: 'medio', focal: 40 },
      { a: 'pc_viejo', plano: 'medio', focal: 35 },
      { a: 'prof', plano: 'primer', focal: 40 },
      { a: 'prof', plano: 'medio', lado: -8, focal: 40 },
    ],
  },
};
