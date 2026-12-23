// Plató «muelle»: el puerto de Vigo, Vigo, España, 1876: embarcadero de tablones con aduana, bandera española, velero amarrado, ría con oleaje y casas al fondo; al lado, el muro de piedra con la reja de la cárcel (se usa de noche como el muelle de Nueva York).
import '../piezas/periodico.js';
import '../piezas/muelle-embarcadero.js';
import '../piezas/muelle-carcel.js';
import '../piezas/muelle-reja.js';
import '../piezas/muelle-aduana.js';
import '../piezas/muelle-bandera.js';
import '../piezas/muelle-caricatura.js';

export default {
  luz: 'amanecer',
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 70, base: -2, color: '#5f9a58', bruma: 0.35, semilla: 3 },
    { tipo: 'pueblo', distancia: 230, alto: 38, base: -2, semilla: 5, luces: true, encendidas: 0.5, bruma: 0.22 },
  ],
  marcas: {
    reja: [-4, 0, 0.5],
    muelle: [0, 0, 1],
    barco: [2.5, 0, -3.5],
    jefe: [-1.4, 0, 1.2],
    oficial: [1.8, 0, 1.2],
    oficial2: [3.0, 0, 1.8],
    cubierta: [2.2, 0.6, -3.5],        // sobre el barco (cubierta), por si el jefe sube a fregar
    pasarela: [0.9, 0, -1.2],          // pie de la pasarela hacia el barco
    carrera: [-2.4, 0, 2.2],           // un punto entre la reja y el muelle, para la carrera
  },
  piezas: [
    // mar de la ría (el borde de la tierra manda: su cara superior está 42 cm bajo el muelle)
    ['mar', { en: [0, -0.42, -200], ancho: 1200, fondo: 500, color: '#2b8fd6', velocidad: 0.5 }],
    ['muelle_embarcadero', { en: [0, 0, 0] }],
    // el velero amarrado
    ['barco', { en: [2.5, -0.42, -3.5], id: 'barco', color2: '#2456c8', vela: '#f6eedb', color: '#9a6535' }],
    // la cárcel y su reja (borde izquierdo)
    ['muelle_carcel', { en: [-6.4, 0, -3.6], puerta: 2.4 }],
    ['muelle_reja', { en: [-4, 0, 0.5], id: 'reja' }],
    // la aduana y la bandera
    ['muelle_aduana', { en: [6.5, 0, -41], escala: 1.6, id: 'aduana' }],
    ['muelle_bandera', { en: [3.9, 0, -1.2], gira: 180, id: 'bandera', alto: 4.6 }],
    ['banderines', { en: [1.7, 4.3, -0.9], largo: 7, n: 13, caida: 0.5, colores: ['#f2c230', '#2456c8', '#ffffff', '#2fa05a', '#f28a2e'] }],
    // la otra orilla: casas junto a la aduana
    ['casa', { en: [-3, 0, -42], ancho: 6, pisos: 2, color: '#f3c9a0', tejado: '#c4552f', madera: '#f4efe2', escala: 1.5, semilla: 11 }],
    ['casa', { en: [-12, 0, -44], ancho: 5.4, pisos: 3, color: '#a9d4e8', tejado: '#b8553a', madera: '#f4efe2', escala: 1.5, semilla: 12 }],
    ['casa', { en: [16, 0, -43], ancho: 5.6, pisos: 2, color: '#f2dd8a', tejado: '#c4552f', madera: '#f4efe2', escala: 1.5, semilla: 13 }],
    ['casa', { en: [25, 0, -45], ancho: 6, pisos: 2, color: '#e9a9a0', tejado: '#a94a2c', madera: '#f4efe2', escala: 1.5, semilla: 14 }],
    // casas del puerto, a los lados
    ['casa', { en: [-15.5, 0, -6], ancho: 6, pisos: 2, color: '#f3c9a0', tejado: '#c4552f', madera: '#f4efe2', semilla: 3 }],
    ['casa', { en: [17.6, 0, -9], ancho: 5.4, pisos: 2, color: '#a9d4e8', tejado: '#b8553a', madera: '#f4efe2', semilla: 5 }],
    ['casa', { en: [-14, 0, -14], ancho: 5.2, pisos: 3, color: '#f2dd8a', tejado: '#c4552f', madera: '#f4efe2', semilla: 8 }],
    ['casa', { en: [19, 0, -17], ancho: 6, pisos: 2, color: '#e9a9a0', tejado: '#a94a2c', madera: '#f4efe2', semilla: 9 }],
    // luz del muelle: dos farolas (la izquierda ilumina la huida, la derecha la aduana)
    ['farola', { en: [-1.9, 0, -0.6], id: 'farola', fuerza: 2.6, alcance: 13, alto: 4.0 }],
    ['farola', { en: [7.6, 0, 0.8], gira: 180, id: 'farola2', fuerza: 2.2, alcance: 12, alto: 4.0 }],
    // mercancías: derecha
    ['barril', { en: [5.4, 0, 0.7] }], ['barril', { en: [6.15, 0, 1.15], alto: 0.9 }], ['barril', { en: [5.6, 0, 1.7], alto: 0.95, color: '#8e5a2f' }],
    ['caja', { en: [6.6, 0, 0.1], tam: 0.9 }], ['caja', { en: [6.7, 0.9, 0.12], tam: 0.7, tipo: 'carton' }],
    ['fardo', { en: [4.6, 0, -0.55], n: 3 }],
    ['saco', { en: [7.2, 0, 2.3], tumbado: true }], ['saco', { en: [7.9, 0, 2.0], alto: 0.9 }],
    // mercancías: izquierda
    ['barril', { en: [-6.6, 0, 1.1] }], ['barril', { en: [-7.4, 0, 1.5], alto: 0.9, color: '#8e5a2f' }], ['barril', { en: [-6.9, 0, 0.9], alto: 0.4, radio: 0.3 }],
    ['fardo', { en: [-6.2, 0, 2.3], n: 4, semilla: 3 }],
    ['caja', { en: [-8.2, 0, 1.0], tam: [1.0, 0.7, 0.8] }], ['caja', { en: [-8.0, 0.7, 1.0], tam: 0.6, tipo: 'carton' }],
    // primeros términos: periódico en el suelo, cajón, rollo de cabo
    ['periodico', { en: [0.3, 0, 2.7], gira: 18, tumbado: true, titular: 'SECRET|BOOKS', sub: 'The city sees the numbers', id: 'periodico_suelo' }],
    ['caja', { en: [-2.7, 0, 4.2], tam: [0.7, 0.5, 0.6], gira: 20 }],
    ['barril', { en: [-4.3, 0, 3.8], alto: 1 }], ['barril', { en: [-3.6, 0, 4.3], alto: 0.9, color: '#8e5a2f' }], ['caja', { en: [-4.1, 0, 4.9], tam: [0.8, 0.6, 0.7], gira: 25 }],
    ['barril', { en: [4.9, 0, 3.6], alto: 0.9 }], ['fardo', { en: [4.3, 0, 4.4], n: 3, semilla: 5 }],
    ['charco', { en: [-0.4, 0, 2.0], ancho: 1.8, fondo: 1.0, color: '#8cc4ec' }], ['charco', { en: [2.6, 0, 3.4], ancho: 1.2, fondo: 0.7, color: '#8cc4ec' }],
    // el puesto del puerto y el carro
    ['puesto', { en: [10.2, 0, 3.6], gira: -15, color: '#2a7fb5', color2: '#f6eedb', genero: 'jarras' }],
    ['carro', { en: [-11.5, 0, 3.6], carga: 'barriles', gira: 8 }],
    // cartel del puerto
    ['cartel', { en: [-3.4, 0, 5.4], texto: 'VIGO', tipo: 'poste', ancho: 1.2, altoCartel: 0.5, alto: 2.0, fondo: '#1d4f91', gira: 14 }],
    // otros barcos en la ría
    ['barco', { en: [-12, -0.42, -26], escala: 0.8, gira: 180, color2: '#f2c230', color: '#7b4a2c' }],
    ['barco', { en: [20, -0.42, -34], escala: 1.1, color2: '#2456c8', vela: '#fbeeb4' }],
    ['barco', { en: [-3, -0.42, -62], escala: 1.6, gira: 12, color2: '#2a8f6f', color: '#b5733a' }],
    // la caricatura y un periódico de pie, ocultos hasta que un plano los saque (lleva)
    ['muelle_caricatura', { en: [0.2, 0, 2.2], id: 'caricatura' }],
    ['periodico', { en: [-0.6, 0, 2.2], titular: 'SECRET|BOOKS', sub: 'The city sees the numbers', id: 'periodico' }],
  ],
  montar(plato) {
    for (const id of ['caricatura', 'periodico']) if (plato.piezas[id]) plato.piezas[id].visible = false;
  },
  multitudes: {},
  banco: {
    centro: [1.5, 1.2, -1.5], amplitud: 12,
    figurantes: [[-1.4, 0, 1.2], [1.8, 0, 1.2]],
    camaras: [
      { pos: [-1.0, 1.55, 6.2], mira: [-1.8, 1.2, 0.5], focal: 24 },       // 20: la reja y el jefe, seguimiento
      { pos: [0.8, 1.7, 5.5], mira: [2.2, 1.3, -3.5], focal: 28 },         // 20: hacia el barco
      { pos: [0.2, 1.5, 5.5], mira: [0.2, 1.3, 1.2], focal: 24 },          // 21: medio oficial + marinero al fondo
      { pos: [0.2, 1.6, 3.4], mira: [0.2, 1.5, 1.2], focal: 30 },         // 22: primer plano
      { pos: [0.6, 1.6, 6.5], mira: [0.8, 1.15, 0.8], focal: 24 },         // 25: conjunto
    ],
  },
};
