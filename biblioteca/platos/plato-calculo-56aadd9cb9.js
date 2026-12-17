// calculo — la pizarra del escriba (Roma, Italia, 330)
import '../piezas/calendario.js';
import '../piezas/calculo-pizarra.js';
import '../piezas/calculo-linea.js';
import '../piezas/calculo-pergaminos.js';

// Estudio nocturno de un escriba romano: sala de 9 x 7 m (fondo en z = -3.5, sin techo para que las hojas del calendario vuelen),
// pizarra de tiza con cuentas + línea del tiempo (bolita verde «25 MAR» y bolita roja), calendario gigante de 9 hojas,
// ventana con la Roma nocturna, mesa con pergaminos y compás, lámparas y antorchas que dan charcos cálidos.
export default {
  luz: { base: 'noche', sol: { az: 18, el: 52, color: [0.55, 0.66, 1.0], fuerza: 0.8 }, ambiente: { cielo: [0.22, 0.27, 0.62], suelo: [0.2, 0.15, 0.4] },
    puntuales: 1.3, grado: { saturacion: 1.2, vineta: 0.3 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tablones', color: '#5a3820' }, y: -0.03 },
  fondos: [
    { tipo: 'colinas', distancia: 360, alto: 40, base: -2, color: '#243a7a', color2: '#1a2a63' },
    { tipo: 'ciudad', distancia: 200, alto: 34, base: -3, luces: true, encendidas: 0.55 },
  ],
  sala: {
    ancho: 9, fondo: 7, alto: 4.4, pared: { tipo: 'enlucido', color: '#3149b8' }, suelo: { tipo: 'tablones', color: '#7a4a2a' },
    zocalo: '#8a5a2c', zocaloAlto: 0.55,
    huecos: [{ pared: 'fondo', x: 0.95, y: 0.9, ancho: 1.1, alto: 1.9, arco: true }],
  },
  marcas: {
    centro: [0, 0, 0],
    obispo: [-1.2, 0, 0.5], doctor: [1.4, 0, 0.6],
    obispo_cal: [2.0, 0, -2.8],                  // el obispo junto al calendario (para pasar las hojas con la mano)
    pizarra: [-2.0, 1.95, -3.4], calendario: [2.85, 1.55, -3.4],
    linea: [-2.0, 2.3, -3.4], punto_ini: [-3.4, 2.3, -3.3], punto_fin: [-0.6, 2.3, -3.3],
    mesa: [0.1, 0.78, -1.4],
  },
  piezas: [
    // --- fondo: pared de los cálculos ---
    ['calculo_pizarra', { en: [-2.0, 0.8, -3.5], ancho: 3.7, alto: 2.3, id: 'pizarra' }],
    ['calculo_linea', { en: [-2.0, 2.3, -3.402], id: 'linea' }],
    ['calculo_punto', { en: [-3.4, 2.3, -3.3], color: '#2fd05a', id: 'punto_ini' }],
    ['calculo_punto', { en: [-0.6, 2.3, -3.3], color: '#f03a3a', id: 'punto_fin' }],
    ['calendario', { en: [2.85, 0.45, -3.5], ancho: 1.7, alto: 2.2, mes: 'MARZO', dia: 25, hojas: 9, id: 'calendario' }],
    ['calendario', { en: [2.85, 0.45, -3.33], ancho: 1.7, alto: 2.2, mes: 'DICIEMBRE', dia: 25, id: 'calendario_dic' }],
    ['ventana', { en: [0.95, 0.9, -3.5], ancho: 1.1, alto: 1.9, cortinas: '#c0392b' }],
    ['antorcha', { en: [0.05, 2.5, -3.5], fuerza: 1.6, alcance: 5 }],
    ['reloj_pared', { en: [4.05, 2.5, -3.49], radio: 0.26, anda: false }],
    ['estandarte', { en: [-2.0, 4.3, -3.49], ancho: 1.0, alto: 1.0, color: '#b2262e', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [2.85, 4.3, -3.49], ancho: 1.0, alto: 1.0, color: '#c98a1a', color2: '#7b2d8e'.replace('7b2d8e','2c44ae'), emblema: 'sol' }],
    // --- paredes laterales ---
    ['antorcha', { en: [-4.5, 2.2, 0.2], gira: 90, fuerza: 1.5 }],
    ['antorcha', { en: [4.5, 2.2, 0.2], gira: -90, fuerza: 1.5 }],
    ['estanteria', { en: [-4.33, 0, -1.4], gira: 90, ancho: 1.3, alto: 2.4, semilla: 3 }],
    ['estanteria', { en: [-4.33, 0, -2.75], gira: 90, ancho: 1.3, alto: 2.4, semilla: 5 }],
    ['tapiz', { en: [-4.48, 3.0, 1.6], gira: 90, ancho: 1.3, alto: 2.0, color: '#b2262e', color2: '#f2c230', emblema: 'sol' }],
    ['cuadro', { en: [-4.47, 1.7, 2.6], gira: 90, tipo: 'mapa', ancho: 1.1, alto: 0.9, semilla: 4 }],
    ['estanteria', { en: [4.33, 0, -1.2], gira: -90, ancho: 1.4, alto: 2.2, semilla: 8 }],
    ['cuadro', { en: [4.47, 1.9, 1.4], gira: -90, tipo: 'abstracto', ancho: 1.2, alto: 0.9, semilla: 2 }],
    ['maceta', { en: [4.0, 0, 2.2], alto: 1.2 }],
    // --- lámparas de pie: los charcos cálidos ---
    ['lampara', { tipo: 'pie', en: [-4.0, 0, -0.4], color: '#d4872e', fuerza: 2.0, alcance: 8 }],
    ['lampara', { tipo: 'pie', en: [4.0, 0, -2.9], color: '#e0572e', fuerza: 2.0, alcance: 8 }],
    // --- mesa con pergaminos, compás y arena ---
    ['mesa', { en: [0.1, 0, -1.4], largo: 2.0, ancho: 0.9, color: '#9a5a2a' }],
    ['calculo_pergaminos', { en: [0.0, 0.78, -1.4], escala: 1.5 }],
    ['calculo_arena', { en: [0.75, 0.78, -1.45] }],
    ['candelabro', { en: [-0.65, 0.78, -1.6], palmatoria: true, fuerza: 1.2, alcance: 4 }],
    ['libros', { en: [0.45, 0.78, -1.25], n: 4, semilla: 3 }],
    ['silla', { en: [0.1, 0, -2.15], color: '#8a4a2a' }],
    // --- suelo y primer término ---
    ['alfombra', { en: [0.1, 0.012, 0.3], ancho: 2.6, largo: 5.4, gira: 90, color: '#b23a22', borde: '#f2c230', motivo: '#7a1f1a' }],
    ['escalera_mano', { en: [-4.1, 0, -2.45], alto: 3, inclina: 10 }],
    ['taburete', { en: [-3.3, 0, -1.8] }],
    ['libros', { en: [-3.3, 0.45, -1.8], n: 3, semilla: 6 }],
    ['libros', { en: [-3.6, 0, -0.9], n: 5, semilla: 2 }],
    ['cofre', { en: [3.3, 0, -1.6], gira: -18, color: '#8a4a28' }],
    ['barril', { en: [3.9, 0, -0.6], alto: 0.95 }],
    ['saco', { en: [3.55, 0, 0.0], alto: 0.7 }],
    ['jarra', { en: [-3.0, 0, 0.1], tipo: 'anfora' }],
    ['cubo', { en: [-2.9, 0, -0.4], agua: null }],
    ['caja', { en: [3.0, 0, 1.2], tam: 0.7, tipo: 'madera' }],
  ],
  montar(plato) {
    // el calendario de diciembre queda escondido delante del de marzo: el plano 16 lo enseña con `visible = true`
    plato.piezas.calendario_dic.visible = false;
  },
  banco: {
    centro: [0, 1.5, -1], amplitud: 8,
    figurantes: [[-1.2, 0, 0.5], [1.4, 0, 0.6]],
    camaras: [
      { a: 'figurante1', plano: 'medio', focal: 40, lado: 8 },                    // planos 11 y 16: medio del obispo
      { pos: [-2.0, 2.2, -1.4], mira: [-2.0, 2.2, -3.4], focal: 35 },                                 // plano 12 y 13: la línea y las bolitas
      { pos: [2.85, 1.6, -0.8], mira: [2.85, 1.55, -3.4], focal: 35 },                                  // planos 13 y 14: el calendario
      { pos: [0.1, 1.4, 3.2], mira: [0.1, 1.1, -1], focal: 28 },    // plano 15: obispo y doctor
      { a: [0, 1.4, -1], alto: 7.5, apunta: 0.5, lado: 14, altura: 6, focal: 30 },// general
    ],
  },
};
