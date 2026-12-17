// calle — una calle de barrio con buzón, tienda y banco (Hamburgo, Alemania Occidental, 1984)
import '../piezas/calle-foco.js';

// Marcas: buzon, tienda, banco, vecino, melena (las de la ficha, con el banco corrido a 5,5 para que su escalinata no
// pise el toldo) + mostrador (encimera de la tienda), tras_mostrador (el tendero), cliente (quien paga), puerta_banco
// (encima de la escalinata, y = 0,48) y centro.
export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#a39ba8' } },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, color: '#8a6a66', color2: '#a98275', luces: true, encendidas: 0.5, bruma: 0.3, semilla: 4 },
  ],
  marcas: {
    centro: [1.5, 0, -1.5],
    buzon: [-2, 0, -1],
    tienda: [0.5, 0, -2],
    banco: [5.5, 0, -5],
    vecino: [-1.0, 0, -0.8],
    melena: [1.2, 0, -0.5],
    mostrador: [0.5, 0.95, -1.9],
    tras_mostrador: [0.5, 0, -2.45],
    cliente: [0.5, 0, -1.0],
    puerta_banco: [5.5, 0.48, -3.0],
  },
  piezas: [
    // calzada y aceras (delante, hacia la cámara); el empedrado donde actúan queda entre las aceras y la fachada
    ['carretera', { en: [0, 0, 4.5], largo: 46, ancho: 4, anchoAcera: 2.2 }],
    ['paso_cebra', { en: [-5.5, 0, 4.5], ancho: 3.8, largo: 2.6, rayas: 5 }],

    // fachadas de ladrillo
    ['edificio', { id: 'fachada_tienda', en: [-0.6, 0, -6.2], ancho: 5.6, fondo: 5, pisos: 3, color: '#a85f52', portal: false, encendidas: 0.5, semilla: 3 }],
    ['edificio', { en: [-7.5, 0, -6.5], ancho: 8.4, fondo: 5, pisos: 4, color: '#9c4f3b', encendidas: 0.55, semilla: 7 }],
    ['edificio', { en: [14, 0, -6.5], ancho: 8.4, fondo: 5, pisos: 5, color: '#c08a5a', portal: false, encendidas: 0.5, semilla: 11 }],
    ['edificio', { en: [-8, 0, -15], ancho: 14, fondo: 8, pisos: 7, color: '#8e6a58', portal: false, encendidas: 0.45, semilla: 5 }],
    ['edificio', { en: [9, 0, -15], ancho: 14, fondo: 8, pisos: 8, color: '#a57a63', portal: false, encendidas: 0.45, semilla: 9 }],
    ['edificio', { en: [-20, 0, -8], ancho: 9, fondo: 9, pisos: 6, color: '#b07a52', portal: false, encendidas: 0.5, semilla: 2 }],

    // la tienda de barrio: puesto con toldo, rótulo en la fachada, cartel «PÁGINA» sobre el mostrador
    ['puesto', { id: 'tienda', en: [0.5, 0, -2], color: '#2f8f5b', color2: '#f6eedb', genero: 'pan' }],
    ['cartel', { tipo: 'poste', texto: 'PÁGINA', ancho: 0.62, altoCartel: 0.2, alto: 0.38, fondo: '#c0392b', colorTexto: '#fff6dc', dosCaras: false, en: [-0.8, 0.93, -1.6], id: 'cartel_pagina' }],
    ['cartel', { tipo: 'pared', texto: 'LADEN', ancho: 2.4, altoCartel: 0.5, fondo: '#3a2a20', colorTexto: '#f2c230', en: [0.5, 2.95, -3.38] }],
    ['calle_foco', { en: [0.5, 2.0, -2.5], fuerza: 0.9, alcance: 3.6 }],

    // el banco (la caja de ahorros) a la derecha de la tienda
    ['banco', { id: 'banco', en: [5.5, 0, -5], ancho: 5.4, alto: 3.6, fondo: 4, columnas: 4, escalones: 2, color: '#d8bfa4', tejado: '#b03a2e', texto: 'SPARKASSE', puerta: '#4a2f1d' }],
    ['calle_foco', { en: [4.0, 2.4, -2.6], fuerza: 1.6, alcance: 5 }],
    ['calle_foco', { en: [7.0, 2.4, -2.6], fuerza: 1.6, alcance: 5 }],

    // buzón amarillo de correos
    ['buzon', { id: 'buzon', en: [-2, 0, -1], color: '#f2c230', texto: 'POST' }],

    // farolas (encendidas de noche)
    ['farola', { id: 'farola_a', en: [-3.8, 0, 0.1], colorLuz: '#ffe2b0', fuerza: 2.0, alcance: 11 }],
    ['farola', { id: 'farola_b', en: [9.6, 0, 0.3], colorLuz: '#ffe2b0', fuerza: 2.0, alcance: 11 }],

    // mobiliario y coches
    ['banco_calle', { en: [-5.0, 0, -3.0] }],
    ['contenedor', { en: [-6.8, 0, -3.1], color: '#2fa866' }],
    ['arbusto', { en: [-2.9, 0, -3.0], flores: '#e8455a', semilla: 2 }],
    ['arbusto', { en: [9.3, 0, -2.4], flores: '#f6eedb', semilla: 5 }],
    ['valla', { en: [-8.5, 0, 0.9], largo: 4, tipo: 'metal' }],
    ['coche', { en: [-7.5, 0, 3.4], color: '#3f7fd0' }],
    ['coche', { en: [11.5, 0, 3.4], color: '#e8a23a' }],
  ],
  banco: {
    centro: [2, 1.5, -2],
    amplitud: 12,
    figurantes: [[0.5, 0, -2.45], [-1.0, 0, -0.8]],
    camaras: [
      // 1: plano 6 (día) — medio de melena echando la carta al buzón
      { pos: [-0.2, 1.5, 3.2], mira: [-1.2, 1.0, -1], focal: 28 },
      // 2: plano 15 — general que se acerca a la tienda
      { pos: [2.6, 1.9, 7.2], mira: [0.5, 1.2, -2], focal: 28 },
      // 3: plano 16-17 — medio de la tienda con melena tras el mostrador
      { pos: [0.7, 1.5, 0.4], mira: [0.5, 1.1, -2.4], focal: 35 },
      // 4: plano 18 — barrido: tienda y banco a la vez en un plano abierto
      { pos: [2.2, 2.0, 9.5], mira: [2.5, 1.9, -3], focal: 22 },
      // 5: plano 18 — final del barrido, el banco
      { pos: [5.5, 1.5, 4.5], mira: [5.5, 1.8, -3], focal: 30 },
    ],
  },
};
