// Estacionamiento frente a un estadio (Oakland, EE. UU., 2012): gran lote de asfalto violeta al atardecer, plazas pintadas llenas de coches, un lote vacío con oro en medio, estadio iluminado al fondo, farolas, vallas de obra y cartel «P».
// MARCAS: aficionado [-1.2,0,1] · colega [1.4,0,1] · lote_vacio [0,0,-3] · plaza [-2.2,0,-1] (plaza vacía dentro del lote) · furgo [-3,0,-1.5] (hacia [4,0,-1.5]) · estadio [0,0,-30]
// IDS: lote_vacio (rayas y suelo del lote 6×5), oro (lingotes que brillan; se pueden ocultar), estadio, furgo (furgoneta + cajas «44» en la baca; partes rueda_*),
//   vendido (cartel_precio «VENDIDO», OCULTO por defecto: sácalo con alFotograma), cuarto (cercado de conos y cinta en el cuarto del fondo derecho del lote, x 0,6..2,9, z -5,3..-3,3)
// LUZ: atardecer (aguanta dia). Cámaras de planos 14, 15, 16 y 17 en banco.camaras.
import '../piezas/estacionamiento-estadio.js';
import '../piezas/estacionamiento-caja44.js';
import '../piezas/estacionamiento-furgo.js';
import '../piezas/estacionamiento-cercado.js';
import '../piezas/estacionamiento-rayas.js';
import '../piezas/estacionamiento-oro.js';

const COCHES = ['#ee3b3b', '#2f6fe8', '#ffd23a', '#ff7a1a', '#f6f1e6', '#a247dd', '#14b8b0', '#ff4fa3', '#2b2f86', '#ff5a36', '#4fa8ff', '#fff0b0', '#d62fa0', '#1f8fd0'];
const pieza = (i, n = COCHES.length) => COCHES[(i * 5 + 3) % n];

const piezas = [];
const puntos = [];   // (reservado)

// ---- suelo pintado -------------------------------------------------------------------------------------------------
// fila 1 (pegada al lote): plazas de 2,5 m, z de -7,5 a -2,6; las rayas empiezan en x = ±3 (borde del lote)
const xsD = [3, 5.5, 8, 10.5, 13, 15.5, 18, 20.5, 23, 25.5];
const xsI = xsD.map((x) => -x);
piezas.push(['estacionamiento_rayas', { en: [0, 0, 0], xs: xsD, z0: -7.5, z1: -2.6, color: '#fff2c8' }]);
piezas.push(['estacionamiento_rayas', { en: [0, 0, 0], xs: xsI, z0: -7.5, z1: -2.6, color: '#fff2c8' }]);
// fila 2: plazas de 2,5 m con el eje en x = 0, z de -12,5 a -7,5
const xs2 = []; for (let k = -10; k <= 10; k++) xs2.push(1.25 + 2.5 * k - 2.5 * 0);
piezas.push(['estacionamiento_rayas', { en: [0, 0, 0], xs: xs2.filter((x) => Math.abs(x) < 25.5), z0: -12.5, z1: -7.5, color: '#ffd23a' }]);

// el lote vacío del centro, 6 × 5 m
piezas.push(['estacionamiento_lote', { en: [0, 0, -3], ancho: 6, fondo: 5, id: 'lote_vacio' }]);

// ---- coches -------------------------------------------------------------------------------------------------------
let n = 0;
for (let k = 0; k < 9; k++) for (const s of [1, -1]) {
  const x = s * (4.25 + 2.5 * k);
  const vacia = (s === 1 && k === 7);
  if (vacia) continue;
  piezas.push(['coche', { en: [x, 0, -5.05], gira: (n % 4 === 1 || n % 5 === 2) ? 270 : 90, color: pieza(n) }]);
  n++;
}
for (let k = -9; k <= 9; k++) {
  if (k === 4 || k === -6) continue;
  piezas.push(['coche', { en: [k * 2.5, 0, -10.0], gira: (n % 3 === 0 || n % 7 === 2) ? 270 : 90, color: pieza(n + 2) }]);
  n++;
}
// coches en batería a lo largo del pasillo del estadio
for (const s of [1, -1]) for (let k = 0; k < 4; k++) {
  piezas.push(['coche', { en: [s * (10 + 5.4 * k), 0, -14.3], gira: s > 0 ? 0 : 180, color: pieza(n + 4) }]);
  n++;
}

// fila 0 (primer término): plazas con coches solo en los lados, pasillo central libre para los personajes
piezas.push(['estacionamiento_rayas', { en: [0, 0, 0], xs: [-6.5, -9, -11.5, -14, -16.5, -19, 6.5, 9, 11.5, 14, 16.5, 19], z0: 3.4, z1: 8.4, color: '#fff2c8', fondo: false }]);
for (const x of [-7.75, -10.25, -12.75, 7.75, 10.25, 12.75, 15.25]) { piezas.push(['coche', { en: [x, 0, 6.0], gira: n % 2 ? 270 : 90, color: pieza(n + 6) }]); n++; }
piezas.push(['estacionamiento_flecha', { en: [-0.3, 0, 7.5], largo: 3, color: '#ffd23a' }]);
piezas.push(['estacionamiento_flecha', { en: [-3.5, 0, 5.3], largo: 2.6, gira: 25, color: '#fff2c8' }]);

// badén amarillo y negro, cintas de rayas y manchas en el pasillo de primer término
piezas.push(['estacionamiento_baden', { en: [0, 0, 3.3], largo: 9.6 }]);
piezas.push(['charco', { en: [2.6, 0.012, 3.9], ancho: 1.6, fondo: 0.9, color: '#2b1f7a', borde: '#2b1f7a', gira: -8 }]);
piezas.push(['charco', { en: [-2.4, 0.012, 4.6], ancho: 2.4, fondo: 1.1, color: '#3a2a92', borde: '#3a2a92', gira: 14 }]);
piezas.push(['estacionamiento_cono', { en: [-2.7, 0, 2.7] }]);
piezas.push(['estacionamiento_cono', { en: [3.0, 0, 2.6] }]);

// ---- el hueco: oro, cercado del cuarto, cartel VENDIDO ------------------------------------------------------------------
piezas.push(['estacionamiento_oro', { en: [-0.8, 0, -3.4], id: 'oro' }]);
piezas.push(['estacionamiento_cercado', { en: [1.75, 0, -4.3], ancho: 2.3, fondo: 2.0, id: 'cuarto' }]);
piezas.push(['cartel_precio', { en: [1.75, 0, -4.3], texto: 'VENDIDO', color: '#e0213f', colorTexto: '#fff6a8', alto: 1.6, tam: 0.9, id: 'vendido' }]);
// charcos de aceite sobre el asfalto (rompen el plano liso)
piezas.push(['charco', { en: [-4.2, 0.012, 0.3], ancho: 1.8, fondo: 1.0, color: '#2b1f7a', borde: '#2b1f7a', gira: 20 }]);
piezas.push(['charco', { en: [5.4, 0.012, 1.2], ancho: 1.4, fondo: 0.8, color: '#3a2a92', borde: '#3a2a92', gira: -12 }]);
piezas.push(['charco', { en: [-8.5, 0.012, -1.4], ancho: 2.2, fondo: 1.2, color: '#2b1f7a', borde: '#2b1f7a' }]);

// ---- la furgoneta -------------------------------------------------------------------------------------------------------
piezas.push(['estacionamiento_furgo', { en: [-3, 0, -1.5], id: 'furgo' }]);

// ---- estadio al fondo -----------------------------------------------------------------------------------------------------
piezas.push(['estacionamiento_estadio', { en: [0, 0, -30], id: 'estadio' }]);
// explanada ante el estadio y pasillo (más claros que el asfalto)
piezas.push(['camino', { en: [0, 0.013, -16.4], gira: 90, largo: 90, ancho: 3.4, textura: 'hormigon', color: '#b983e0' }]);
piezas.push(['camino', { en: [0, 0.012, -20.5], gira: 90, largo: 110, ancho: 5, textura: 'hormigon', color: '#d198d6' }]);
piezas.push(['camino', { en: [0, 0.014, -23.5], gira: 0, largo: 7, ancho: 8, textura: 'hormigon', color: '#e8b0dc' }]);

// ---- mobiliario del lote -------------------------------------------------------------------------------------------------------
// valla de obra junto a la explanada, con hueco para la entrada
for (const x of [-26, -22, -18, -14, -10]) piezas.push(['valla', { en: [x, 0, -16.9], tipo: 'obra', largo: 4 }]);
for (const x of [10, 14, 18, 22, 26]) piezas.push(['valla', { en: [x, 0, -16.9], tipo: 'obra', largo: 4 }]);
// valla lateral y valla corta cerca de cámara
for (const z of [-3, -7, -11]) { piezas.push(['valla', { en: [30, 0, z], gira: 90, tipo: 'obra', largo: 4 }]); piezas.push(['valla', { en: [-30, 0, z], gira: 90, tipo: 'obra', largo: 4 }]); }
piezas.push(['valla', { en: [-8.6, 0, 3.6], tipo: 'obra', largo: 4 }]);
piezas.push(['valla', { en: [-4.6, 0, 3.6], tipo: 'obra', largo: 4 }]);
// farolas del lote: encienden el atardecer (3 con luz puntual: el plató admite 10)
piezas.push(['farola', { en: [-5.5, 0, -7.6], alto: 7.5, brazo: 1.5, color: '#2b2f86', id: 'farola_i' }]);
piezas.push(['farola', { en: [5.5, 0, -7.6], alto: 7.5, brazo: 1.5, color: '#2b2f86', id: 'farola_d' }]);
piezas.push(['farola', { en: [-17, 0, -12.6], alto: 7.5, brazo: 1.5, color: '#2b2f86', luz: false }]);
piezas.push(['farola', { en: [17, 0, -12.6], alto: 7.5, brazo: 1.5, color: '#2b2f86', luz: false }]);
piezas.push(['farola', { en: [-26, 0, -4], alto: 7.5, brazo: 1.5, color: '#2b2f86', luz: false }]);
piezas.push(['farola', { en: [26, 0, -4], alto: 7.5, brazo: 1.5, color: '#2b2f86', luz: false }]);
piezas.push(['banderines', { en: [-5.5, 6.4, -7.6], largo: 11, caida: 0.9, n: 14 }]);
// cartel de poste «P» a la izquierda en primer término, y pagador a la derecha
piezas.push(['cartel', { en: [-3.3, 0, 2.3], texto: 'P', tipo: 'poste', ancho: 1.0, altoCartel: 1.0, alto: 2.7, fondo: '#2a57c9', colorTexto: '#ffffff', id: 'cartel_p' }]);
piezas.push(['cajero', { en: [4.3, 0, 2.4], texto: 'PAGO', mensaje: '$', color: '#e8308f', id: 'pagador' }]);
piezas.push(['senal', { en: [8.5, 0, 0.5], tipo: 'cartel', texto: 'LOT B', alto: 2.8 }]);
piezas.push(['cartel', { en: [-13, 0, 0.5], texto: 'GAME DAY', tipo: 'dos_postes', ancho: 4.4, altoCartel: 1.1, alto: 3.2, fondo: '#e8308f', colorTexto: '#fff6a8' }]);
// conos y pequeños objetos
for (const [x, z] of [[-6.2, -0.4], [-6.9, 0.6], [7.2, -0.3], [9.4, 2.6], [-10.5, 2.2]]) piezas.push(['estacionamiento_cono', { en: [x, 0, z] }]);
piezas.push(['contenedor', { en: [-6.0, 0, -2.1], color: '#2a57c9', gira: 90 }]);
piezas.push(['contenedor', { en: [11.5, 0, -1.9], color: '#ff7a1a', gira: -90 }]);
piezas.push(['banco_calle', { en: [6.6, 0, 3.6], color: '#ffd23a' }]);
piezas.push(['kiosco', { en: [-20, 0, -15.0], texto: 'HOT DOGS', toldo: '#ff4fa3', color: '#ffb020' }]);
// árboles pequeños y arbustos
piezas.push(['arbol', { dispersa: { n: 9, zona: [-28, -15.6, 28, -14.4], semilla: 5, escala: [0.8, 1.1], separa: 5, libre: [[0, -15, 6]] }, alto: 3.6, tipo: 'redondo', color: '#44b84a' }]);
piezas.push(['arbol', { dispersa: { n: 6, zona: [-33, -10, -29, 4], semilla: 2, escala: [0.9, 1.2], separa: 4 }, alto: 4.0, tipo: 'redondo', color: '#58c44a' }]);
piezas.push(['arbol', { dispersa: { n: 6, zona: [29, -10, 33, 4], semilla: 6, escala: [0.9, 1.2], separa: 4 }, alto: 4.0, tipo: 'redondo', color: '#58c44a' }]);
piezas.push(['arbusto', { dispersa: { n: 8, zona: [-28, -16.1, 28, -15.9], semilla: 4, escala: [0.8, 1.1], separa: 4, libre: [[0, -16, 5]] }, color: '#3fb04a', flores: '#ff5d73' }]);
piezas.push(['arbusto', { en: [-9.8, 0, 3.2], color: '#3fb04a', flores: '#ffd23a' }]);

export default {
  luz: { base: 'atardecer', sol: { az: 70, el: 12 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'hormigon', color: '#4a3b9c' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 60, base: -2, color: '#8a4fc0', color2: '#e0589a', bruma: 0.45, semilla: 3 },
    { tipo: 'ciudad', distancia: 250, alto: 55, base: -2, color: '#6a3fb8', color2: '#d65aa0', bruma: 0.35, semilla: 6, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    aficionado: [-1.2, 0, 1.0], colega: [1.4, 0, 1.0], lote_vacio: [0, 0, -3], plaza: [-2.2, 0, -1.0], furgo: [-3, 0, -1.5], estadio: [0, 0, -30],
    furgo_fin: [4, 0, -1.5], cuarto: [1.75, 0, -4.3], oro: [-0.8, 0, -3.4], vendido: [1.75, 0, -4.3],
  },
  piezas,
  montar(plato) {
    // ocultos en reposo: los saca el plano que los necesita con alFotograma (piezas.vendido.visible = true ...)
    for (const id of ['vendido', 'furgo']) if (plato.piezas && plato.piezas[id]) plato.piezas[id].visible = false;
  },
  banco: {
    centro: [0, 2, -3], amplitud: 14,
    figurantes: [[-1.2, 0, 1.0], [1.4, 0, 1.0]],
    camaras: [
      // plano 14: medio bajo, lado 20°, los dos personajes y la fila de coches con la plaza vacía
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 20, altura: -6, apunta: 0.55, focal: 35 },
      // plano 15 (inicio): general bajo, el lote y el estadio detrás
      { a: [0, 1.5, -3], alto: 14, lado: 0, altura: -4, apunta: 0.5, focal: 30 },
      // plano 15 (final del empuje): `a: lote_vacio`
      { a: 'lote_vacio', plano: 'general', lado: 0, altura: -4, apunta: 0.3, focal: 28 },
      // plano 16: conjunto sobre el lote (cinta + cuarto con VENDIDO)
      { a: [0.5, 0, -3.2], plano: 'conjunto', lado: -12, altura: 6, apunta: 0.3, focal: 35 },
      // plano 17: medio siguiendo la furgoneta a mitad de camino
      { a: [0.5, 0.2, -1.5], plano: 'americano', lado: 10, altura: 2, apunta: 0.5, focal: 35 },
    ],
  },
};
