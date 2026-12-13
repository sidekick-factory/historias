// calle1974 — una calle con semáforo (Nueva York, 1974). De día, limpia y colorida (contraste con el 1906 ocre).
// Calle a lo largo de X: acera cercana (z > -2) donde actúa la gente, calzada (z -2 a -9) con paso de cebra y dos coches
// parados antes del cruce, acera lejana y fachadas de ladrillo. La cámara mira a −Z desde +Z.
import '../piezas/calle1974-fachada.js';
import '../piezas/calle1974-mobiliario.js';

const fachadas = [
  // x, ancho, pisos, color, rótulo, toldo, escape
  [-26, 9, 6, '#d9c7a0', 'LIBRERÍA', '#3d7fd9', false],
  [-17.5, 8, 4, '#a54a3a', 'PIZZA', '#e23b3b', false],
  [-9.5, 8, 7, '#7f9cb8', 'FARMACIA', '#1f7a4a', true],
  [-2, 7, 5, '#8e3c32', 'CAFÉ', '#f2c230', true],
  [5.5, 8, 8, '#e3c27a', 'ZAPATOS', '#7b3fa0', false],
  [14, 9, 5, '#b05a40', 'DELI', '#e23b3b', true],
  [23, 9, 6, '#6fa89a', 'BAR', '#3d7fd9', false],
  [32, 9, 7, '#c9a07a', 'RELOJES', '#1f7a4a', true],
];

export default {
  luz: { base: 'dia', sol: { az: 52, el: 30 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hormigon', color: '#4c4f5e' }, y: -0.17 },
  fondos: [
    { tipo: 'ciudad', distancia: 190, alto: 80, base: -4, bruma: 0.45 },
  ],
  marcas: {
    centro: [0, 0, 0],
    psico: [-2.4, 0, 0.8],
    peaton: [0.2, 0, 0.8],
    extrano: [2.4, 0, 0.8],
    fila_ini: [-4.5, 0, 1.6],
    fila_fin: [4.5, 0, 1.6],
    rebelde: [4.9, 0, 1.6],
    semaforo: [3.8, 0, -1.8],
    paso: [0, 0, -3],
  },
  piezas: [
    // suelo de la calle: aceras, calzada, paso de cebra
    ['calle1974_acera', { en: [0, -0.16, 6.9], largo: 90, fondo: 17.8, borde: 'fondo' }],
    ['calle1974_acera', { en: [0, -0.16, -10.9], largo: 90, fondo: 3.8, borde: 'frente' }],
    ['carretera', { en: [0, -0.16, -5.5], largo: 90, ancho: 7, aceras: false }],
    ['paso_cebra', { en: [0, -0.16, -5.5], ancho: 6.6, largo: 4, rayas: 7 }],
    // fachadas del otro lado de la calle
    ...fachadas.map(([x, ancho, pisos, color, rotulo, toldo, escape], i) => ['calle1974_fachada', { en: [x, 0, -12.8 - 3.5], ancho, fondo: 7, pisos, color, rotulo, toldo, escape, semilla: i + 1, bajo: 3.8 }]),
    ['calle1974_deposito', { en: [5.5, 3.8 + 8 * 3.1 + 0.85, -17.5], escala: 1.1 }],
    ['calle1974_deposito', { en: [-9.5, 3.8 + 7 * 3.1 + 0.85, -17.5] }],
    ['rascacielos', { en: [-26, 0, -52], escala: 1.3, color: '#5a7ab0' }],
    ['rascacielos', { en: [22, 0, -60], escala: 1.5, color: '#8a9fc4', pisos: 22 }],
    // detalles de la acera cercana
    ['calle1974_alcantarilla', { en: [-1.0, 0, 3.4] }],
    ['calle1974_alcantarilla', { en: [5.8, 0, 5.2] }],
    ['calle1974_alcantarilla', { en: [-6.4, 0, 6.8] }],
    ['calle1974_expendedor', { en: [-6.8, 0, 3.2], color: '#3d7fd9', texto: 'DAILY NEWS' }],
    ['calle1974_expendedor', { en: [-6.1, 0, 3.4], color: '#e23b3b', texto: 'NEWS', gira: -10 }],
    ['calle1974_expendedor', { en: [7.0, 0, 3.0], color: '#1f7a4a', texto: 'POST' }],
    ['contenedor', { en: [-8.3, 0, 2.2], color: '#2a8f6f' }],
    ['arbol', { en: [8.8, 0, 2.6], alto: 3.6, semilla: 11 }],
    ['calle1974_alcantarilla', { en: [-2.4, 0, 2.4] }],
    // primer término de la acera
    ['calle1974_carrito', { en: [-3.6, 0, 10.2], gira: 8 }],
    ['calle1974_vapor', { en: [1.7, 0, 10.6], alto: 1.4 }],
    ['calle1974_hidrante', { en: [-1.4, 0, 11.4] }],
    ['calle1974_expendedor', { en: [3.2, 0, 9.2], color: '#f2c230', texto: 'EXTRA' }],
    ['calle1974_alcantarilla', { en: [0, 0, 8.6], radio: 0.5 }],
    ['banco_calle', { en: [6.0, 0, 6.2] }],
    ['arbol', { en: [8.8, 0, 7.4], alto: 3.8, semilla: 14 }],
    ['arbusto', { en: [-7.2, 0, 6.0], flores: '#ff5d73' }],
    ['contenedor', { en: [-9.5, 0, 9.0], color: '#e23b3b' }],
    // semáforo y mobiliario de la acera cercana
    ['calle1974_semaforo', { en: [3.8, 0, -1.8], id: 'semaforo', estado: 'rojo' }],
    ['farola', { en: [-6.6, 0, -1.3], luz: false, color: '#2f3340' }],
    ['buzon', { en: [-5.5, 0, -0.9], color: '#2a57c9', texto: 'POST OFFICE' }],
    ['banco_calle', { en: [-4.0, 0, -1.25] }],
    ['arbol', { en: [-8.2, 0, -1.2], alto: 4.6, semilla: 3 }],
    ['calle1974_hidrante', { en: [6.4, 0, -1.2] }],
    ['contenedor', { en: [5.2, 0, -1.3], color: '#2fa866' }],
    ['cabina', { en: [8.4, 0, -1.0], color: '#2a57c9', texto: 'TELEPHONE' }],
    ['arbol', { en: [10.2, 0, -1.2], alto: 4.4, semilla: 5 }],
    ['kiosco', { en: [-11, 0, -0.8] }],
    ['senal', { en: [-1.0, 0, -1.6], tipo: 'cartel', texto: 'CROSSING', alto: 2.6 }],
    // acera lejana
    ['farola', { en: [8.5, 0, -9.7], luz: false, color: '#2f3340' }],
    ['arbol', { en: [-6.2, 0, -10.2], alto: 4.2, semilla: 8 }],
    ['calle1974_hidrante', { en: [2.4, 0, -9.5], color: '#f2c230' }],
    ['banco_calle', { en: [-0.5, 0, -9.6] }],
    ['contenedor', { en: [-3.4, 0, -9.7], color: '#3d7fd9' }],
    ['senal', { en: [-10.5, 0, -9.4], tipo: 'ceda' }],
    ['calle1974_vapor', { en: [7.2, 0, -8.3], alto: 1.5 }],
    // coches parados ante el cruce (a lo largo de X, morro a +X)
    ['coche', { en: [-4.4, 0, -3.8], color: '#f2c230', techo: 'taxi', id: 'coche1' }],
    ['coche', { en: [-7.4, 0, -7.2], color: '#3d7fd9', id: 'coche2' }],
    ['furgoneta', { en: [11.5, 0, -7.9], color: '#ffffff', rotulo: 'POST OFFICE', colorRotulo: '#2a57c9' }],
    ['coche', { en: [-19, 0, -7.5], color: '#e23b3b' }],
  ],
  banco: {
    centro: [0, 0, 0],
    amplitud: 12,
    figurantes: [[-2.4, 0, 0.8], [0.2, 0, 0.8]],
    camaras: [
      // medio lateral: psicólogo y peatón (plano 16)
      { a: [-1.1, 1.1, 0.8], alto: 4.4, apunta: 0.5, lado: 24, altura: 3, focal: 40 },
      // primer de manos con la moneda (plano 17)
      { a: [1.3, 1.2, 0.8], alto: 3.2, apunta: 0.5, lado: -12, altura: 3, focal: 50 },
      // conjunto de la fila (planos 18-19)
      { pos: [0, 1.8, 14.5], mira: [0, 1.3, 1.6], focal: 24 },
      // contrapicado al semáforo (plano 20)
      { pos: [0.4, 0.5, 2.4], mira: [3.8, 2.4, -2.2], focal: 24 },
    ],
  },
};
