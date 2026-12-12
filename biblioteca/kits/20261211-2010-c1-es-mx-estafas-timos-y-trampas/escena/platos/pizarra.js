// Un aula de matemáticas de dibujos, con pizarra de tiza enorme al fondo (EE. UU., 2003): pared verde-azulada oscura, suelo de tablones, luz fría de aula.
// Marcas (x, y, z; el suelo es y = 0; la cara de la pizarra está en z = -3,44):
//   pizarra [0,2.4,-3.44] centro del tablero · boleto [-1.5,2.65,-3.4] centro del boleto · premio5 [0,2.65,-3.4] · premio50 [1.3,2.65,-3.4]
//   bote [1.2,3.8,-3.4] (el saco, sobre su repisa a y = 3,45) · cascada [2.9,2.81,-3.4] (boca de la tubería) · caja0 [1.9,0.83,-3.3],
//   caja1 [-0.1,0.83,-3.3], caja2 [-2.1,0.83,-3.3] (las cajitas de premios chicos) · maestro [-2.3,0,-2.2] (el Tendero con el puntero)
//   moneda [0,1.5,-2.6] · cargada [0,1.5,-2.6] · lluvia [0,0,-1.9] (frente de la montaña de monedas) · centro [0,0,-1.5]
// Piezas con id (todo lo móvil arranca OCULTO o APAGADO; el montador lo enseña con `piezas.<id>.visible` / `partes.<x>.visible`):
//   tablero (la pizarra; sin partes) · puntero (en la repisa, mango en x = -1; se estira hacia +X)
//   boleto  partes casilla0..5 (disco numerado; pivote en su centro) y halo0..5 (casilla ENCENDIDA, ocultas: visible = true)
//   premio5 partes texto, flecha, tacha (oculta: visible = true tacha el $5), brillo (oculto)
//   premio50 (TODA la pieza oculta: visible = true) partes texto, flecha, tacha, brillo (oculto: el golpe de «cincuenta»)
//   bote    partes saco (pivote en su esquina de abajo a la derecha: rotation.z = -1,2 inclinado, -1,7 volcado hacia el embudo),
//           rotulo («$5,000,000»), embudo, monedas, monedas2
//   cascada partes chorro (tronco; pivote arriba: scale.y 0→1), chorroH (colector; pivote a la derecha: scale.x 0→1),
//           chorro0, chorro1, chorro2 (bajantes; scale.y 0→1) — todos ocultos —, caja0..2 y monedas0..2 (las cajitas de abajo)
//   moneda y moneda_cargada (OCULTAS; parte disco: rotation.x gira el volado; en la cargada, parte lastre dentro de disco)
//   lluvia  (oculta) partes monton (la montaña, con placa «100,000»), caras0..2 (capas de monedas «$»: position.y las baja)
// Todo es función pura del tiempo si se mueve con `alFotograma`.
import '../piezas/pizarra-tiza.js';
import '../piezas/pizarra-tablero.js';
import '../piezas/pizarra-boleto.js';
import '../piezas/pizarra-premios.js';
import '../piezas/pizarra-bote.js';
import '../piezas/pizarra-cascada.js';
import '../piezas/pizarra-moneda.js';
import '../piezas/pizarra-montana-monedas.js';
import '../piezas/pizarra-aula.js';
import '../piezas/pizarra-puntero.js';

// 'base' = lo que entrega el plató (todo lo móvil oculto). Para fotografiar: 'mecanismo' o 'monedas' (enseña lo oculto).
const MODO = 'base';
const M = MODO === 'mecanismo', C = MODO === 'monedas';
const ZF = -3.44;   // cara de la pizarra
const ZP = ZF + 0.015;

export default {
  luz: { base: 'interior_frio', sol: { az: 6, el: 58, fuerza: 0.7 }, grado: { saturacion: 1.22, contraste: 1.08 } },
  cielo: { nubes: 0 },
  sala: {
    ancho: 9, fondo: 7, alto: 5.5,
    pared: '#2f6f62', suelo: { tipo: 'tablones', color: '#6b3f2b' }, techo: { tipo: 'baldosa', color: '#2d5563' },
    zocalo: '#f3f1e8', zocaloAlto: 0.16, sombra: true,
    huecos: [
      { pared: 'izq', x: -1.6, y: 1.0, ancho: 1.5, alto: 1.9 },
      { pared: 'izq', x: 1.0, y: 1.0, ancho: 1.5, alto: 1.9 },
    ],
  },
  marcas: {
    pizarra: [0, 2.4, ZF], boleto: [-1.5, 2.65, -3.4], premio5: [0, 2.65, -3.4], premio50: [1.3, 2.65, -3.4],
    bote: [1.2, 3.95, -3.4], cascada: [2.9, 2.81, -3.4],
    caja0: [1.9, 0.83, -3.3], caja1: [-0.1, 0.83, -3.3], caja2: [-2.1, 0.83, -3.3],
    maestro: [-2.3, 0, -2.2], moneda: [0, 1.5, -2.6], cargada: [0, 1.5, -2.6], lluvia: [0, 0, -1.9], centro: [0, 0, -1.5],
  },
  piezas: [
    // --- la pizarra y lo que va dibujado en ella ---
    ['pizarra_tablero', { en: [0, 0, ZF], id: 'tablero', zonas: [[-2.5, 3.45, 0.15, 4.55], [0.2, 3.4, 2.3, 4.6], [2.4, 0.5, 3.5, 3.5], [-2.4, 1.85, -0.6, 3.5], [-0.5, 1.75, 0.45, 3.55], [-2.7, 0.5, 3.5, 1.85]] }],
    ['pizarra_boleto', { en: [-1.5, 2.65, ZP], gira: [0, 0, -1.5], id: 'boleto', encendidas: M ? [0, 2, 4] : [] }],
    ['pizarra_premios', { valor: '5', en: [0, 2.65, ZP], id: 'premio5', tachado: M }],
    ['pizarra_premios', { valor: '50', en: [1.3, 2.65, ZP], id: 'premio50', oculta: !M, visibles: M }],
    ['pizarra_bote', { en: [1.2, 3.45, ZP], id: 'bote' }],
    ['pizarra_cascada', { en: [2.9, 2.81, ZP], id: 'cascada', chorros: M }],
    ['pizarra_puntero', { en: [-1.0, 0.36, ZF + 0.1], id: 'puntero', gira: [0, 0, 0] }],
    ['pizarra_moneda', { en: [C ? -1.5 : 0, 1.5, -2.6], id: 'moneda', oculta: !C }],
    ['pizarra_moneda', { cargada: true, en: [C ? 1.5 : 0, 1.5, -2.6], id: 'moneda_cargada', oculta: !C }],
    ['pizarra_montana', { en: [0, 0, -1.9], id: 'lluvia', visible: C }],

    // --- encima de la pizarra ---
    ['cartel', { tipo: 'pared', texto: 'PROBABILIDAD', ancho: 3.4, altoCartel: 0.52, fondo: '#e8b923', colorTexto: '#1c3b3f', en: [0, 5.1, -3.47] }],
    ['reloj_pared', { en: [-3.9, 5.0, -3.47], radio: 0.34, hora: 10.1, anda: false, marco: '#d62f2f' }],
    ['cuadro', { en: [3.9, 4.95, -3.47], ancho: 0.7, alto: 0.55, tipo: 'abstracto', marco: '#f6c32c', semilla: 7 }],
    ['banderines', { en: [-3.5, 5.25, -3.46], largo: 1.8, caida: 0.3 }],
    ['banderines', { en: [1.8, 5.25, -3.46], largo: 1.8, caida: 0.3 }],
    ['pizarra_fluorescente', { en: [-2.2, 5.5, -2.4] }],
    ['pizarra_fluorescente', { en: [0.2, 5.5, -2.4] }],
    ['pizarra_fluorescente', { en: [2.6, 5.5, -2.4] }],

    // --- paredes laterales ---
    ['ventana', { en: [-4.5, 1.0, -1.6], gira: 90, ancho: 1.5, alto: 1.9, cortinas: '#d9533f' }],
    ['ventana', { en: [-4.5, 1.0, 1.0], gira: 90, ancho: 1.5, alto: 1.9, cortinas: '#d9533f' }],
    ['pizarra_radiador', { en: [-4.5, 0.0, -2.9], gira: 90 }],
    ['cuadro', { en: [-4.46, 2.7, -2.6], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'mapa', marco: '#8a5a33', semilla: 3 }],
    ['pizarra_bandera', { en: [-4.2, 0, -3.35] }],
    ['estanteria', { en: [4.3, 0, -2.4], gira: -90, ancho: 1.3, alto: 2.2, semilla: 4 }],
    ['maceta', { en: [4.05, 0, -3.15], alto: 1.5, semilla: 5 }],
    ['cuadro', { en: [4.46, 2.8, -0.2], gira: -90, ancho: 1.0, alto: 0.8, tipo: 'paisaje', marco: '#2f7d5b', semilla: 2 }],
    ['cuadro', { en: [4.46, 2.7, 1.3], gira: -90, ancho: 0.7, alto: 0.9, tipo: 'retrato', marco: '#d62f2f', semilla: 5 }],
    ['puerta_interior', { en: [4.5, 0, 1.9], gira: -90, color: '#d9a15b' }],
    ['cartel', { tipo: 'pared', texto: 'SILENCIO', ancho: 0.9, altoCartel: 0.26, fondo: '#d62f2f', en: [4.47, 2.35, 1.9], gira: -90 }],

    // --- escritorio del maestro y lo que lleva ---
    ['escritorio', { en: [-3.5, 0, -2.8], ancho: 1.6, color: '#c98a46' }],
    ['libros', { en: [-3.9, 0.75, -2.85], n: 5, semilla: 3 }],
    ['lampara', { tipo: 'mesa', en: [-3.0, 0.75, -2.9], color: '#e23b3b', fuerza: 0.9, alcance: 4, colorLuz: '#ffd9a0' }],
    ['jarron', { en: [-3.45, 0.75, -2.7], alto: 0.3, color: '#f6c32c', franja: '#d62f2f', flores: false }],
    ['papelera', { en: [-2.8, 0, -3.15] }],

    // --- los pupitres de los alumnos ---
    ['pizarra_pupitre', { en: [-1.3, 0, -0.9], color: '#e0572f' }],
    ['pizarra_pupitre', { en: [1.3, 0, -0.9], color: '#3b82d6' }],
    ['pizarra_pupitre', { en: [-3.0, 0, -0.6], color: '#f6c32c' }],
    ['pizarra_pupitre', { en: [3.0, 0, -0.6], color: '#2fb86a' }],
    ['pizarra_pupitre', { en: [-2.2, 0, 0.9], color: '#2fb86a' }],
    ['pizarra_pupitre', { en: [0, 0, 1.0], color: '#f6c32c' }],
    ['pizarra_pupitre', { en: [2.2, 0, 0.9], color: '#e0572f' }],
    ['pizarra_pupitre', { en: [-3.7, 0, 2.2], color: '#3b82d6' }],
    ['pizarra_pupitre', { en: [3.7, 0, 2.2], color: '#3b82d6' }],
    ['alfombra', { en: [0, 0.012, -3.2], ancho: 5.2, largo: 3.0, color: '#b8322a', borde: '#f6c32c', motivo: '#8a2018' }],
  ],
  montar(plato) {   // solo para las fotos de comprobación
    if (M) plato.piezas.bote.userData.partes.saco.rotation.z = -1.6;
  },
  banco: {
    centro: [0, 2.4, -2],
    amplitud: 9,
    figurantes: [[-2.3, 0, -2.2], [3.4, 0, 0.4]],
    camaras: [
      { pos: [-0.95, 2.45, 0.5], mira: [-0.95, 2.45, -3.44], focal: 24 },                       // plano 14: frente medio, boleto y $5
      { pos: [0.5, 1.5, 0.4], mira: [1.2, 3.9, -3.44], focal: 24 },                        // plano 15: contrapicado al bote
      { pos: [1.9, 3.0, -0.3], mira: [2.7, 2.2, -3.44], focal: 28 },                         // plano 16 (arriba): seguir la cascada
      { pos: [0.5, 1.6, -0.3], mira: [0.2, 1.1, -3.44], focal: 28 },                         // plano 16 (abajo): el colector y las cajitas
      { pos: [-0.1, 2.8, 0.6], mira: [-0.1, 2.65, -3.44], focal: 18 },                       // plano 17: primer plano boleto + $50
      { pos: [C ? -1.5 : 0, 1.55, 0.3], mira: [C ? -1.5 : 0, 1.5, -2.6], focal: 35 },       // plano 18: primer a la moneda
      { pos: [0, 2.0, 1.5], mira: [0, 1.4, -2.6], focal: 28 },                               // plano 18: general de la montaña / lluvia
      { pos: [C ? 1.5 : 0, 1.55, 0.2], mira: [C ? 1.5 : 0, 1.5, -2.6], focal: 40 },         // plano 19: detalle moneda cargada
      { pos: [0.5, 2.3, 3.4], mira: [0, 1.7, -2.6], focal: 24 },                              // vista general del aula (con los dos figurantes)
    ],
  },
};
