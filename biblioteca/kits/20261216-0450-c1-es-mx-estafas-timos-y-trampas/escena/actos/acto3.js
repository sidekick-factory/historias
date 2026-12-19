// acto3 · planos 15 a 19 · p125–p165 · la pregunta y el mecanismo (plató «noche»)
//   15 el barril y las cenizas (pintor con lupa)   16 el panel de los mil   17 quedan ocho
//   18 tres dados de diez caras (ligeros)          19 el dado de plomo con sus dos caras limpias
import { T, rampa, suave, pulso, esconde } from '../ayudas.js';

// --- piezas que crea el acto (una vez; vuelven solas a su reposo oculto) ---
function crea(plato, id, entrada) {
  if (!plato.piezas[id]) {
    const g = plato.pon([entrada[0], { ...entrada[1], id }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}
const ocultaDados = (piezas) => { esconde(piezas.dado0); esconde(piezas.dado1); esconde(piezas.dado2); };

// pelotas azules (pintadas) que flotan delante del panel en el plano 16
const FLOTAN = [
  { n: 4, x: -1.75, y: 3.15, z: -4.4, r: 0.23, f: 0.9 }, { n: 9, x: -0.85, y: 3.6, z: -4.5, r: 0.21, f: 1.2 },
  { n: 1, x: 0.0, y: 3.2, z: -4.4, r: 0.23, f: 1.1 }, { n: 7, x: 0.9, y: 3.65, z: -4.5, r: 0.21, f: 0.8 },
  { n: 3, x: 1.8, y: 3.15, z: -4.4, r: 0.23, f: 1.0 },
];

// caída y botes de un dado: altura del centro sobre su sitio de reposo (0 = en el suelo)
function bote(tl, t0, h0) {
  const g = 9.8, x = tl - t0;
  if (x < 0) return h0;
  const caida = Math.sqrt((2 * h0) / g);
  if (x < caida) return h0 - 0.5 * g * x * x;
  let v = g * caida * 0.42, s = x - caida;            // rebota con el 42 % de la velocidad
  for (let i = 0; i < 4; i++) {
    const dur = (2 * v) / g;
    if (s < dur) return v * s - 0.5 * g * s * s;
    s -= dur; v *= 0.45;
  }
  return 0;
}

export default [
  // ───────────────────────── 15 · «Pero espera, ¿cómo se supo, si las pelotas ya eran ceniza?»
  {
    plato: 'noche', de: 'p125', transicion: 'fundido',
    camara: [
      { a: [-2.3, 0.55, -1.7], alto: 5.9, apunta: 0, lado: 8, altura: 6, focal: 35, empuje: 0.04 },
      { t: 'p128', a: [-2.9, 0.4, -2.1], alto: 3.6, apunta: 0, lado: -6, altura: 8, focal: 40, mov: 'suave', dur: 1.2, empuje: 0.04 },
      { t: 'p133', a: 'pintor', plano: 'medio', lado: 14, focal: 40, empuje: 0.05 },
    ],
    actores: {
      pintor: {
        en: 'pintor', mira: 'izq', pose: 'sostener', expresion: 'pensativo', objeto: 'lupa', mano: 'der',
        acciones: [
          { t: 'p125', bote: true },
          { t: 'p129', expresion: 'sospecha' },
          { t: 'p133', expresion: 'sorpresa', bote: true },
          { t: 'p135', expresion: 'sospecha' },
        ],
      },
    },
    efectos: [
      { tipo: 'fuego', en: 'barril', desplaza: [0, 0.95, 0], t: 'p125', dur: 3.2, escala: 0.8 },
      { tipo: 'humo', en: 'barril', desplaza: [0, 1.25, 0], t: 'p125', dur: 3.2 },
      { tipo: 'humo', en: 'ceniza', desplaza: [0, 0.3, 0], t: 'p126', dur: 2.6, escala: 0.6 },
      { tipo: 'interrogacion', sobre: 'pintor', t: 'p125' },
      { tipo: 'chispas', en: 'barril', desplaza: [0, 1.0, 0], t: 'p132', dur: 1.2, escala: 0.6 },
    ],
    alFotograma(tl, { piezas }) { esconde(piezas.dado0); esconde(piezas.dado1); esconde(piezas.dado2); },
  },

  // ───────────────────────── 16 · «Verás, sin trampa, había mil resultados posibles»
  {
    plato: 'noche', de: 'p136',
    camara: [
      { a: [0, 0.85, -5.0], alto: 7.4, apunta: 0, lado: 0, altura: -6, focal: 28, empuje: 0.03 },
      { t: 'p140', a: [0, 0.7, -5.0], alto: 5.6, apunta: 0, lado: 0, altura: -3, focal: 28, dur: 0.35, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: 'panel', desplaza: [-1.2, 0.5, 0.3], t: 'p140', dur: 0.9 },
      { tipo: 'brillos', en: 'panel', desplaza: [1.1, -0.4, 0.3], t: 'p141', dur: 0.9 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      ocultaDados(piezas);
      FLOTAN.forEach((b, i) => {
        const g = crea(plato, 'a3_flota' + i, ['pelota', { n: b.n, pintada: true, radio: b.r }]);
        g.visible = true;
        g.position.set(b.x + 0.06 * Math.sin(t * b.f + i), b.y + 0.14 * Math.sin(t * b.f * 1.3 + i * 2), b.z);
        g.rotation.y = t * 0.5 * (i % 2 ? 1 : -1);
        g.rotation.z = 0.2 * Math.sin(t * 0.7 + i);
      });
    },
  },

  // ───────────────────────── 17 · «Con las pelotas pintadas, quedaban ocho»
  {
    plato: 'noche', de: 'p143',
    camara: [
      { a: [0, 0.9, -4.9], alto: 8.0, apunta: 0, lado: 0, altura: 0, focal: 35, empuje: 0.02 },
      { t: 'p144', a: [0, 0.9, -4.9], alto: 7.0, apunta: 0, lado: 0, focal: 35, mov: 'suave', dur: 1.6, empuje: 0.03 },
    ],
    actores: {},
    sacudidas: [{ t: 'p143', fuerza: 0.8 }],
    efectos: [
      { tipo: 'destello', en: 'panel', desplaza: [0, 0, 0.5], t: 'p143', escala: 1.4 },
      { tipo: 'humo', en: 'panel', desplaza: [-1.4, 0.3, 0.4], t: 'p143+0.05', dur: 0.9, escala: 0.8 },
      { tipo: 'humo', en: 'panel', desplaza: [1.4, -0.3, 0.4], t: 'p143+0.1', dur: 0.9, escala: 0.8 },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({ tipo: 'brillos', en: 'oro' + k, desplaza: [0, 0, 0.25], t: 'p147+' + (k * 0.03).toFixed(2), dur: 0.9, escala: 1.2 })),
    ],
    alFotograma(tl, { t, piezas }) {
      ocultaDados(piezas);
      const resto = piezas.mil.userData.partes.resto;
      const k = rampa(t, 'p143', 'p143+0.22');
      resto.position.y = -k * 1.2;                // se hunde de golpe
      if (k >= 1) resto.visible = false;
      const ocho = piezas.mil.userData.partes.ocho;
      const b = 1 + 0.09 * pulso(t, 'p147', 'p148f');   // latido de los dorados en «quedaban ocho»
      ocho.scale.set(b, b, 1);
    },
  },

  // ───────────────────────── 18 · «Es como tirar tres dados de diez caras»
  {
    plato: 'noche', de: 'p149',
    camara: [
      { pos: [0, 0.4, 2.2], mira: [0, 1.5, -1.5], focal: 26, empuje: 0.02 },
      { t: 'p151', pos: [0, 0.4, 2.2], mira: [0, 0.3, -1.5], focal: 26, mov: 'suave', dur: 0.8, empuje: 0.03 },
    ],
    actores: {},
    sacudidas: [{ t: 'p152', fuerza: 0.7 }],
    efectos: [
      { tipo: 'polvo', en: [-0.9, 0, -1.5], t: 'p152', escala: 0.8 },
      { tipo: 'polvo', en: [0, 0, -1.5], t: 'p152+0.1', escala: 0.8 },
      { tipo: 'polvo', en: [0.9, 0, -1.5], t: 'p152+0.04', escala: 0.8 },
      { tipo: 'estrellas', en: [0, 0.9, -1.5], t: 'p155', dur: 0.8, escala: 0.7 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      ocultaDados(piezas);
      const t0 = T('p149');
      const SITIOS = [{ x: -0.9, giro: 35, h: 2.1, r: [7.2, 5.1, 4.0], d: 0.0 }, { x: 0, giro: 0, h: 2.3, r: [-6.0, 7.5, 5.5], d: 0.08 }, { x: 0.9, giro: -50, h: 1.9, r: [5.0, -6.1, 7.0], d: 0.04 }];
      SITIOS.forEach((s, i) => {
        const g = crea(plato, 'a3_dado' + i, ['noche_dado_plomo', { plomo: false, giro: s.giro, tam: 0.7 }]);
        const x = s.x, z = -1.5;
        g.visible = true;
        const h = bote(t, t0 + s.d, s.h);
        g.position.set(x, h, z);
        // gira mientras cae y rebota; el giro se amortigua hasta quedar en reposo (0) hacia p155
        const a = 1 - rampa(t, t0 + s.d, 'p155+0.1');
        const q = a * a;
        g.userData.partes.cuerpo.rotation.set(s.r[0] * q, s.r[1] * q, s.r[2] * q);
      });
    },
  },

  // ───────────────────────── 19 · «con ocho caras llenas de plomo en cada uno»
  {
    plato: 'noche', de: 'p157',
    camara: [
      { a: 'dado1', alto: 1.85, apunta: 0.4, lado: -12, altura: 32, focal: 40, balanceo: 3, desplaza: [0, 0.08], empuje: 0.03 },
      { t: 'p163', a: 'dado1', alto: 1.7, apunta: 0.4, lado: -12, altura: 32, focal: 40, balanceo: -1, desplaza: [0, 0.08], empuje: 0.02 },
    ],
    actores: {},
    sacudidas: [{ t: 'p162', fuerza: 1.4 }],
    efectos: [
      { tipo: 'brillos', en: 'dado1', desplaza: [-0.02, 0.62, 0.3], t: 'p163', dur: 1.1, escala: 0.55 },
      { tipo: 'brillos', en: 'dado1', desplaza: [-0.2, 0.15, 0.4], t: 'p163+0.1', dur: 1.1, escala: 0.55 },
    ],
    alFotograma(tl, { t, piezas }) {
      esconde(piezas.dado0); esconde(piezas.dado2);
      const c = piezas.dado1.userData.partes.cuerpo;
      // da la vuelta enseñando el plomo y se planta con las dos caras limpias de cara a la cámara en «cada» (p163)
      const k = suave(t, 'p157', 'p163');
      c.rotation.y = (1 - k) * 2.8 - 0.2;
      // golpe sordo en «plomo»: se hunde un poco
      const p = pulso(t, 'p162', 'p162+0.3');
      c.position.y -= 0.03 * p;
      c.scale.setScalar(1 + 0.05 * p);
    },
  },
];
