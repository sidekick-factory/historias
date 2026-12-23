// Sala de urgencias de un hospital con ventana a la calle (Inglaterra, 2017)
import { tex } from '../motor/src/motor.js';
import '../piezas/hospital-camilla.js';
import '../piezas/hospital-sillas-espera.js';
import '../piezas/hospital-cruz.js';
import '../piezas/hospital-ambulancia.js';
import '../piezas/hospital-panel.js';
import '../piezas/hospital-colgante.js';

const ROJO = '#d11a2a';
const AZUL = '#1d6fb8';

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 10, el: 64, color: [0.8, 0.9, 1.0], fuerza: 0.6 },
    ambiente: { cielo: [0.62, 0.74, 0.82], suelo: [0.42, 0.5, 0.6] },
    letrero: '#fff4f4',
    grado: { saturacion: 1.2, contraste: 1.06, vineta: 0.26 },
  },
  cielo: { nubes: 5 },
  suelo: { textura: 'hierba', y: -0.05 },
  sala: {
    ancho: 10, fondo: 7, alto: 3.3, sombra: true,
    pared: '#f0f6f3', suelo: { tipo: 'baldosa', color: '#e4f3ef', color2: '#8fd0cc', junta: '#6fb3b3', n: 2, metros: 1.6 },
    techo: '#e9f1f5', zocalo: AZUL, zocaloAlto: 0.8,
    huecos: [{ pared: 'fondo', x: 3.2, y: 0.85, ancho: 3.0, alto: 1.75 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 45, base: -2, luces: true, encendidas: 0.5, color: '#6e86c9', bruma: 0.4 },
    { tipo: 'colinas', distancia: 320, alto: 40, base: -4, color: '#5a8fa8' },
  ],
  marcas: {
    centro: [0, 0, -1],
    medica: [-1.5, 0, -1],
    medico: [1.2, 0, -1],
    mostrador: [-1.0, 0, -1.9],
    ventana: [3.2, 1.7, -3.5],
    monitor: [-0.4, 2.3, -3.4],
    camilla_vacia: [3.9, 0.9, -1.7],
    ambulancia_ini: [3.2, 0, -7.1],
    ambulancia_fin: [16, 0, -7.1],
  },
  piezas: [
    // ---- pared del fondo: monitor rojo, cruces, cartel, franja ----
    ['monitor_pared', { en: [-0.4, 1.35, -3.49], ancho: 3.0, alto: 1.7, pantalla: 'texto', texto: 'PAGUE $300', fondo: '#c4101e', acento: '#ffffff', color: '#20232e', luz: true, colorLuz: '#ff3a3a', fuerza: 1.7, id: 'monitor' }],
    ['hospital_cruz', { en: [-3.5, 2.3, -3.49], tam: 0.9, color: '#1fb86a', texto: 'URGENCIAS' }],
    ['cartel', { tipo: 'pared', texto: 'CIRUGÍAS CANCELADAS', ancho: 3.0, altoCartel: 0.55, fondo: ROJO, colorTexto: '#ffffff', en: [3.2, 2.95, -3.47], id: 'cartel_cirugias' }],
    ['hospital_panel', { en: [-3.4, 0.84, -3.455], tam: [3.2, 0.08, 0.02], color: ROJO }],
    ['reloj_pared', { en: [1.4, 2.8, -3.46], radio: 0.22 }],
    ['hospital_cruz', { en: [1.42, 1.9, -3.46], tam: 0.34, color: '#1fb86a' }],
    ['cuadro', { en: [-4.35, 1.9, -3.46], ancho: 0.8, alto: 0.6, tipo: 'paisaje', marco: '#f6f3ea', semilla: 3 }],

    // ---- ventana grande al fondo ----
    ['ventana', { en: [3.2, 0.85, -3.5], ancho: 3.0, alto: 1.75, cruz: false, marco: '#f6f9fb', grosor: 0.25, id: 'ventana' }],

    // ---- mostrador de recepción con computadoras rojas ----
    ['mostrador', { en: [-1.0, 0, -2.55], largo: 3.6, color: AZUL, encimera: '#f2f6f8', mampara: false, id: 'mostrador' }],
    ['ordenador', { en: [-2.1, 1.05, -2.6], pantalla: 'alerta', texto: 'PAGUE $300', fondo: '#b3121f', color: '#f2f4f8', luz: true, colorLuz: '#ff4a4a', fuerza: 1.4, id: 'pc1' }],
    ['ordenador', { en: [-1.0, 1.05, -2.6], pantalla: 'alerta', texto: 'PAGUE $300', fondo: '#b3121f', color: '#f2f4f8', semilla: 2, id: 'pc2' }],
    ['ordenador', { en: [0.1, 1.05, -2.6], pantalla: 'alerta', texto: 'PAGUE $300', fondo: '#b3121f', color: '#f2f4f8', semilla: 3, id: 'pc3' }],
    ['impresora', { en: [0.85, 1.05, -2.55] }],
    ['libros', { en: [-2.7, 1.05, -2.3], n: 4, semilla: 2 }],
    ['telefono', { en: [-1.6, 1.05, -2.25], alto: 0.3, tumbado: true, color: '#e23b3b' }],
    ['papelera', { en: [-3.0, 0, -3.0], color: '#1fb5a5' }],
    ['silla_oficina', { en: [-1.0, 0, -3.1], color: '#2f7fd6', gira: 180 }],

    // ---- camillas: una vacía junto a la ventana, otra con paciente ----
    ['hospital_camilla', { en: [3.9, 0, -1.7], color: '#2f7fd6', id: 'camilla_vacia' }],
    ['hospital_camilla', { en: [-3.4, 0, 1.2], gira: 90, ocupada: true, gotero: true, color: '#1f9ad6', id: 'camilla_paciente' }],
    ['cortina', { en: [-4.9, 0, 2.7], ancho: 1.6, alto: 2.3, color: '#2aa7c9', gira: 90, abierta: false }],

    // ---- lado derecho: sala de espera ----
    ['hospital_sillas_espera', { en: [4.55, 0, 1.2], gira: -90, n: 4, id: 'sillas1' }],
    ['hospital_cruz', { en: [4.96, 2.35, 0.2], gira: -90, tam: 0.8, color: '#e0222f', texto: 'URGENCIAS' }],
    ['maceta', { en: [4.5, 0, -0.5], alto: 1.2, semilla: 2 }],
    ['maceta', { en: [-4.5, 0, -2.9], alto: 1.4, semilla: 5 }],
    ['maquina_vending', { en: [4.5, 0, 3.0], gira: -90, color: '#1fb5a5', texto: 'AGUA' }],
    ['mesa_simple', { en: [4.35, 0, 2.15], ancho: 0.7, fondo: 0.7, redonda: true, color: '#e8dcc0' }],
    ['libros', { en: [4.35, 0.75, 2.15], n: 3, semilla: 5 }],

    // ---- lado izquierdo ----
    ['archivador', { en: [-4.6, 0, -1.0], gira: 90, color: '#2f7fd6' }],
    ['estanteria', { en: [-4.8, 0, 0.0], gira: 90, ancho: 1.3, alto: 2.2, semilla: 4 }],
    ['pizarra', { en: [-4.97, 0.9, 1.6], gira: 90, pie: false, ancho: 1.4, alto: 0.9, texto: 'TURNOS' }],
    ['hospital_sillas_espera', { en: [-4.55, 0, 3.0], gira: 90, n: 2, colores: ['#1fb5a5', '#e23b3b'] }],

    // ---- techo ----
    ['hospital_colgante', { en: [0.2, 3.3, 0.4], texto: 'URGENCIAS', fondo: '#1aa56a' }],
    ['hospital_panel', { en: [-2.5, 3.27, -1.0], tam: [1.5, 0.05, 0.5], emite: '#eaf6ff', fuerza: 2.4 }],
    ['hospital_panel', { en: [1.5, 3.27, -1.0], tam: [1.5, 0.05, 0.5], emite: '#eaf6ff', fuerza: 2.4 }],
    ['hospital_panel', { en: [-2.5, 3.27, 1.8], tam: [1.5, 0.05, 0.5], emite: '#eaf6ff', fuerza: 2.4 }],
    ['hospital_panel', { en: [1.5, 3.27, 1.8], tam: [1.5, 0.05, 0.5], emite: '#eaf6ff', fuerza: 2.4 }],

    // ---- líneas guía del suelo (rojo y verde, como en los hospitales) ----
    ['camino', { en: [0.55, 0.02, 0.6], largo: 6, ancho: 0.14, textura: 'hormigon', color: ROJO }],
    ['camino', { en: [0.8, 0.02, 0.6], largo: 6, ancho: 0.14, textura: 'hormigon', color: '#1fb86a' }],

    // ---- la calle, vista por la ventana ----
    ['carretera', { en: [0, 0, -8.7], largo: 70, ancho: 6.2, color: '#454a66', aceras: true }],
    ['paso_cebra', { en: [-7, 0, -8.7], ancho: 6.0, largo: 3.2 }],
    ['hospital_ambulancia', { en: [3.2, 0, -7.1], id: 'ambulancia' }],
    ['coche', { en: [-6.5, 0, -10.3], color: '#f6c32c', gira: 180 }],
    ['coche', { en: [10, 0, -10.3], color: '#2fb0a0', gira: 180 }],
    ['farola', { en: [-1.0, 0, -5.3], luz: true, fuerza: 1.8, alcance: 9 }],
    ['farola', { en: [8.5, 0, -5.3], luz: false }],
    ['arbol', { en: [6.8, 0, -5.0], alto: 3.8, semilla: 2 }],
    ['arbol', { en: [-3.8, 0, -5.0], alto: 3.4, semilla: 5 }],
    ['senal', { en: [5.6, 0, -4.5], tipo: 'aviso' }],
    ['contenedor', { en: [-6.2, 0, -5.0], color: '#1d6fb8' }],
    ['banco_calle', { en: [9.5, 0, -5.1] }],
    ['semaforo', { en: [-8.2, 0, -5.3], estado: 'rojo', ciclo: 0 }],
    ['edificio', { en: [-14, 0, -19], ancho: 13, fondo: 8, pisos: 5, color: '#e8a56a', semilla: 2 }],
    ['edificio', { en: [-0.5, 0, -19], ancho: 14, fondo: 8, pisos: 6, color: '#d96a5c', semilla: 4 }],
    ['edificio', { en: [14, 0, -19], ancho: 13, fondo: 8, pisos: 4, color: '#f2d27c', semilla: 7 }],
    ['arbol', { en: [-8, 0, -14.5], alto: 4.2, semilla: 8 }],
    ['arbol', { en: [3.8, 0, -14.6], alto: 4.5, semilla: 11 }],
    ['arbol', { en: [11.5, 0, -14.4], alto: 3.8, semilla: 3 }],
    ['valla', { en: [6, 0, -3.8], largo: 4, alto: 0.9, tipo: 'metal', gira: 0 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, -1],
    amplitud: 9,
    figurantes: [[-1.5, 0, -1], [1.2, 0, -1]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', focal: 35, apunta: 0.55 },
      { a: 'figurante2', plano: 'medio', lado: 12, focal: 50 },
      { pos: [3.2, 1.55, 2.6], mira: [3.2, 1.5, -7], focal: 24 },
      { pos: [-0.6, 1.5, 1.6], mira: [2.6, 1.3, -4.6], focal: 28 },
    ],
  },
};
