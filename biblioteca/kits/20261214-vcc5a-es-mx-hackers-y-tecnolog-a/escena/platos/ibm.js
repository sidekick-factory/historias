// ibm — almacén de envíos de IBM (Armonk, EE. UU., 1994): nave de cajas de PC con el sol del atardecer entrando por las ventanas.
//
// MARCAS: ibm [-0.5,0,-1.4] (el ejecutivo) · cajas [2.5,0,-3] (torre de cajas "PC") · cartel [-2.4,1.7,-3.6] (centro del letrero)
//         extra: carretilla [0.9,0,-1.1] · parada [2.1,0,-1.9] (pie del stop)
// IDS:    cartel24 (letrero «EVERY 24 DAYS», colgado de dos cadenas) · calc_ibm (calculadora gigante «24.0»)
//         carretilla (vacía, oro:false; partes rueda_* del kit) · stop (señal de stop) · torre_cajas (la torre de la marca `cajas`)
// PARTES: la carretilla trae las del kit; nada más se mueve. Para el «frenazo» del plano 14 mueve `carretilla` con alFotograma.
import '../piezas/ibm-torre.js';
import '../piezas/ibm-estanteria.js';
import '../piezas/ibm-rotulo.js';

export default {
  luz: { base: 'atardecer', sol: { az: 300, el: 12, color: [1.0, 0.55, 0.22], fuerza: 2.6 }, ambiente: { cielo: [1.0, 0.86, 0.9], suelo: [1.0, 0.8, 0.7] }, grado: { saturacion: 1.18, contraste: 1.1 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 14, fondo: 10, alto: 6.5,
    pared: { textura: 'chapa', color: '#f0d3a0' }, pared_fondo: { textura: 'chapa', color: '#f4d9a8' },
    suelo: { textura: 'hormigon', color: '#d8d2c4' }, techo: '#8a6f93',
    zocalo: '#f2c230', zocaloAlto: 0.9,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -4.6, y: 0, ancho: 2.8, alto: 3.4 },
      { pared: 'fondo', x: 4.9, y: 0, ancho: 2.8, alto: 3.4 },
      { pared: 'fondo', x: -1.4, y: 4.6, ancho: 1.6, alto: 1.2 },
      { pared: 'fondo', x: 1.4, y: 4.6, ancho: 1.6, alto: 1.2 },
      { pared: 'izq', x: -1.5, y: 1.3, ancho: 1.8, alto: 2.4 },
      { pared: 'izq', x: 1.5, y: 1.3, ancho: 1.8, alto: 2.4 },
      { pared: 'izq', x: 4.2, y: 1.3, ancho: 1.8, alto: 2.4 },
    ],
  },
  fondos: [{ tipo: 'colinas', distancia: 160, alto: 30, base: -2, color: '#5a3d8a' }, { tipo: 'ciudad', distancia: 220, alto: 40, base: -2, luces: true, encendidas: 0.3 }],
  marcas: {
    ibm: [-0.5, 0, -1.4], cajas: [2.5, 0, -3], cartel: [-2.4, 1.7, -3.6],
    carretilla: [0.9, 0, -1.1], parada: [2.1, 0, -1.9], centro: [0.5, 0, -2],
  },
  piezas: [
    // suelo: líneas de pasillo
    ['ibm_banda', { en: [0, 0, 0.7], largo: 14, ancho: 0.16, id: 'linea_a' }],
    ['ibm_banda', { en: [0, 0, -2.5], largo: 14, ancho: 0.16 }],
    ['ibm_banda', { en: [-3.4, 0, -1], gira: 90, largo: 8, ancho: 0.16 }],
    ['ibm_banda', { en: [3.6, 0, -0.35], largo: 3.6, ancho: 0.4, rayas: true }],
    // el trabajo de la historia
    ['ibm_colgante', { en: 'cartel', id: 'cartel24', texto: 'EVERY\n24 DAYS', ancho: 2.7, alto: 1.5 }],
    ['ibm_cadenas', { en: 'cartel', cuelga: 4.6, ancho: 2.7, alto: 1.5 }],
    ['calculadora', { en: [-1.95, 0, -1.0], escala: 1.7, gira: 20, texto: '24.0', id: 'calc_ibm' }],
    ['carretilla_oro', { en: 'carretilla', oro: false, id: 'carretilla' }],
    ['senal', { en: 'parada', tipo: 'stop', tam: 1.0, id: 'stop' }],
    ['ibm_torre', { en: 'cajas', cols: 2, filas: 5, prof: 2, semilla: 1, id: 'torre_cajas' }],
    ['ibm_torre', { en: [4.0, 0, -3.3], cols: 2, filas: 4, prof: 2, semilla: 2 }],
    ['ibm_torre', { en: [1.0, 0, -3.8], cols: 1, filas: 3, prof: 2, semilla: 3, gira: -6 }],
    ['ibm_torre', { en: [-4.2, 0, -2.6], cols: 2, filas: 3, prof: 2, semilla: 4, gira: 8 }],
    ['ibm_torre', { en: [5.6, 0, -1.2], cols: 1, filas: 2, prof: 1, semilla: 5, gira: -14 }],
    ['ibm_pale', { en: [-3.0, 0, 0.1], gira: 10 }],
    ['ibm_pale', { en: [-2.9, 0.14, 0.12], gira: 14 }],
    ['ibm_pale', { en: [3.4, 0, 1.0], gira: -8 }],
    ['valla', { en: [3.6, 0, -0.3], largo: 3.4, tipo: 'obra' }],
    ['valla', { en: [-5.0, 0, 0.6], largo: 3, tipo: 'obra', gira: -24 }],
    // fondo
    ['ibm_estanteria', { en: [-1.0, 0, -4.45], ancho: 3.8, niveles: 3, semilla: 1 }],
    ['ibm_estanteria', { en: [2.8, 0, -4.45], ancho: 3.8, niveles: 3, semilla: 2 }],
    ['ibm_estanteria', { en: [6.0, 0, -4.45], ancho: 1.8, niveles: 3, semilla: 3 }],
    ['ibm_estanteria', { en: [-6.1, 0, -2.0], ancho: 3.2, niveles: 3, semilla: 4, gira: 90 }],
    ['ibm_friso', { en: [-4.7, 5.0, -4.99], largo: 4.6, alto: 0.4, color: '#1f57c9' }],
    ['ibm_friso', { en: [4.7, 5.0, -4.99], largo: 4.6, alto: 0.4, color: '#1f57c9' }],
    ['ibm_friso', { en: [0, 3.0, -4.99], largo: 14, alto: 0.1, color: '#f08a1c' }],
    ['ibm_pilar', { en: [-3.1, 0, -5.0] }],
    ['ibm_pilar', { en: [0.95, 0, -5.0] }],
    ['ibm_pilar', { en: [4.95, 0, -5.0] }],
    ['reloj_pared', { en: [5.6, 4.7, -4.98] }],
    ['cartel', { tipo: 'pared', en: [-4.6, 3.9, -4.97], texto: 'MUELLE 3', ancho: 2.4, altoCartel: 0.6, fondo: '#f2c230', colorTexto: '#1d1f2b' }],
    ['camara_seguridad', { en: [-6.9, 5.3, -3.6] , gira: 90 }],
    ['barril', { en: [-5.9, 0, 1.5], color: '#e8601c' }],
    ['barril', { en: [-5.4, 0, 1.9], color: '#2d63d1' }],
    ['contenedor', { en: [6.2, 0, 1.0], gira: -90, color: '#2d63d1' }],
    ['caja', { en: [4.6, 0, 0.7], tam: [0.8, 0.6, 0.7], tipo: 'madera', gira: 20 }],
    ['escalera_mano', { en: [5.9, 0, -3.2], gira: 90 }],
  ],
  banco: {
    centro: [0.5, 0.8, -2],
    amplitud: 9,
    figurantes: [[-0.5, 0, -1.4], [-2.8, 0, -0.1]],
    camaras: [
      // plano 13: medio del ejecutivo (calculadora a su izquierda)
      { a: 'figurante1', plano: 'medio', lado: 10, focal: 35, desplaza: [0.2, 0] },
      // plano 13: ráfaga al cartel
      { a: 'cartel24', alto: 4.6, apunta: 0.5, lado: 8, focal: 35 },
      // plano 14: conjunto de la carretilla, las cajas y el stop
      { a: [0.8, 0.5, -1.7], alto: 7.4, lado: -6, altura: 3, focal: 32 },
    ],
  },
};
