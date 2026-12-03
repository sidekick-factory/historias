// Plató «guarida»: el cuarto del intruso en Alemania, de noche (planos 11, 16, 20, 21).
// Cuarto pequeño (6,4 × 5,2 m) de papel pintado azul petróleo; ventana al fondo a la izquierda con tejados de entramado
// y luna; mesa en diagonal con la pantalla verde «SECRETO MILITAR», flexo rojo, papeles «ULTRASECRETO», cajas de pizza;
// puerta al fondo a la derecha (con pasillo detrás) por donde entra el comprador; cajas de madera junto a la puerta con el
// maletín de fajos encima (oculto en reposo: lo saca el plano 21).
import '../piezas/guarida-papeles.js';
import '../piezas/guarida-pizza.js';
import '../piezas/guarida-cables.js';
import { papelGuarida } from '../piezas/guarida-pasillo.js';

// la mesa va en diagonal (gira 30: la pantalla mira hacia la derecha del cuadro); enMesa pasa de su sitio local al mundo
const MESA = { x: -1.75, z: -1.5, gira: 30, alto: 0.75 };
const enMesa = (lx, lz, y = MESA.alto) => {
  const a = (MESA.gira * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [+(MESA.x + lx * c + lz * s).toFixed(3), y, +(MESA.z - lx * s + lz * c).toFixed(3)];
};

const W = 6.4, D = 5.2, H = 2.9;
const ZF = -D / 2 - 0.125;   // eje del muro del fondo
const VENTANA = { x: -1.95, y: 0.95, ancho: 1.3, alto: 1.3 };
const PUERTA = { x: 1.75, ancho: 1.0, alto: 2.1 };

export default {
  luz: {
    base: 'noche',
    sol: { az: 200, el: 24, fuerza: 1.1 },   // la luna entra por la ventana: charco azul largo en el suelo
    ambiente: { cielo: [0.19, 0.21, 0.5], suelo: [0.15, 0.12, 0.3] },
    tarjeta: { dir: 0.55, amb: 2.6 },
    grado: { exposicion: 1.04, saturacion: 1.24, contraste: 1.1, vineta: 0.28, resplandor: 1.05 },
  },
  cielo: { nubes: 3 },
  sala: {
    ancho: W, fondo: D, alto: H,
    get pared() { return papelGuarida('#1d5a6c', '#246b7f', '#d9b443'); },   // perezoso: la textura se pinta al montar (en el navegador)
    suelo: { tipo: 'tablones', color: '#9a6a48' },
    techo: '#27324e',
    zocalo: '#5a3a2a', zocaloAlto: 0.14,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: VENTANA.x, y: VENTANA.y, ancho: VENTANA.ancho, alto: VENTANA.alto },
      { pared: 'fondo', x: PUERTA.x, y: 0, ancho: PUERTA.ancho, alto: PUERTA.alto },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 34, base: -16, color: '#3b4a8f', luces: true, encendidas: 0.35, semilla: 4 },
    { tipo: 'pueblo', distancia: 45, alto: 14, base: -9, luces: true, encendidas: 0.5, semilla: 2 },
  ],
  marcas: {
    espia: [-0.75, 0, -1.15],         // ante la pantalla (a su derecha en el cuadro): mira 'izq' para mirarla
    puerta: [1.75, 0, -2.25],        // en el umbral de la puerta (por dentro)
    comprador: [1.2, 0, -1.65],      // junto a la puerta, de cara al espía
    pantalla: enMesa(0.05, -0.1, 1.2),   // centro de la pantalla (para apuntar la cámara)
    ventana: [VENTANA.x, 1.6, ZF],   // centro de la ventana (las luces de sirena del plano 20)
    maletin: [0.3, 1.2, -2.15],      // encima de las cajas, donde aparece el maletín
  },
  piezas: [
    // ---- lo de fuera: tejados de entramado y luna (solo por la ventana) ----
    ['casa', { en: [-7.0, -6.3, -16], pisos: 2, luces: true, semilla: 3, tejado: '#b0473a' }],
    ['casa', { en: [-1.6, -5.9, -19], pisos: 2, luces: true, semilla: 5, tejado: '#a5423e', color: '#f0dcb4' }],
    ['casa', { en: [3.6, -6.5, -17], pisos: 2, luces: true, semilla: 7, tejado: '#b0473a' }],
    ['torre', { en: [-4.6, -7, -30], radio: 1.6, alto: 13, cuadrada: true, color: '#c9c0b0', tejado: '#3f8f72' }],

    // ---- paredes y huecos ----
    ['ventana', { en: [VENTANA.x, VENTANA.y, ZF], ancho: VENTANA.ancho, alto: VENTANA.alto, cortinas: '#d9b13a', cristal: false }],
    ['puerta_interior', { id: 'puerta', en: [PUERTA.x, 0, ZF], ancho: 0.95, color: '#a8693d', marco: '#efe6d2' }],
    ['guarida_pasillo', { en: [PUERTA.x, 0, ZF - 0.13], ancho: 1.3, fondo: 1.4, alto: 2.4 }],
    ['reloj_pared', { id: 'reloj_guarida', en: [-0.35, 2.05, -2.59], anda: true, velocidad: 900, hora: 1.2, marco: '#c9962f', radio: 0.27 }],
    ['estante', { en: [0.45, 2.2, -2.59], ancho: 1.0, semilla: 3 }],
    ['cuadro', { en: [-3.19, 1.7, -0.6], gira: 90, tipo: 'mapa', ancho: 1.3, alto: 0.9, marco: '#2f3340' }],
    ['cuadro', { en: [3.19, 1.75, -1.6], gira: -90, tipo: 'abstracto', ancho: 0.7, alto: 0.9, semilla: 4 }],
    ['lampara', { tipo: 'techo', en: [1.0, H, -0.85], alto: 0.5, color: '#2f7d5b', fuerza: 2.0, alcance: 5, colorLuz: '#ffcf86' }],

    // ---- la mesa del espía ----
    ['escritorio', { en: [MESA.x, 0, MESA.z], gira: MESA.gira, color: '#b3824f' }],
    ['ordenador', {
      id: 'pantalla_espia', en: enMesa(0.05, -0.1), gira: MESA.gira, escala: 1.45, torre: false,
      pantalla: 'texto', texto: 'SECRETO MILITAR', fondo: '#053d22', acento: '#8bffb0', color: '#3a3f52',
      luz: true, colorLuz: '#3dff8f', fuerza: 3.2,
    }],
    ['portatil', { en: enMesa(-0.58, 0.05), gira: MESA.gira + 18, pantalla: 'terminal', acento: '#7dffa8', fondo: '#06281a', semilla: 4 }],
    ['lampara_flexo', { en: enMesa(-0.6, -0.27), gira: MESA.gira + 25, color: '#e23b3b', fuerza: 1.7, alcance: 3.8 }],
    ['jarra', { en: enMesa(0.62, 0.15), color: '#f2efe6' }],
    ['router', { en: enMesa(0.55, -0.25), gira: MESA.gira }],
    ['guarida_papeles', { en: enMesa(0.5, 0.1 - 0.25), gira: MESA.gira - 8, alto: 0.12, semilla: 2, etiqueta: false }],
    ['rack', { en: enMesa(-0.3, -0.1, 0), gira: MESA.gira, alto: 0.5, ancho: 0.45, fondo: 0.5, unidades: 3, semilla: 2 }],
    ['silla_oficina', { en: [-2.05, 0, -0.55], gira: 205, color: '#2f9a6a' }],

    // ---- los papeles ULTRASECRETO y la basura ----
    ['guarida_papeles', { en: [-0.35, 0, -2.2], alto: 0.42, semilla: 1 }],
    ['guarida_papeles', { en: [-0.3, 0.42, -2.18], alto: 0.18, semilla: 6, gira: 12, etiqueta: false }],
    ['guarida_papeles', { en: [-0.62, 0, -1.65], alto: 0.26, semilla: 3, gira: -10 }],
    ['guarida_papeles', { en: [0.0, 0, -0.35], alto: 0.16, semilla: 4, gira: 20 }],
    ['guarida_papeles', { en: [-2.75, 0, -1.95], alto: 0.5, semilla: 5, gira: 25 }],
    ['guarida_papeles', { tipo: 'carpeta', en: [-0.15, 0, -1.6], gira: -12 }],
    ['guarida_papeles', { tipo: 'carpeta', en: [2.75, 1.32, -2.35], gira: -20 }],
    ['guarida_pizza', { en: [0.45, 0.01, -0.2], n: 4, semilla: 1, abierta: true }],
    ['guarida_pizza', { en: [-2.7, 0.01, 0.35], n: 2, semilla: 3, abierta: false }],
    ['libros', { en: [-2.85, 0, -0.95], n: 6, semilla: 2 }],
    ['guarida_cables', { en: [-1.3, 0, -1.05], puntos: [[0, 0], [0.6, 0.35], [1.2, 0.15], [1.7, 0.7], [2.6, 0.55]] }],
    ['regleta', { en: [1.35, 0.01, -0.45], gira: 15 }],
    ['alfombra', { en: [-0.55, 0.012, -0.75], ancho: 2.0, largo: 2.2, gira: 12, color: '#b3263a', borde: '#e3b33d', motivo: '#6e1830' }],

    // ---- junto a la puerta: cajas y el maletín (oculto en reposo) ----
    ['caja', { en: [0.3, 0, -2.15], tam: [0.7, 0.6, 0.6], tipo: 'madera' }],
    ['caja', { en: [0.3, 0.6, -2.15], tam: [0.62, 0.6, 0.55], tipo: 'madera', gira: 8 }],
    ['caja', { en: [2.55, 0, -1.45], tam: [0.5, 0.4, 0.45], tipo: 'carton', gira: -10 }],
    ['maletin', { id: 'maletin', en: [0.3, 1.2, -2.12], gira: -12, escala: 1.4, abierto: true, lleno: true, color: '#3a2618' }],
    ['archivador', { en: [2.75, 0, -2.3], color: '#6f8f7a' }],
    ['estanteria', { en: [3.03, 0, -0.35], gira: -90, ancho: 1.1, alto: 1.9, semilla: 6 }],
    ['maceta', { en: [2.7, 0, 0.6], alto: 0.9, semilla: 2 }],

    // ---- primer término: lo que queda por el suelo ----
    ['alfombra', { en: [1.35, 0.011, 0.55], redonda: true, ancho: 1.6, largo: 1.6, color: '#2a62c9' }],
    ['saco', { en: [2.75, 0, 0.0], alto: 0.6, color: '#6a9a54', parche: false }],
    ['guarida_pizza', { en: [0.15, 0.01, 1.25], n: 2, semilla: 5, abierta: false }],
    ['guarida_papeles', { en: [1.7, 0.012, 0.35], alto: 0.07, semilla: 7, gira: -25 }],
    ['guarida_papeles', { en: [-1.35, 0, 0.75], alto: 0.2, semilla: 8, gira: 35 }],
    ['caja', { en: [2.35, 0, 1.05], tam: [0.7, 0.5, 0.55], tipo: 'carton', gira: 20 }],
    ['libros', { en: [2.3, 0.5, 1.05], n: 4, semilla: 5 }],
    ['papelera', { en: [-2.1, 0, 0.9], semilla: 5, papeles: 4 }],
  ],
  montar(plato) {
    // el maletín lleno de fajos queda oculto en reposo: el plano 21 lo enseña (piezas.maletin.visible = true)
    const m = plato.piezas.maletin;
    if (m) { m.visible = false; plato.reposo(m, { visible: false }); }
  },
  banco: {
    centro: [0, 0, -1.2],
    amplitud: 6,
    figurantes: [[-0.75, 0, -1.15], [1.2, 0, -1.65]],
    camaras: [
      { pos: [0.9, 1.45, 2.6], mira: [-0.3, 1.25, -1.4], focal: 22 },                                                 // general
      { a: ['figurante1', 'pantalla_espia'], plano: 'medio', lado: 20, focal: 40 },                                    // plano 11
      { a: 'figurante1', plano: 'primer', lado: -15, focal: 45 },                                                      // plano 16
      { pos: [0.15, 1.5, 1.35], mira: [-0.6, 1.6, -1.6], focal: 32 },                                                                                // plano 20
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 10, apunta: 0.6, focal: 40 },                                  // plano 21
    ],
    corto: {
      reparto: {
        figurante1: { ropa: { color: '#7a3fc4' }, sombrero: 'capucha', piernas: '#2a2238' },
        figurante2: { cuerpo: 'tunica', ropa: { color: '#5a5f6e', cinturon: '#2a2a30' }, sombrero: 'sombrero', bigote: 'grande' },
      },
    },
  },
};
