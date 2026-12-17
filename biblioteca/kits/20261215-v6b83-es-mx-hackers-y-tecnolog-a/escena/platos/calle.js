// Una carretera de EE. UU. entre Michigan y Massachusetts (2005): vía llana de dos carriles entre campos de trigo, granero rojo con silo, postes de la luz, señal de límite y farolas; se mira de lado.
// MARCAS: inicio [-14,0,0] · centro [0,0,0] · fin [14,0,0]  (el coche circula a lo largo de X, morro a +X, sobre la raya central)
// IDS: `coche` (pieza calle_coche, montada en `centro`; partes: rueda_di, rueda_dd, rueda_ti, rueda_td con rotation.z; mover con alFotograma
//   entre las marcas inicio→fin; los faros ya van encendidos), `senal` (señal de límite 55), `farola_a` (x=-4.2), `farola_b` (x=13), `granero`.
// LUCES: dia (por defecto), atardecer y noche se aguantan; de noche brillan las dos farolas y los faros del coche.
import '../piezas/calle-coche.js';
import '../piezas/calle-granero.js';
import '../piezas/calle-poste.js';

export default {
  luz: 'dia',
  cielo: { nubes: 18 },
  suelo: { textura: 'hierba', color: '#86b83a' },
  fondos: [
    { tipo: 'montanas', distancia: 560, alto: 150, base: -10, color: '#7a8fd0', bruma: 0.35, semilla: 3 },
    { tipo: 'colinas', distancia: 400, alto: 60, base: -3, color: '#6aa84a', color2: '#8dbf4a', bruma: 0.3, semilla: 5 },
    { tipo: 'bosque', distancia: 150, alto: 20, base: -1, color: '#3d8a3c', bruma: 0.2, semilla: 2 },
  ],
  marcas: { inicio: [-14, 0, 0], centro: [0, 0, 0], fin: [14, 0, 0] },
  piezas: [
    // carretera, arcenes y lo pegado al suelo
    ['carretera', { en: [0, 0, 0], largo: 120, ancho: 6.6, aceras: false, color: '#4a4d5c' }],
    ['camino', { en: [0, 0.01, 4.2], gira: 90, largo: 120, ancho: 1.6, textura: 'tierra', color: '#c2a06a' }],
    ['camino', { en: [0, 0.01, -4.2], gira: 90, largo: 120, ancho: 1.6, textura: 'tierra', color: '#c2a06a' }],
    // el coche
    ['calle_coche', { en: [0, 0, 0], id: 'coche' }],
    // campos
    ['trigal', { rejilla: { origen: [-44, 0, -9.5], nx: 12, nz: 2, dx: 8, dz: 5 }, color: '#e8b53a', alto: 0.9 }],
    ['trigal', { rejilla: { origen: [-44, 0, -19.5], nx: 12, nz: 2, dx: 8, dz: 5 }, color: '#b8c43c', alto: 0.7, semilla: 3 }],
    ['trigal', { rejilla: { origen: [-44, 0, -29.5], nx: 12, nz: 2, dx: 8, dz: 5 }, color: '#d9a233', alto: 0.8, semilla: 6 }],
    // valla, postes de la luz, publicidad
    ['valla', { fila: { desde: [-46, 0, -5.2], hasta: [46, 0, -5.2], n: 24 }, tipo: 'madera' }],
    ['calle_poste', { fila: { desde: [-35, 0, -6.6], hasta: [35, 0, -6.6], n: 6 }, vano: 14 }],
    ['cartel', { en: [11, 0, -8.6], texto: 'LOTERÍA $2', tipo: 'dos_postes', ancho: 3.4, altoCartel: 1.5, alto: 3.4, fondo: '#1f5fbf', colorTexto: '#ffe36a' }],
    // granjas
    ['calle_granero', { en: [-9, 0, -17], gira: 6, id: 'granero' }],
    ['calle_granero', { en: [27, 0, -24], gira: -10, escala: 0.9, silo: false }],
    ['calle_granero', { en: [-34, 0, -26], gira: 3, escala: 0.8 }],
    // señal y farolas
    ['senal', { en: [3.6, 0, 5.2], tipo: 'limite', texto: '55', id: 'senal' }],
    ['senal', { en: [-9.5, 0, -5.5], tipo: 'aviso' }],
    ['farola', { en: [-4.2, 0, 5.4], id: 'farola_a', alto: 5 }],
    ['farola', { en: [13, 0, 5.4], id: 'farola_b', alto: 5 }],
    // árboles y matorral
    ['arbol', { dispersa: { n: 14, zona: [-50, -34, 50, -26], semilla: 4, escala: [1.0, 1.7] }, tipo: 'redondo', color: '#4a9f35' }],
    ['arbol', { dispersa: { n: 6, zona: [-50, -45, 50, -36], semilla: 9, escala: [1.2, 2.0] }, tipo: 'pino', color: '#2f7d3a' }],
    ['arbol', { en: [20, 0, -12], alto: 7, tipo: 'redondo', color: '#58a838', semilla: 3 }],
    ['arbol', { en: [-30, 0, -11], alto: 6.5, tipo: 'redondo', color: '#d49a2c', semilla: 5 }],
    ['arbol', { en: [3, 0, -14], alto: 5.5, tipo: 'redondo', color: '#4a9f35', semilla: 8 }],
    ['arbusto', { dispersa: { n: 14, zona: [-40, -4.8, 40, -4.2], semilla: 6, escala: [0.8, 1.3] }, flores: '#ffe36a' }],
    ['arbusto', { dispersa: { n: 6, zona: [-30, 7, 30, 12], semilla: 2, escala: [0.9, 1.4], libre: [[8.2, 5.2, 2]] }, color: '#5ca83c' }],
    // primer término
    ['hierba', { dispersa: { n: 60, zona: [-24, 5.8, 24, 9], semilla: 3, escala: [0.6, 1.1], libre: [[3.6, 5.2, 0.8], [-4.2, 5.4, 0.8], [13, 5.4, 0.8], [-9, 5.1, 0.8]] }, alto: 0.7 }],
    ['valla', { fila: { desde: [-26, 0, 11.5], hasta: [26, 0, 11.5], n: 14 }, tipo: 'madera' }],
    ['hierba', { dispersa: { n: 50, zona: [-26, 10, 26, 13.5], semilla: 11, escala: [0.9, 1.5] }, alto: 0.8, color: '#6bb83a' }],
    ['flores', { dispersa: { n: 12, zona: [-24, 8.5, 24, 10.5], semilla: 4, escala: [0.7, 1.1] }, colores: ['#ffd23f', '#ffffff', '#ff7a45', '#c05cf0'] }],
    ['roca', { en: [-6, 0, 5.4], tam: 0.45, semilla: 3 }],
    ['roca', { en: [14.5, 0, 6.3], tam: 0.6, semilla: 5, musgo: true }],
    ['buzon', { en: [-9, 0, 5.1], color: '#2456c8', texto: 'CORREO EUA' }],
  ],
  banco: {
    centro: [0, 0, 0], amplitud: 14, figurantes: [[0, 0, 60], [3, 0, 60]],
    camaras: [
      { a: [0, 1.4, 0], alto: 24, apunta: 0.5, lado: 0, altura: 5, focal: 28, desplaza: [0, 0.05] },
      { a: [0, 1, 0], alto: 9, apunta: 0.5, lado: 12, altura: 3, focal: 35, desplaza: [0, 0.12] },
    ],
  },
};
