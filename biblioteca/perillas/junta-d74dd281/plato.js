// la oficina de la junta de cuentas (despacho de madera y verde botella con escritorio de caoba), Nueva York, EE. UU., 1870
// Sala 8 × 7 × 3,2 m (pared del fondo en z = −3,5). El jefe manda tras el escritorio (fondo); contratista y oficinista delante,
// a izquierda y derecha; ventana con cortinas doradas, retrato sobre el jefe, pizarra «THE SYSTEM» a la izquierda, caja fuerte a la derecha.
// Cámaras: desde +Z. Luces: interior_calido (por defecto), interior_frio (noche azul) y atardecer (entra por la ventana).
import '../piezas/periodico.js';
import '../piezas/junta-libro-cuentas.js';
import '../piezas/junta-sello.js';
import '../piezas/junta-factura.js';
import '../piezas/junta-pila.js';
import '../piezas/junta-pizarra.js';

export default {
  luz: { base: 'interior_calido', grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.3 } },
  cielo: { nubes: 4 },
  sala: {
    ancho: 8, fondo: 7, alto: 3.2, sombra: true,
    pared: { tipo: 'papel', color: '#1d6a46' },
    suelo: { tipo: 'tablones', color: '#c0803f' },
    techo: { tipo: 'tablones', color: '#8a5530' }, zocalo: '#5a3016', zocaloAlto: 0.95,
    huecos: [{ pared: 'fondo', x: -1.5, y: 0.85, ancho: 1.5, alto: 1.7 }],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 26, alto: 11, base: -1, luces: true, encendidas: 0.55, color: '#8c5a52', color2: '#b27a5a' },
    { tipo: 'pueblo', distancia: 60, alto: 20, base: -3, luces: true, encendidas: 0.4, color: '#6a4a78', semilla: 4 },
  ],
  marcas: {
    jefe: [0, 0, -1.6], contratista: [-2.2, 0, 0.4], oficinista: [2.0, 0, 0.4], editor: [-1.2, 0, 1.8],
    escritorio: [0, 0, -1.1], pizarra: [-3.3, 1, -2.9], caja: [3.2, 0, -2.6],
    libro: [-0.95, 0.77, -0.9], periodico: [-0.1, 0.77, -1.0], facturas: [0.6, 0.77, -1.0], sello: [1.1, 0.77, -1.0],
    factura_centro: [0, 0, 0.2], factura_reposo: [3.45, 0, 1.0], centro: [0, 1.0, -0.8],
  },
  piezas: [
    // ---- suelo y techo ----
    ['alfombra', { en: [0, 0.015, 0.3], ancho: 4.8, largo: 6.2, color: '#1f4f8a', borde: '#e0a82e', motivo: '#163864' }],
    ['caja', { en: [0, 3.02, -2.0], tam: [7.9, 0.18, 0.26], tipo: 'madera', color: '#4a2a14' }],
    ['caja', { en: [0, 3.02, 0.0], tam: [7.9, 0.18, 0.26], tipo: 'madera', color: '#4a2a14' }],
    ['caja', { en: [0, 3.02, 2.0], tam: [7.9, 0.18, 0.26], tipo: 'madera', color: '#4a2a14' }],
    ['lampara', { en: [-1.3, 3.2, -0.6], tipo: 'techo', alto: 0.95, color: '#1f7a52', fuerza: 1.5, alcance: 7 }],
    ['lampara', { en: [1.5, 3.2, 1.0], tipo: 'techo', alto: 0.95, color: '#1f7a52', fuerza: 1.2, alcance: 6 }],

    // ---- pared del fondo (z = −3,5) ----
    ['ventana', { en: [-1.5, 0.85, -3.5], ancho: 1.5, alto: 1.7, marco: '#4a2c14', cortinas: '#d19b2a' }],
    ['cuadro', { id: 'cuadro', en: [0, 2.7, -3.48], ancho: 0.7, alto: 0.9, tipo: 'retrato', marco: '#d9a62e', semilla: 3 }],
    ['maceta', { en: [-0.55, 0, -3.2], alto: 1.3, color: '#3fb060' }],
    ['estanteria', { en: [1.2, 0, -3.3], ancho: 1.0, alto: 2.2, baldas: 5, semilla: 2, color: '#6e3f1c' }],
    ['estanteria', { en: [2.2, 0, -3.3], ancho: 1.0, alto: 2.2, baldas: 5, semilla: 5, color: '#6e3f1c' }],
    ['cartel', { en: [1.7, 2.72, -3.47], tipo: 'pared', texto: 'BOARD OF ACCOUNTS', ancho: 1.9, altoCartel: 0.34, fondo: '#0e3b2a', colorTexto: '#f2c230' }],
    ['cuadro', { en: [3.15, 2.25, -3.48], ancho: 0.9, alto: 0.7, tipo: 'mapa', marco: '#d9a62e', semilla: 4 }],
    ['cuadro', { en: [-3.3, 2.5, -3.48], ancho: 1.0, alto: 0.75, tipo: 'paisaje', marco: '#d9a62e', semilla: 7 }],
    ['estante', { en: [-2.0, 2.65, -3.47], ancho: 0.9, lleno: true, semilla: 3 }],

    // ---- pizarra del sistema (izquierda del fondo) y caja fuerte (derecha) ----
    ['junta_pizarra', { id: 'pizarra_sistema', en: [-3.15, 0, -2.75], gira: 22 }],
    ['caja_fuerte', { id: 'caja_fuerte', en: 'caja', gira: -8, abierta: 0, oro: true }],
    ['planta', { en: [3.7, 0, -3.1], alto: 1.5, semilla: 3 }],

    // ---- escritorio del jefe (grande, de caoba) y lo que hay encima ----
    ['silla_oficina', { en: [0, 0, -2.35], color: '#b8741f' }],
    ['escritorio', { id: 'escritorio', en: [0, 0, -1.1], ancho: 2.8, fondo: 0.85, alto: 0.75, color: '#7a4220', patas: '#2a1a10' }],
    ['junta_libro_cuentas', { id: 'libro_cuentas', en: 'libro' }],
    ['periodico', { id: 'periodico', en: 'periodico', tumbado: true, ancho: 0.6, alto: 0.78, titular: 'CITY|BILLS', sub: 'The numbers of the county', semilla: 2 }],
    ['junta_pila_facturas', { id: 'facturas', en: 'facturas', n: 24 }],
    ['junta_sello', { id: 'sello', en: 'sello' }],
    ['lampara_flexo', { en: [-1.3, 0.75, -1.35], color: '#1f7a52', fuerza: 1.2, alcance: 3.2, gira: 14 }],
    ['balanza', { en: [1.2, 0.75, -1.35], alto: 0.42 }],
    ['saco_dinero', { en: [1.75, 0, -1.3], alto: 0.6 }],
    ['saco_dinero', { en: [-1.75, 0, -1.2], alto: 0.5, abierto: true }],

    // ---- pared izquierda (x = −4) ----
    ['estanteria', { en: [-3.82, 0, -1.4], gira: 90, ancho: 1.2, alto: 2.3, baldas: 5, semilla: 11, color: '#6e3f1c' }],
    ['estanteria', { en: [-3.82, 0, -0.15], gira: 90, ancho: 1.2, alto: 2.3, baldas: 5, semilla: 13, color: '#6e3f1c' }],
    ['cuadro', { en: [-3.97, 2.2, 1.7], gira: 90, ancho: 0.9, alto: 0.7, tipo: 'retrato', marco: '#d9a62e', semilla: 9 }],
    ['mesa_reuniones', { en: [-3.4, 0, 1.6], gira: 90, largo: 2.0, ancho: 0.85, color: '#8a4a22' }],
    ['contrato', { en: [-3.4, 0.76, 1.1], tumbado: true, ancho: 0.34, gira: 20 }],
    ['libros', { en: [-3.4, 0.76, 1.9], n: 5, semilla: 3 }],
    ['silla', { en: [-2.75, 0, 1.2], gira: -90, color: '#1f6a8a' }],
    ['silla', { en: [-2.75, 0, 2.1], gira: -105, color: '#1f6a8a' }],
    ['lampara', { en: [-3.65, 0, 2.9], tipo: 'pie', color: '#d9a62e', fuerza: 1.0, alcance: 5 }],

    // ---- pared derecha (x = 4) ----
    ['archivador', { en: [3.78, 0, -1.3], gira: -90, color: '#4a7a5a' }],
    ['archivador', { en: [3.78, 0, -0.65], gira: -90, color: '#4a7a5a', cajones: 4 }],
    ['espejo', { en: [3.96, 1.7, 0.4], gira: -90, ancho: 0.8, alto: 1.2 }],
    ['papelera', { en: [3.4, 0, 0.0], papeles: 4 }],
    ['maceta', { en: [3.65, 0, 2.2], alto: 1.4, color: '#4faa3c' }],
    ['reloj_pared', { en: [3.96, 2.4, -2.0], gira: -90, radio: 0.3, hora: 3.2, anda: false }],
    ['junta_factura', { id: 'factura_gigante', en: 'factura_reposo', gira: -78, escala: 0.8 }],
    ['candelabro', { en: [3.55, 0, 1.9], luz: false }],
  ],
  banco: {
    centro: [0, 1.0, -0.8], amplitud: 7,
    figurantes: [[0, 0, -1.6], [2.0, 0, 0.4]],
    camaras: [
      { a: 'figurante1', plano: 'primer', focal: 40 },                                   // 5, 10: el jefe en primer plano
      { a: 'pizarra_sistema', alto: 2.0, focal: 35, lado: 6 },                           // 5: la pizarra del sistema
      { pos: [0.3, 1.25, 4.6], mira: [0, 1.15, -0.6], focal: 22 },                         // 6, 16, 17: conjunto
      { a: 'sello', alto: 0.8, altura: 18, focal: 45 },                                  // 6: el sello
      { pos: [-1.7, 1.75, 3.2], mira: [0.1, 1.2, -1.5], focal: 32 },                     // 9: sobre el hombro del editor
      { a: 'figurante1', plano: 'medio', focal: 40 },                                    // 23: medio del jefe
      { a: 'libro_cuentas', alto: 1.0, altura: 15, focal: 40 },                          // 24: el libro
      { a: 'caja_fuerte', alto: 2.3, focal: 35, lado: -10 },                             // 24: la caja fuerte
      { a: 'factura_gigante', alto: 1.9, focal: 35, lado: -50 },                                    // 16: la factura
      { a: 'periodico', alto: 0.9, altura: 35, focal: 40 },                              // 9: el periódico
    ],
  },
};
