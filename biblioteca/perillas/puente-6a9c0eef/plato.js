// puente: el paseo peatonal del Puente de Brooklyn (Nueva York, EE. UU., 1900)
import '../piezas/puente_brooklyn.js';
import '../piezas/caseta_peaje.js';

export default {
  luz: 'dia',
  cielo: { nubes: 12 },
  suelo: { textura: 'agua', y: -16 },
  fondos: [
    { tipo: 'ciudad', distancia: 520, alto: 70, base: -8, color: '#9f8fb0', color2: '#c98f7a', bruma: 0.55, luces: true, encendidas: 0.8, semilla: 3 },
    { tipo: 'ciudad', distancia: 330, alto: 40, base: -6, color: '#a5524a', color2: '#d9a26a', bruma: 0.3, luces: true, encendidas: 0.85, semilla: 7 },
  ],
  marcas: {
    mateo: [-1.0, 0, 10.5], lucia: [-2.4, 0, 11], caseta: [3, 0, 8.5], poli: [-0.4, 0, 6.5],
    paseo: [0, 0, 4], extra1: [1.5, 0, 2], extra2: [-1.5, 0, 2], torre: [0, 0, 0], centro: [0, 0, 6],
  },
  piezas: [
    ['puente_brooklyn', { en: [0, 0, 0], id: 'puente' }],
    ['caseta_peaje', { en: [3, 0.05, 8], id: 'caseta' }],
    // farolas del paseo (su luz puntual cuenta de noche)
    ['farola', { en: [-3.0, 0, 15], id: 'farola1' }],
    ['farola', { en: [3.4, 0, 1.0], gira: 180, id: 'farola2' }],
    ['farola', { en: [-3.0, 0, -10], id: 'farola3' }],
    // atrezo
    ['banco_calle', { en: [-4.6, 0, 6.5], gira: 90, id: 'bancoCalle' }],
    ['caja', { en: [4.9, 0.05, 11.2], tam: [0.9, 0.55, 0.6], tipo: 'madera', id: 'cajaHerr' }],
    ['caja', { en: [5.9, 0.05, 10.4], tam: 0.7, tipo: 'madera', gira: 25 }],
    ['fardo', { en: [5.2, 0.05, 6.3], n: 3, semilla: 2 }],
    ['cartel', { en: [4.6, 0, 14.5], gira: -15, texto: 'PROHIBIDO PARAR', ancho: 1.7, altoCartel: 0.6, fondo: '#2a57c9', id: 'cartelPara' }],
    ['barril', { en: [6.2, 0.05, 12.8], alto: 0.9 }],
    ['valla', { en: [3.9, 0, 5.2], largo: 2.4, alto: 0.9, tipo: 'obra' }],
    ['saco', { en: [-5.6, 0.05, 12.2], tumbado: true }],
    ['saco', { en: [-5.5, 0.05, 11.3] }],
    // barcos lejos, en el río (y = -16): grandes y a ~100 m para verse por los arcos
    ['barco', { en: [-42, -15.65, -95], escala: 4, largo: 7, vela: '#f6eedb', color: '#7a3b24', color2: '#2456c8', id: 'barco1' }],
    ['barco', { en: [48, -15.65, -110], escala: 4.5, largo: 7, vela: '#f6eedb', color: '#2b3f5c', color2: '#d62f2f', gira: 180, id: 'barco2' }],
    ['barco', { en: [-75, -15.65, -40], escala: 3, largo: 7, vela: '#fff0c8', color: '#9a6535', id: 'barco3' }],
    ['barco', { en: [70, -15.65, 20], escala: 3, largo: 7, vela: '#f6eedb', color: '#a33a2b', color2: '#f2c230', gira: 180, id: 'barco4' }],
    // adornos de la cara de la torre (rompen la pared lisa)
    ['cartel', { en: [0, 10.6, 2.72], tipo: 'pared', texto: 'BROOKLYN BRIDGE · 1883', ancho: 5.5, altoCartel: 0.9, fondo: '#1f3a6b', colorTexto: '#f6e7b4' }],
    ['estandarte', { en: [-5.6, 15.5, 2.75], ancho: 2.2, alto: 5, color: '#c0392b', color2: '#f6f3ea', emblema: 'estrella' }],
    ['estandarte', { en: [5.6, 15.5, 2.75], ancho: 2.2, alto: 5, color: '#2456c8', color2: '#f6f3ea', emblema: 'estrella' }],
    ['banderines', { en: [0, 4.3, 16.5], largo: 6.2, caida: 0.7 }],
    ['farola', { en: [3.6, 0, 17], gira: 180, id: 'farola4' }],
    ['barril', { en: [-5.9, 0.05, 15.4], alto: 0.9 }],
    ['banco_calle', { en: [5.2, 0, 3.0], gira: -90, id: 'bancoCalle2' }],
  ],
  montar(plato) {
    const t = plato.piezas.caseta?.userData?.partes?.telarana;
    if (t) { t.visible = false; plato.reposo(plato.piezas.caseta); }
  },
  banco: {
    centro: [0, 1, 6], amplitud: 22,
    figurantes: [[-1.0, 0, 10.5], [-2.4, 0, 11]],
    camaras: [
      { pos: [0.6, 1.4, 22], mira: [0.8, 2.6, 3], focal: 26 },
      { pos: [1.6, 1.5, 12.8], mira: [3, 1.3, 8.5], focal: 40 },
      { pos: [1.5, 1.6, 7.0], mira: [-0.2, 1.3, -8], focal: 26 },
      { a: [-1.7, 1.0, 10.7], plano: 'americano', lado: 0, focal: 40 },
    ],
  },
};
