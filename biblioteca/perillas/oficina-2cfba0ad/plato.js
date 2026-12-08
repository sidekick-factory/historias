// Plató «oficina»: Seguridad de Facebook (planos 6, 8, 16, 18, 21, 22, 23). Oficina abierta de paredes blancas con una
// franja azul, la «f» gigante, el rótulo SEGURIDAD, un monitor de pared (X roja en reposo; partes v_privado / v_datos),
// ventanal con ciudad (luz de amanecer/atardecer), mesas de Gerardo e Inés, el atril de Sullivan y la papelera.
// Hojas RECHAZADO (hoja_1, hoja_2) ocultas en reposo: el plano 23 las saca sobre mesa_g.
import { pieza } from '../motor/src/motor.js';
import '../piezas/oficina-monitor.js';
import '../piezas/oficina-hoja.js';
import '../piezas/oficina-mesa.js';

const ANCHO = 10, FONDO = 7, ALTO = 3.4;
const ZF = -FONDO / 2;   // cara interior de la pared del fondo (−3,5)

const fluorescente = () => pieza('oficina_fluorescente', (p) => {
  p.caja({ tam: [1.5, 0.06, 0.4], en: [0, -0.06, 0], color: '#dfe5ee' });
  p.caja({ tam: [1.4, 0.02, 0.32], en: [0, -0.075, 0], color: '#f4fbff', emite: '#e6f4ff', fuerza: 1.9, tinta: false });
}, { tinta: 'edificio' });

// franja azul de pared a pared
const franja = () => pieza('oficina_franja', (p) => {
  p.caja({ tam: [ANCHO - 0.02, 0.26, 0.02], en: [0, 0, 0], color: '#1877f2' });
}, { tinta: 'edificio' });

// charco de luz en el suelo (la ventana lo proyecta)
const rayo = () => pieza('oficina_rayo', (p) => {
  p.extrusion({ forma: [[-1.3, 1.55], [1.3, 1.55], [2.2, -1.2], [-1.0, -1.2]], fondo: 0.02, gira: [0, 0, 0], en: [0, 0, 0], cristal: 0.1, color: '#fff3c8', emite: '#ffe9a8', fuerza: 0.45, tinta: false, sombra: false });
}, { tinta: 'suelo' });

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'enlucido', color: '#ffffff' },
    suelo: { tipo: 'baldosa', color: '#c6d0e4', color2: '#aebad2', junta: '#8793ad', n: 4, metros: 1.2 },
    techo: '#ffffff',
    zocalo: '#1d3f8f', zocaloAlto: 0.14,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: 3.4, y: 0.7, ancho: 3.0, alto: 1.8 },
      { pared: 'der', x: 1.1, y: 0, ancho: 0.95, alto: 2.1 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 150, alto: 30, base: -6, color: '#6a9bd0', semilla: 3, bruma: 0.3 },
    { tipo: 'ciudad', distancia: 80, alto: 18, base: -3, semilla: 5, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    gerardo: [0.4, 0, -2.0],
    ines: [2.7, 0, -2.2],
    sullivan: [-2.3, 0, -1.8],
    mesa_g: [0.4, 0.78, -2.0],
    mesa_i: [2.7, 0.78, -2.2],
    atril: [-2.3, 0, -1.45],
    papelera: [1.45, 0, -1.7],
    monitor_pared: [1.0, 1.4, ZF],
    ventanal: [3.4, 1.6, ZF],
    hojas: [0.4, 0.78, -1.75],
    centro: [0, 0, 0],
  },
  piezas: [
    // pared del fondo: de lo grande a lo pequeño
    [franja, { en: [0, 2.8, ZF + 0.012] }],
    ['cartel', { tipo: 'pared', texto: 'SEGURIDAD', en: [1.0, 2.32, ZF + 0.012], ancho: 2.0, altoCartel: 0.4, fondo: '#12306e', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', texto: 'f', en: [-2.0, 2.3, ZF + 0.03], ancho: 1.6, altoCartel: 1.6, fondo: '#1877f2', colorTexto: '#ffffff' }],
    ['oficina_monitor', { en: [1.0, 0.85, ZF], ancho: 1.8, id: 'monitor_pared' }],
    ['ventana', { en: [3.4, 0.7, ZF - 0.125], ancho: 3.0, alto: 1.8, cortinas: '#dce6fa', id: 'ventanal' }],
    ['pizarra', { pie: false, en: [-4.15, 0.75, ZF + 0.01], ancho: 1.5, alto: 1.0, texto: '' }],
    ['reloj_pared', { en: [-3.5, 2.45, ZF + 0.012], radio: 0.24, hora: 4.6, anda: false }],
    ['cuadro', { en: [4.55, 2.4, ZF + 0.012], ancho: 0.7, alto: 0.5, tipo: 'abstracto', marco: '#2a2f45', semilla: 4 }],
    ['estanteria', { en: [-3.0, 0, ZF + 0.17], ancho: 1.0, alto: 1.5, baldas: 3, semilla: 2 }],
    ['archivador', { en: [-0.95, 0, ZF + 0.3], color: '#8f9bb0' }],
    ['archivador', { en: [-0.45, 0, ZF + 0.3], color: '#8f9bb0', cajones: 3 }],
    ['planta', { en: [-0.7, 1.32, ZF + 0.32], alto: 0.5, semilla: 3 }],
    ['maceta', { en: [4.55, 0, ZF + 0.5], alto: 1.4, semilla: 4 }],
    ['maceta', { en: [-4.5, 0, ZF + 0.5], alto: 1.5, semilla: 7, tipo: 'cactus' }],
    // paredes laterales
    ['cuadro', { en: [-4.99, 1.9, -1.6], gira: 90, ancho: 1.2, alto: 0.8, tipo: 'mapa', semilla: 2 }],
    ['cuadro', { en: [-4.99, 1.9, -0.2], gira: 90, ancho: 0.8, alto: 1.0, tipo: 'retrato', marco: '#2a2f45', semilla: 5 }],
    ['cartel', { tipo: 'pared', texto: 'REPORTA\nUN FALLO', en: [-4.985, 1.6, 1.3], gira: 90, ancho: 1.0, altoCartel: 0.55, fondo: '#2fb36d', colorTexto: '#ffffff' }],
    ['puerta_oficina', { en: [ANCHO / 2 + 0.125, 0, 1.1], gira: -90, color: '#7fa6d6' }],
    // las mesas
    ['alfombra', { en: [1.3, 0.012, -1.0], ancho: 5.2, largo: 3.2, color: '#1e57c4', borde: '#9db9f0', motivo: '#3a74dd' }],
    ['oficina_mesa', { en: [0.4, 0, -2.0], id: 'mesa_g', lado: -1, taza: '#e8e8f0' }],
    ['oficina_mesa', { en: [2.7, 0, -2.2], id: 'mesa_i', lado: 1, color: '#d6b184', taza: '#2fb36d' }],
    ['silla_oficina', { en: [1.0, 0, -2.9], gira: 28, color: '#2a8f9b' }],
    ['silla_oficina', { en: [3.35, 0, -3.0], gira: -20, color: '#2a8f9b' }],
    ['papelera', { en: [1.45, 0, -1.7], semilla: 2, id: 'papelera' }],
    ['atril', { en: [-2.3, 0, -1.45], texto: 'SEGURIDAD', id: 'atril' }],
    // fondo derecho y primeros términos
    ['oficina_mesa', { en: [4.05, 0, -0.5], gira: -90, lado: -1, pantalla: 'codigo', fondoPantalla: '#0f1b3d', lampara: false }],
    ['silla_oficina', { en: [3.0, 0, -0.5], gira: 90, color: '#2a8f9b' }],
    ['oficina_mesa', { en: [-4.05, 0, -0.3], gira: 90, lado: 1, pantalla: 'grafica', fondoPantalla: '#0f1b3d', color: '#d6b184' }],
    ['silla_oficina', { en: [-3.1, 0, -0.3], gira: -90, color: '#2a8f9b' }],
    ['impresora', { en: [-3.95, 0.77, -1.5], gira: 90 }],
    ['sofa', { en: [-3.6, 0, 2.2], gira: 160, ancho: 1.8, color: '#2a8f9b' }],
    ['planta', { en: [4.4, 0, 1.9], alto: 1.4, semilla: 6 }],
    ['planta', { en: [-1.4, 0, 2.3], alto: 0.9, semilla: 9 }],
    ['caja', { en: [-0.2, 0, -3.0], tam: [0.5, 0.4, 0.4], tipo: 'carton', gira: 12 }],
    // techo
    [fluorescente, { en: [-2.4, ALTO, -1.4] }],
    [fluorescente, { en: [0.8, ALTO, -1.4] }],
    [fluorescente, { en: [3.2, ALTO, -0.6] }],
    // el sol que entra por el ventanal (oculto en reposo; los planos de amanecer y atardecer lo encienden)
    [rayo, { en: [3.0, 0.014, ZF + 1.8], gira: [-90, 0, 0], id: 'rayo_sol' }],
    // sellos RECHAZADO del plano 23, ocultos en reposo, sobre mesa_g (inclinados, apoyados hacia el fondo)
    ['oficina_hoja', { en: [0.3, 0.78, -1.72], gira: [-55, 4, 0], escala: 0.9, titulo: 'REPORTE 1', n: 1, id: 'hoja_1' }],
    ['oficina_hoja', { en: [0.85, 0.78, -1.72], gira: [-55, -5, 0], escala: 0.9, titulo: 'REPORTE 2', n: 2, id: 'hoja_2' }],
  ],
  montar(plato) {
    plato.piezas.hoja_1.visible = false;
    plato.piezas.hoja_2.visible = false;
    plato.piezas.rayo_sol.visible = false;
    const m = plato.piezas.monitor_pared.userData.partes;
    m.v_privado.visible = false;
    m.v_datos.visible = false;
  },
  banco: {
    centro: [1, 0, -1.5],
    amplitud: 8,
    figurantes: [[0.4, 0, -2.0], [2.7, 0, -2.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 0, focal: 40 },                               // planos 6 y 16: Gerardo
      { a: 'figurante1', plano: 'primer', lado: 8, focal: 45 },                              // plano 8
      { a: 'figurante2', plano: 'medio', lado: -8, focal: 40 },                              // plano 18: Inés
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: -10, focal: 38 },         // plano 21
      { a: [-2.3, 0.95, -1.8], plano: 'medio', lado: 12, focal: 40 },                           // plano 22: Sullivan
      { a: 'mesa_g', plano: 'primer', lado: -6, focal: 40 },                                 // plano 23: la mesa
      { a: [0.5, 1.3, -2.0], alto: 6.0, apunta: 0.5, lado: 8, altura: 2, focal: 30 },                     // general
    ],
  },
};
