// noche — el patio trasero de un estudio de TV de noche y plató de explicación (Pittsburgh, EE. UU., 1980). NUEVO.
//
// Patio de servicio al aire libre: fachada de ladrillo del estudio al fondo, farolas, contenedores, valla, una cámara de TV
// aparcada y, a la izquierda, un bidón ardiendo con las pelotas azules. En el centro, el panel de los mil resultados y,
// delante, tres dados de plomo. Luz `noche` (azul) con charcos cálidos de farola, fuego y lámpara de la puerta.
//
// MARCAS
//   barril [-3.0,0,-2.5]   el bidón (boca a y = 0,95)      ceniza [-3.0,0,-1.8]   montón de cenizas con pelotas
//   pintor [-1.5,0,-0.6]   dónde está el pintor            panel [0,1.3,-5.0]     centro del panel (el panel real: y 0–2,7)
//   dado0 [-1.4,0,-1.5]  dado1 [0,0,-1.5]  dado2 [1.4,0,-1.5]   los tres dados (reposan en el suelo; centro a y ≈ 0,3)
//   oro0..oro7             los ocho cuadritos dorados (en la cara del panel);  centro [0,0,-2.5]
// IDS Y PARTES
//   barril (noche_barril)     partes.llama. Efectos fuego/humo: en 'barril' (la boca está a y = 0,95: usa desplaza [0,0.95,0])
//   ceniza (noche_ceniza)
//   mil (noche_rejilla_mil)   partes.resto (992 cuadritos azules + luz azul: `visible=false`, scale 0 o position.y negativa),
//                             partes.ocho (8 dorados + luz dorada)
//   dado0, dado1, dado2 (noche_dado_plomo, plomo:true)  partes.cuerpo (pivote en el centro del dado; rotar/subir para rebotar)
//   camara_tv, fachada
// Con ligero (todas las caras limpias): plato.pon(['noche_dado_plomo', { plomo: false, id: 'x' }]).
import '../piezas/pelota.js';
import '../piezas/noche-rejilla_mil.js';
import '../piezas/noche-dado_plomo.js';
import '../piezas/noche-barril.js';
import '../piezas/noche-ceniza.js';
import '../piezas/noche-camara_tv.js';
import '../piezas/noche-fachada.js';
import { centroOcho } from '../piezas/noche-rejilla_mil.js';

const PANEL = [0, 0, -5.0];
const oro = (k) => { const c = centroOcho(k); return [+(PANEL[0] + c[0]).toFixed(2), +(PANEL[1] + c[1]).toFixed(2), +(PANEL[2] + c[2]).toFixed(2)]; };

const marcas = {
  barril: [-3.0, 0, -2.5], ceniza: [-3.0, 0, -1.8], pintor: [-1.5, 0, -0.6], panel: [0, 1.3, -5.0],
  dado0: [-1.4, 0, -1.5], dado1: [0, 0, -1.5], dado2: [1.4, 0, -1.5], centro: [0, 0, -2.5],
};
for (let k = 0; k < 8; k++) marcas['oro' + k] = oro(k);

// el banco: una cámara por plano real (15 a 19); la 5.ª esconde `resto` como hará el plano 17
const camaras = [
  /* 0 · p15 barril general */   { a: [-2.6, 1.0, -2.3], alto: 6.2, apunta: 0, lado: 8, altura: 4, focal: 35 },
  /* 1 · p15 empuje a brasas */  { a: [-3.0, 1.0, -2.5], alto: 2.3, apunta: 0, lado: -6, altura: 8, focal: 40 },
  /* 2 · p15 medio del pintor */ { a: 'figurante1', plano: 'medio', lado: 14, focal: 40 },
  /* 3 · p16 panel general baja */ { a: [0, 1.35, -5.0], alto: 7.0, apunta: 0, lado: 0, altura: -8, focal: 28 },
  /* 4 · p17 los ocho de cerca */ { a: [0, 1.35, -4.9], alto: 6.8, apunta: 0, lado: 0, focal: 35, oculta: true },
  /* 5 · p18 dados a ras de suelo */ { pos: [0.3, 0.3, 3.8], mira: [0, 0.35, -1.5], focal: 30 },
  /* 6 · p19 detalle dado de plomo */ { a: 'dado1', alto: 1.4, apunta: 0.4, lado: -12, altura: 32, focal: 40, balanceo: 3 },
];

export default {
  luz: 'noche',
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'hormigon', color: '#4a5278' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 70, base: -2, luces: true, encendidas: 0.5, color: '#1c2766', bruma: 0.35 },
    { tipo: 'ciudad', distancia: 75, alto: 38, base: -1, luces: true, encendidas: 0.4, color: '#27337e', color2: '#3a4aa8', semilla: 5 },
  ],
  marcas,
  piezas: [
    // --- fondo: fachada del estudio ---
    ['noche_fachada', { en: [2.5, 0, -12.0], id: 'fachada' }],
    ['aire_acondicionado', { en: [-3.6, 2.6, -12.01] }],
    ['antena', { en: [11.0, 0, -9.5], escala: 1.6 }],
    ['valla', { en: [-10, 0, -8.2], largo: 12, tipo: 'metal', alto: 1.6 }],
    ['valla', { en: [4.5, 0, -8.2], largo: 14, tipo: 'metal', alto: 1.6 }],
    ['valla', { en: [-14, 0, -4.5], largo: 8, tipo: 'obra', gira: 90 }],
    // --- luz: farolas ---
    ['farola', { en: [-5.6, 0, -4.8], id: 'farola0', fuerza: 2.8 }],
    ['farola', { en: [5.4, 0, -3.6], gira: 180, id: 'farola1', fuerza: 2.4 }],
    // --- izquierda: zona del barril ---
    ['noche_barril', { en: marcas.barril, id: 'barril' }],
    ['noche_ceniza', { en: [-3.0, 0.01, -1.8], id: 'ceniza' }],
    ['contenedor', { en: [-6.4, 0, -6.2], color: '#2fa866', gira: 12 }],
    ['contenedor', { en: [-5.0, 0, -6.6], color: '#3d7fd9', gira: -6 }],
    ['contenedor', { en: [-7.8, 0, -4.0], color: '#e8a02a', gira: 70 }],
    ['barril', { en: [-5.0, 0, -3.0], color: '#7a4a8a' }],
    ['barril', { en: [-4.5, 0, -3.6], color: '#2f9f9a', alto: 0.9 }],
    ['caja', { en: [-4.2, 0, -1.2], tam: 0.7, tipo: 'madera', gira: 20 }],
    ['caja', { en: [-4.35, 0.7, -1.3], tam: 0.5, tipo: 'carton', gira: -15 }],
    ['cubo', { en: [-2.1, 0, -2.9], agua: null, color: '#d6492a' }],
    ['tocon', { en: [-5.9, 0, -0.2], alto: 0.45 }],
    // --- centro: panel y dados ---
    ['noche_rejilla_mil', { en: PANEL, id: 'mil' }],
    ['noche_dado_plomo', { en: marcas.dado0, id: 'dado0', giro: 35, plomo: true }],
    ['noche_dado_plomo', { en: marcas.dado1, id: 'dado1', giro: 0, plomo: true }],
    ['noche_dado_plomo', { en: marcas.dado2, id: 'dado2', giro: -50, plomo: true }],
    ['charco', { en: [2.6, 0.012, 0.6], ancho: 1.8, fondo: 0.9, color: '#35509e', borde: '#2a3260' }],
    // --- derecha: la cámara de TV, cables, material ---
    ['noche_camara_tv', { en: [3.9, 0, -1.4], gira: -28, id: 'camara_tv' }],
    ['caja', { en: [5.4, 0, -1.5], tam: [1.1, 0.8, 0.7], tipo: 'madera', color: '#3a4a7a', gira: -10 }],
    ['caja', { en: [5.6, 0.8, -1.6], tam: [0.8, 0.5, 0.6], tipo: 'carton', gira: 12 }],
    ['contenedor', { en: [7.0, 0, -5.4], color: '#d6492a', gira: -20 }],
    ['senal', { en: [4.4, 0, -6.4], tipo: 'aviso', escala: 1.1 }],
    ['cartel', { en: [-1.2, 0, -7.6], tipo: 'poste', texto: 'NO PARKING', ancho: 1.7, fondo: '#d62020', altoCartel: 0.6, alto: 2.0 }],
    ['planta', { en: [7.8, 0, -2.4], alto: 1.4 }],
    ['cubo', { en: [6.3, 0, -0.4], agua: '#4a9fe0', color: '#9aa4b2' }],
    ['cubo', { en: [6.8, 0, 0.1], agua: null, color: '#f2c230' }],
  ],
  banco: {
    centro: [0, 0, -2.5], amplitud: 12,
    figurantes: [marcas.pintor, [0.9, 0, 0.3]],
    camaras: camaras.map(({ oculta, ...c }) => c),
    corto: {
      planos: camaras.map((c, i) => {
        const { oculta, ...cam } = c;
        const act = { figurante1: { en: marcas.pintor, mira: 'der', pose: 'jarras', expresion: 'neutro', objeto: 'lupa' }, figurante2: { en: [0.9, 0, 0.3], mira: 'izq', pose: 'saludar', expresion: 'contento' } };
        return { plato: 'banco', de: i, camara: { ...cam, empuje: 0 }, actores: act, desenfoque: 0,
          alFotograma: oculta ? (t, { piezas }) => { piezas.mil.userData.partes.resto.visible = false; } : undefined };
      }),
    },
  },
};
