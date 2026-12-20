// Garaje de casa de un radioaficionado (San Francisco, EE. UU., 1981): sala de 8 × 6 × 3,2 m con paredes verde azulado, suelo de tablones, banco con radio y ordenador, ventana lateral con antena yagi en el tejado y una montaña de cajas «44».
//
// MARCAS:   aficionado [-1.2,0,0.3]  colega [1.3,0,0.5]  banco [0.2,0,-2.2]  cajas [-2.4,0,-2.0]  puerta [3.2,0,0.8]  silla [0.2,0,-1.4]
// IDS:      cajas (montaña «44», garaje_cajas44), pc (ordenador, pantalla «44.0.0.0/8»), radio (garaje_radio: partes.dial, partes.aguja),
//           antena (garaje_antena: partes.yagi gira en Y, partes.yagi2), anio (cartel «1981» sobre la puerta), silla (silla_oficina),
//           hoja_puerta (puerta_interior: partes.hoja gira en Y, abierta 150° de reposo), flexo, papelera, ventana, rayos (haces de sol, OCULTOS de reposo)
// LUCES:    interior_calido (1–4) · noche (12–13) · amanecer (20, 22, 23). Para el sol rasante del amanecer sobre las cajas usar
//           luz: { base: 'amanecer', sol: { az: 88, el: 9 } } y `piezas.rayos.visible = true` en alFotograma.
import '../piezas/garaje-cajas44.js';
import '../piezas/garaje-antena.js';
import '../piezas/garaje-radio.js';
import '../piezas/garaje-decorado.js';

const TEAL = '#1f93a0', TEAL2 = '#17808f', OCRE = '#e2972f';

export default {
  luz: { base: 'interior_calido', grado: { saturacion: 1.22, contraste: 1.1, vineta: 0.26 } },
  cielo: { nubes: 4 },
  suelo: { textura: 'hierba', y: -0.05 },
  fondos: [{ tipo: 'colinas', distancia: 300, alto: 50, base: -3 }, { tipo: 'ciudad', distancia: 420, alto: 60, base: -4 }],
  sala: {
    ancho: 8, fondo: 6, alto: 3.2,
    pared: TEAL, pared_fondo: TEAL, pared_izq: TEAL2, pared_der: OCRE,
    suelo: { tipo: 'tablones', color: '#c47a3c' },
    techo: { tipo: 'madera', color: '#c58a4a' },
    zocalo: '#f2e6c4', zocaloAlto: 0.14,
    sombra: true,
    huecos: [
      { pared: 'der', x: -1.55, y: 0.8, ancho: 2.5, alto: 2.0 },   // ventana grande (x crece hacia la cámara)
      { pared: 'der', x: 0.8, y: 0, ancho: 0.95, alto: 2.05 },    // puerta lateral
    ],
  },
  marcas: {
    aficionado: [-1.2, 0, 0.3], colega: [1.3, 0, 0.5], banco: [0.2, 0, -2.2],
    cajas: [-2.4, 0, -2.0], puerta: [3.2, 0, 0.8], silla: [0.2, 0, -1.4],
  },
  piezas: [
    // --- exterior: tejado con antena, árbol y arbusto
    ['garaje_antena', { en: [6.3, 0, -1.9], escala: 1.25, ancho: 4.2, cresta: 1.2, mastil: 3.0, id: 'antena' }],
    ['arbol', { en: [8.5, 0, 3.5], alto: 6, tipo: 'redondo', semilla: 3 }],
    ['arbusto', { en: [5.4, 0, 0.9], escala: 1.3 }],
    // --- ventana y puerta lateral (pared derecha)
    ['ventana', { en: [4.0, 0.8, -1.55], gira: -90, ancho: 2.5, alto: 2.0, marco: '#f7f0dc', cortinas: '#d6492a', cristal: false, id: 'ventana' }],
    ['puerta_interior', { en: [3.99, 0, 0.8], gira: -90, abierta: 150, color: '#e0572b', marco: '#f7f0dc', id: 'hoja_puerta' }],
    ['cartel', { tipo: 'pared', en: [3.98, 2.65, 0.8], gira: -90, texto: '1981', ancho: 1.6, altoCartel: 0.55, fondo: '#d62f2f', colorTexto: '#fff3cf', id: 'anio' }],
    // --- fondo: portón, tablero, estantes, panel QSL, reloj
    ['garaje_porton', { en: [2.7, 0, -2.99], ancho: 2.2, alto: 2.4, color: '#f2b83a' }],
    ['garaje_tablero', { en: [-0.35, 1.55, -2.99], ancho: 1.8, alto: 1.1 }],
    ['garaje_qsl', { en: [1.35, 1.65, -2.99], ancho: 1.2, alto: 0.9 }],
    ['estante', { en: [-0.35, 1.35, -2.84], ancho: 1.6, lleno: true, semilla: 2 }],
    ['reloj_pared', { en: [1.35, 2.85, -2.99], radio: 0.25, hora: 3.5, anda: false }],
    ['cuadro', { en: [-0.35, 2.78, -2.99], ancho: 0.8, alto: 0.4, tipo: 'mapa', semilla: 3 }],
    // --- banco de trabajo y equipo
    ['garaje_banco', { en: [0.2, 0, -2.2], id: 'banco_obj' }],
    ['ordenador', { en: [-0.45, 0.78, -2.35], pantalla: 'texto', texto: '44.0.0.0/8', acento: '#5cf2c2', luz: true, fuerza: 1.4, id: 'pc' }],
    ['garaje_radio', { en: [0.85, 0.78, -2.25], id: 'radio' }],
    ['lampara_flexo', { en: [1.5, 0.78, -2.1], color: '#e23b3b', id: 'flexo' }],
    ['libros', { en: [-1.0, 0.78, -2.2], n: 5, semilla: 3 }],
    ['jarra', { en: [-0.95, 0.78, -1.95], tipo: 'jarra', color: '#f2b83a' }],
    ['silla_oficina', { en: [0.2, 0, -1.4], color: '#e23b3b', id: 'silla' }],
    ['papelera', { en: [1.6, 0, -1.3], escala: 1.4, color: '#2d6fd6', papeles: 5, id: 'papelera' }],
    // --- cajas «44»
    ['garaje_cajas44', { en: [-2.4, 0, -2.0], id: 'cajas' }],
    // --- lado derecho: sofá, estantería metálica, escalera, bidones
    ['estanteria', { en: [3.78, 0, 2.3], gira: -90, ancho: 1.3, alto: 2.0, color: '#d9c7a6', semilla: 4 }],
    ['sofa', { en: [-3.4, 0, 1.6], gira: 90, ancho: 1.5, color: '#d9534f' }],
    ['planta', { en: [-3.5, 0, 2.7], alto: 1.2, semilla: 2 }],
    ['escalera_mano', { en: [-3.9, 0, 0.1], gira: 90, alto: 2.6 }],
    ['cubo', { en: [-3.5, 0, 0.9], alto: 0.4, color: '#f08a24', agua: null }],
    // --- suelo: alfombra, cables, bolas de papel, cajas pequeñas
    ['alfombra', { en: [0.1, 0.012, 0.9], ancho: 3.0, largo: 2.2, color: '#d6492a', borde: '#f2c230', motivo: '#8f2a1c', gira: 90 }],
    ['regleta', { en: [-1.5, 0.02, -2.3], gira: 8 }],
    ['caja', { en: [2.5, 0, -1.2], tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [2.5, 0.6, -1.2], tam: 0.45, tipo: 'carton', gira: 20 }],
    ['saco', { en: [3.4, 0, -2.0], alto: 0.7 }],
    // --- techo: vigas, bombilla colgante
    ['garaje_vigas', { en: [0, 3.2, 0], n: 4, zIni: -2.2, zFin: 2.4 }],
    ['lampara', { tipo: 'techo', en: [-0.2, 3.2, -0.6], alto: 0.9, color: '#f2b83a', luz: false }],
    ['garaje_prolongacion', { en: [0, 0, 3] }],
    ['garaje_rayos', { en: [0, 0, 0], id: 'rayos' }],
  ],
  banco: {
    centro: [-0.6, 1.2, -1.2],
    amplitud: 8,
    figurantes: [[-1.2, 0, 0.3], [1.3, 0, 0.5]],
    camaras: [
      { a: [-1.4, 1.2, -1.4], alto: 5.4, lado: 4, altura: -12, focal: 28 },               // plano 1
      { a: 'cajas', plano: 'medio', lado: 12, altura: -5, focal: 40 },                     // plano 2
      { pos: [-0.6, 1.3, 2.8], mira: [3.3, 1.3, 0.8], focal: 28 },                    // plano 3
      { a: 'pc', plano: 'medio', lado: -12, focal: 35 },                                   // plano 4
      { pos: [-1.5, 0.5, -0.5], mira: [6.3, 2.6, -1.7], focal: 30 },                         // plano 4 (ráfaga a la ventana)
      { a: [-1.2, 1.5, 0.3], plano: 'primer', lado: 8, focal: 45 },                        // plano 13 (cara)
      { a: 'aficionado', plano: 'medio', lado: 12, focal: 35 },                            // plano 20
      { a: [0.2, 1.5, -0.6], alto: 6.6, lado: -32, altura: -16, focal: 26 },               // plano 22
      { a: 'cajas', plano: 'entero', lado: 10, altura: -14, focal: 30 },                   // plano 23
    ],
  },
  montar(plato) {
    // los haces de sol solo salen en los planos del amanecer (alFotograma: piezas.rayos.visible = true)
    const r = plato.piezas && plato.piezas.rayos;
    if (r && plato.reposo) plato.reposo(r, { visible: false });
  },
};
