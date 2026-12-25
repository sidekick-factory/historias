// Plató «londres»: una calle de Londres (Reino Unido) al atardecer de 1871 con la joyería «GEMS · LEEDS KELLER» y su mostrador de calle con el cartel de saldo (BARGAIN).
// Fachadas victorianas de ladrillo, farolas de gas, buzón rojo, chimeneas. Cámara de la tienda: la tienda queda en z = -3.3, el mostrador en z = -1.
import '../piezas/londres-casa.js';
import '../piezas/londres-tienda.js';
import '../piezas/londres-mostrador.js';
import '../piezas/londres-bandera.js';

const FZ = -3.3;   // plano de las fachadas

const plato = {
  luz: { base: 'atardecer', sol: { az: 62, el: 13 }, niebla: { cerca: 18, lejos: 150 } },
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'adoquin', color: '#a98188' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 70, base: -4, color: '#8a4f93', color2: '#b0508a', luces: true, encendidas: 0.45, bruma: 0.5, semilla: 3 },
    { tipo: 'ciudad', distancia: 85, alto: 38, base: -2, color: '#a24d86', color2: '#c4563f', luces: true, encendidas: 0.6, bruma: 0.3, semilla: 8 },
  ],
  marcas: {
    centro: [0, 0, -1.4],
    mostrador_calle: [0, 0, -1.0],
    tendero: [0.0, 0, -1.8],
    primos: [-1.0, 0, 0.5],
    primos2: [1.0, 0, 0.5],
  },
  piezas: [
    // ---- la tienda y su fachada ----
    ['londres_tienda', { en: [0, 0, FZ], id: 'tienda' }],
    ['londres_muestra', { en: [-3.7, 3.6, FZ + 0.2], id: 'muestra' }],
    ['cartel', { tipo: 'pared', texto: 'SALE', ancho: 1.0, altoCartel: 0.5, fondo: '#d4202a', colorTexto: '#fff6dc', en: [-2.1, 1.6, FZ + 0.17], gira: [0, 0, -6], id: 'cartel_sale' }],
    ['cartel_precio', { texto: 'BARGAIN', color: '#e83f3f', colorTexto: '#fff6a8', alto: 1.75, tam: 1.05, en: [2.05, 0, -1.55], id: 'cartel_saldo' }],
    ['londres_mostrador', { en: [0, 0, -1.0], id: 'mostrador' }],
    // pavimento de baldosas y bordillo delante de las casas
    ['camino', { largo: 36, ancho: 2.2, textura: 'baldosa', color: '#e2c6a6', gira: 90, en: [0, 0.02, FZ + 1.1] }],
    // cosas de la tienda
    ['barril', { en: [3.7, 0, -2.75], alto: 0.9 }],
    ['caja', { tam: [0.6, 0.45, 0.5], en: [-3.55, 0, -2.75], gira: 12, tipo: 'madera', color: '#c18a4a' }],
    ['caja', { tam: [0.5, 0.4, 0.45], en: [-3.5, 0.45, -2.78], gira: -8, tipo: 'madera', color: '#d19a52' }],
    ['saco', { en: [-3.0, 0, -2.6], alto: 0.7 }],
    ['londres_bandera', { en: [8.2, 7.6, FZ], id: 'bandera' }],

    // ---- calle: farolas de gas, buzón, quiosco ----
    ['farola', { en: [4.1, 0, -1.55], gira: 180, id: 'farola1', alto: 4.0, fuerza: 3.0, alcance: 14 }],
    ['farola', { en: [-4.4, 0, -1.55], id: 'farola2', alto: 4.0, fuerza: 2.4, alcance: 12 }],
    ['farola', { en: [9.5, 0, -1.55], gira: 180, alto: 4.0, luz: false }],
    ['farola', { en: [-11.5, 0, -1.55], alto: 4.0, luz: false }],
    ['farola', { en: [-19, 0, -1.55], alto: 4.0, luz: false }],
    ['buzon', { en: [-3.0, 0, -1.9], color: '#d4202a', texto: 'POST', escala: 1.25, id: 'buzon' }],
    ['kiosco', { en: [-8.9, 0, -1.9], texto: 'NEWS', color: '#2a8f6f', toldo: '#e8a21c', escala: 1.0 }],
    ['banco_calle', { en: [6.0, 0, -2.0] }],
    ['carro', { en: [8.2, 0, 0.8], carga: 'barriles', color: '#8a5a34' }],
    ['barril', { en: [5.0, 0, -2.6], alto: 0.95 }],
    ['cubo', { en: [-6.5, 0, -2.5], agua: '#4a9fe0' }],
    ['charco', { ancho: 1.8, fondo: 1.0, color: '#ff9d8a', en: [2.6, 0.015, 2.2], gira: 15 }],
    ['charco', { ancho: 1.6, fondo: 1.0, color: '#ffb48a', en: [-3.4, 0.015, 0.6], gira: -20 }],
    ['caja', { tam: [0.7, 0.55, 0.6], en: [-3.6, 0, 1.6], gira: 25, tipo: 'madera', color: '#b97b3d' }],
    ['barril', { en: [-4.3, 0, 1.2], alto: 0.95 }],
    ['senal', { tipo: 'cartel', texto: 'LONDON W', en: [-5.4, 0, -1.7], alto: 2.5 }],

    // ---- hilera de casas del fondo (cara a +Z) ----
    ['londres_casa', { en: [-6.2, 0, FZ], ancho: 5.0, pisos: 3, color: '#e6a43f', piedra: '#f4e8c8', puerta: 'der', colorPuerta: '#c0392b', semilla: 2, luces: 0.6, tejado: '#6a4aa8' }],
    ['londres_casa', { en: [-11.0, 0, FZ - 0.2], ancho: 4.6, pisos: 4, color: '#c4452c', puerta: 'izq', colorPuerta: '#1d6b8f', semilla: 5, luces: 0.5 }],
    ['londres_casa', { en: [-15.6, 0, FZ - 0.2], ancho: 4.6, pisos: 3, color: '#d96a8a', piedra: '#f4e8c8', puerta: 'der', colorPuerta: '#2f9e5a', semilla: 9, luces: 0.5 }],
    ['londres_casa', { en: [6.3, 0, FZ], ancho: 5.0, pisos: 3, color: '#d7536d', piedra: '#f4e8c8', puerta: 'izq', colorPuerta: '#1d6b8f', semilla: 4, luces: 0.65 }],
    ['londres_casa', { en: [11.0, 0, FZ - 0.3], ancho: 4.4, pisos: 4, color: '#c4452c', puerta: 'der', colorPuerta: '#f2c230', semilla: 7, luces: 0.5, reja: false }],
    ['londres_casa', { en: [15.6, 0, FZ - 0.3], ancho: 4.8, pisos: 3, color: '#e6a43f', piedra: '#f4e8c8', puerta: 'izq', colorPuerta: '#c0392b', semilla: 11, luces: 0.5 }],
    // costados que cierran la calle
    ['londres_casa', { en: [-18.5, 0, 1.5], gira: 90, ancho: 5.2, pisos: 3, color: '#c4452c', semilla: 12, puerta: 'der', reja: false }],
    ['londres_casa', { en: [-18.5, 0, 7.0], gira: 90, ancho: 5.2, pisos: 4, color: '#e6a43f', semilla: 13, puerta: 'izq', reja: false }],
    ['londres_casa', { en: [19.0, 0, 1.5], gira: -90, ancho: 5.2, pisos: 3, color: '#d7536d', semilla: 14, puerta: 'der', reja: false }],
    ['londres_casa', { en: [19.0, 0, 7.0], gira: -90, ancho: 5.2, pisos: 4, color: '#c4452c', semilla: 15, puerta: 'izq', reja: false }],
    ['londres_bandera', { en: [-3.6, 7.0, FZ - 0.0], gira: [0, 0, 0] }],
  ],
  multitudes: {
    paseantes_izq: { tipo: 'grupo', en: [-9.5, 0, -2.2], n: 3, zona: [5, 1.2], accion: 'quieto', mira: 'mezcla', semilla: 4,
      base: { cuerpo: 'tubo', ropa: { color: '#7b2d8e' }, sombrero: 'chistera', variantes: { sombreros: ['chistera', 'bonete', 'gorra'], colores: ['#7b2d8e', '#1f6b4f', '#26338c', '#a8452c'] } } },
    paseantes_der: { tipo: 'grupo', en: [9.5, 0, -2.2], n: 3, zona: [5, 1.2], accion: 'quieto', mira: 'mezcla', semilla: 9,
      base: { cuerpo: 'tubo', ropa: { color: '#1f6b4f' }, sombrero: 'chistera', variantes: { sombreros: ['chistera', 'gorra', 'boina'], colores: ['#1f6b4f', '#a8452c', '#26338c', '#7b2d8e'] } } },
  },
  banco: {
    centro: [0, 1, -1.6], amplitud: 9,
    camaras: [
      { a: ['tendero', 'arnold', 'slack'], plano: 'americano', lado: 26, focal: 35, apunta: 0.5 },
      { a: ['tendero', 'arnold', 'slack'], plano: 'americano', lado: -26, focal: 35, apunta: 0.5 },
      { a: ['tendero', 'arnold', 'slack'], plano: 'conjunto', lado: 12, focal: 30 },
      { a: [0, 2.2, -2.5], alto: 15, apunta: 0.5, lado: 30, altura: 5, focal: 30 },
    ],
  },
};

// Banco de pruebas con los tres actores del plano 5 (tendero y los dos primos) y las cámaras de la ficha.
const cams = plato.banco.camaras;
const act = {
  tendero: { en: 'tendero', mira: 'izq', pose: 'jarras', expresion: 'serio' },
  arnold: { en: 'primos', mira: 'der', pose: 'jarras', expresion: 'pillo' },
  slack: { en: 'primos2', mira: 'izq', pose: 'jarras', expresion: 'guino' },
};
plato.banco.corto = {
  duracion: cams.length,
  platos: { banco: plato },
  reparto: {
    tendero: { cuerpo: 'tubo', ropa: { color: '#2f6fd0', patron: 'delantal' }, bigote: 'grande' },
    arnold: { cuerpo: 'tubo', altura: 1.8, ropa: { color: '#e0a526' }, sombrero: 'sombrero', barba: 'corta' },
    slack: { cuerpo: 'tubo', altura: 1.55, ropa: { color: '#6d7480', patron: 'peto' }, sombrero: 'gorra', barba: 'larga' },
  },
  planos: cams.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores: act })),
};
export default plato;
