// Oficina enorme de pantallas (Londres, Inglaterra, 2017)
//
// Sala de 16 × 14 m (x −8..8, z −7..7, techo a 5,2 m). Cuatro filas de seis escritorios (tres a cada lado de un pasillo
// central de 4,5 m con una alfombra naranja por donde corre el ladrón). La cámara mira desde +Z (la entrada).
//
// PANTALLAS ROJAS: cada ordenador azul es `pc_f<fila>_<n>` y tiene su gemelo rojo, oculto y en el mismo sitio,
// `pcr_f<fila>_<n>`. Fila 1 = la más cercana a la entrada (z 3,8), fila 4 = la del fondo (z −4,9).
// n = 1..6: 1,2,3 = lado izquierdo (de dentro afuera: x −3, −4.9, −6.8); 4,5,6 = lado derecho (x 3, 4.9, 6.8).
// En un plano: `import { ponRojo } from '../platos/oficina.js'` y, dentro de `alFotograma`,
//   ponRojo(piezas, 2, 1, true)   // fila 2, ordenador 1 → rojo
//   ponRojo(piezas, 3, null, true) // toda la fila 3 → rojo (n = null)
// (cada fotograma empieza con todo azul: solo se escribe lo que se pone rojo, en función de tLocal).
import '../piezas/oficina-pcrojo.js';
import '../piezas/oficina-calendario.js';
import '../piezas/oficina-luminaria.js';
import '../piezas/oficina-ampliacion.js';

const FILAS_Z = [3.8, 0.9, -2.0, -4.9];
const COLS_X = [-3, -4.9, -6.8, 3, 4.9, 6.8];
const MESA_Y = 0.75;
const SILLAS = ['#e8453c', '#f2b01e', '#2aa7c9', '#8a4fd6', '#3aa655', '#ff7a2f'];
const ACENTOS = ['#5cf2c2', '#7fd1ff', '#5cf2c2', '#9ecbff', '#7dffa0', '#5cf2c2'];
const TIPOS = ['codigo', 'grafica', 'tabla', 'codigo', 'terminal', 'grafica'];

/** Pone rojo (o vuelve a azul) el ordenador `n` de la fila `f`; con `n` null (o 'fila'), toda la fila. */
export function ponRojo(piezas, f, n, rojo = true) {
  const ns = n == null || n === 'fila' ? [1, 2, 3, 4, 5, 6] : [n];
  for (const k of ns) {
    const a = piezas[`pc_f${f}_${k}`], b = piezas[`pcr_f${f}_${k}`];
    if (a) a.visible = !rojo;
    if (b) b.visible = !!rojo;
  }
}
/** Pone rojo todo el plató (todas las filas). */
export function todoRojo(piezas, rojo = true) { for (let f = 1; f <= 4; f++) ponRojo(piezas, f, null, rojo); }

const piezas = [];
// ---- lo grande: ventanas y fondo de pared
const VENT_X = [-6.2, -3.4, 3.4, 6.2];
for (const x of VENT_X) piezas.push(['ventana', { en: [x, 1.7, -7], ancho: 2.2, alto: 2.7, marco: '#fff3d6', cortinas: null }]);
piezas.push(['cartel', { tipo: 'pared', texto: 'VIERNES\n12 DE MAYO', ancho: 4.4, altoCartel: 1.8, en: [0, 3.6, -6.98], fondo: '#d62f2f', colorTexto: '#fff6a8', id: 'cartel_fecha' }]);
piezas.push(['oficina_calendario', { en: [0, 1.95, -6.97], ancho: 0.95, id: 'calendario' }]);
piezas.push(['reloj_pared', { en: [-7.97, 4.2, -1.5], gira: 90, radio: 0.4, anda: false, hora: 4.5 }]);
piezas.push(['monitor_pared', { en: [7.97, 1.6, 2.0], gira: -90, ancho: 3.2, alto: 1.8, pantalla: 'grafica', acento: '#5cf2c2', fondo: '#0c1638', id: 'monitor_pared' }]);
piezas.push(['cuadro', { en: [-7.97, 2.4, 3.2], gira: 90, ancho: 1.6, alto: 1.1, tipo: 'abstracto', semilla: 4 }]);
piezas.push(['cuadro', { en: [-7.97, 2.4, -4.3], gira: 90, ancho: 1.4, alto: 1.0, tipo: 'mapa', semilla: 2 }]);

// ---- luminarias colgadas (tres hileras largas)
for (const x of [-4.6, 4.6]) for (const z of [-4.2, 0, 4.2]) piezas.push(['oficina_luminaria', { en: [x, 5.2, z], largo: 3.2, ancho: 0.7, cuelga: 0.3 }]);

piezas.push(['oficina_ampliacion', { en: [0, 0, 0] }]);

// ---- alfombra del pasillo (la ruta del ladrón)
piezas.push(['alfombra', { en: [0, 0.015, -0.2], ancho: 2.4, largo: 13, color: '#ff8a1f', borde: '#ffd23f', motivo: '#e2541b' }]);

// ---- escritorios, sillas y ordenadores (azul + rojo oculto)
FILAS_Z.forEach((z, fi) => {
  COLS_X.forEach((x, ci) => {
    const f = fi + 1, n = ci + 1;
    piezas.push(['escritorio', { en: [x, 0, z], ancho: 1.5, color: ci % 2 ? '#e0a45e' : '#cf9150', patas: '#2c3a63' }]);
    const base = { en: [x - 0.12, MESA_Y, z - 0.1], semilla: f * 7 + n };
    piezas.push(['ordenador', { ...base, id: `pc_f${f}_${n}`, pantalla: TIPOS[(ci + fi) % 6], acento: ACENTOS[(ci + fi) % 6], fondo: (ci + fi) % 3 === 1 ? '#0d3a2e' : '#0f2a6b' }]);
    piezas.push(['oficina_pcrojo', { ...base, id: `pcr_f${f}_${n}` }]);
    // silla: en el hueco entre escritorios (hacia fuera), girada hacia el pasillo, para que no tape la pantalla
    const lado = x < 0 ? -1 : 1;
    piezas.push(['silla_oficina', { en: [x + lado * (ci % 3 === 2 ? 0.8 : 0.95), 0, z + 0.85], gira: -lado * (150 + (fi * 17) % 40), color: SILLAS[(ci + fi * 2) % 6] }]);
  });
});

// ---- el entorno: plantas, archivadores, impresoras, vending, papeleras
piezas.push(['planta', { en: [-7.2, 0, 6.2], alto: 1.9, semilla: 3, maceta: '#d9534f' }]);
piezas.push(['planta', { en: [7.2, 0, 6.2], alto: 1.7, semilla: 5, maceta: '#f2b01e' }]);
piezas.push(['planta', { en: [-7.3, 0, -6.2], alto: 2.1, semilla: 8, maceta: '#2aa7c9' }]);
piezas.push(['planta', { en: [7.3, 0, -6.2], alto: 1.8, semilla: 2, maceta: '#8a4fd6' }]);
piezas.push(['planta', { en: [-1.7, 0, -6.3], alto: 1.5, semilla: 6 }]);
piezas.push(['planta', { en: [1.7, 0, -6.3], alto: 1.5, semilla: 9, maceta: '#e8453c' }]);
piezas.push(['planta', { en: [-2.1, 0, 2.3], alto: 1.3, semilla: 4, maceta: '#ff7a2f' }]);
piezas.push(['archivador', { en: [-7.5, 0, 1.5], gira: 90, color: '#3a7bd5' }]);
piezas.push(['archivador', { en: [-7.5, 0, 0.9], gira: 90, color: '#3a7bd5' }]);
piezas.push(['archivador', { en: [7.5, 0, -2.2], gira: -90, color: '#e8453c' }]);
piezas.push(['archivador', { en: [7.5, 0, -2.8], gira: -90, color: '#e8453c' }]);
piezas.push(['impresora', { en: [7.5, 0.0, 5.2], gira: -90, escala: 1.6, color: '#f4f0e6' }]);
piezas.push(['maquina_vending', { en: [6.9, 0, 6.7], color: '#2a7fd6', texto: 'CAFE', luz: false }]);
piezas.push(['maquina_vending', { en: [-6.9, 0, 6.7], color: '#e8453c', texto: 'SNACKS', luz: false }]);
piezas.push(['papelera', { en: [-1.9, 0, -3.3] }]);
piezas.push(['papelera', { en: [2.5, 0, -3.0], color: '#d9534f' }]);
piezas.push(['estanteria', { en: [-7.7, 0, 2.6], gira: 90, ancho: 1.4, alto: 2.2, semilla: 3 }]);
piezas.push(['estanteria', { en: [7.7, 0, 0.6], gira: -90, ancho: 1.4, alto: 2.2, semilla: 5 }]);
piezas.push(['estanteria', { en: [7.7, 0, -5.2], gira: -90, ancho: 1.4, alto: 2.2, semilla: 7 }]);
piezas.push(['pizarra', { en: [-7.97, 0.9, 5.2], gira: 90, pie: false, ancho: 1.6, alto: 1.0 }]);

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  sala: {
    ancho: 16, fondo: 14, alto: 5.2,
    pared: '#f3c968', pared_fondo: '#f5a85a', pared_izq: '#f3c968', pared_der: '#f3c968',
    suelo: '#3f77c4', zocalo: '#2c3a63', zocaloAlto: 0.2,
    sombra: true,
    huecos: [
      ...VENT_X.map((x) => ({ pared: 'fondo', x, y: 1.7, ancho: 2.2, alto: 2.7 })),
      { pared: 'izq', x: -3.2, y: 1.7, ancho: 2.2, alto: 2.7 },
      { pared: 'izq', x: 0.6, y: 1.7, ancho: 2.2, alto: 2.7 },
      { pared: 'der', x: -4.4, y: 1.7, ancho: 2.2, alto: 2.7 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 60, alto: 70, base: -28, luces: true, encendidas: 0.2, bruma: 0.2 },
  ],
  marcas: {
    entrada: [0, 0, 6],
    pasillo_fin: [0, 0, -6],
    fila_nueva: [-3, 0, -2],
    centro: [0, 0, 0],
  },
  piezas,
  montar(plato) {
    // los ordenadores rojos nacen ocultos (el reposo se apunta al terminar de montar)
    for (const [id, g] of Object.entries(plato.piezas)) if (id.startsWith('pcr_f')) g.visible = false;
  },
  banco: {
    centro: [0, 0, 0],
    amplitud: 14,
    figurantes: [[-3, 0, -0.9], [0, 0, 4.5]],
    camaras: [
      // plano 3: general alto desde la entrada, mirando todo el pasillo y las filas
      { pos: [0, 5.0, 9.6], mira: [0, 0.3, -2], focal: 19 },
      // plano 12: medio del personaje en el pasillo, con una fila de pantallas detrás
      { a: 'figurante1', plano: 'americano', lado: 42, focal: 35 },
      // plano 3, versión más baja y centrada
      { pos: [0, 4.3, 9], mira: [0, 0.9, -3], focal: 22 },
    ],
  },
};
