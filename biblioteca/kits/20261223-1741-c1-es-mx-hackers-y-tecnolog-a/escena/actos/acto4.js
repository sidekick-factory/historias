// acto4 · el mecanismo (planos 14-19, p121-p166): el ladrón-virus toca el timbre de una casa de cartón y, según le abran o no,
// entra tranquilo o huye (calle de noche); en el laboratorio de pruebas, todas las puertas contestan.
import { rampa, suave, entre, T } from '../ayudas.js';

const rad = (g) => (g * Math.PI) / 180;

// la puerta de la casa central: hoja + charco de luz (k de 0 a 1)
function abreCasa(casa, k, max = 72) {
  if (!casa || k <= 0) return;
  const pa = casa.userData.partes;
  pa.hoja.rotation.y = -rad(max * k);
  pa.haz.visible = true;
}
// el pulsador del timbre se hunde
function pulsaCasa(casa, k) {
  if (casa && k > 0) casa.userData.partes.pulsador.position.z -= 0.02 * Math.min(1, k);
}

export default [
  // ---------- 14 · general de la calle, el ladrón camina hacia la casa (p121-p126) ----------
  {
    plato: 'calle', de: 'p121', luz: 'noche', transicion: 'fundido',
    camara: { a: [0.1, 1.0, -0.6], apunta: 0, alto: 9, lado: -12, altura: 6, focal: 30, empuje: 0.04 },
    actores: {
      ladron: {
        en: [-2.7, 0, 2.5], mira: 'der', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p121', anda: [0.95, 0, -0.3], dur: 2.0 },
          { t: 'p125', expresion: 'sospecha' },
        ],
      },
    },
    efectos: [{ tipo: 'brillos', en: [0.4, 1.3, -0.7], t: 'p125', dur: 0.8, escala: 0.6 }],
  },

  // ---------- 15 · medio del ladrón pulsando el timbre; al final la cámara rodea: es de cartón (p127-p137) ----------
  {
    plato: 'calle', de: 'p127', luz: 'noche',
    camara: [
      { a: [0.7, 1.2, -0.5], apunta: 0, alto: 3.0, lado: 18, altura: 2, focal: 40, empuje: 0.04 },
      { t: 'p132f', a: [0.65, 1.3, -0.7], apunta: 0, alto: 1.9, lado: 14, altura: 2, focal: 45, empuje: 0.03, dur: 0.25 },
      { t: 'p135', pos: [3.3, 1.5, -0.5], mira: [0.2, 1.5, -1.0], focal: 26, mov: 'suave', dur: 0.3 },
      { t: 'p135+0.3', pos: [1.5, 1.8, -4.4], mira: [-0.2, 1.9, -1.1], focal: 20, mov: 'suave', dur: 0.4 },
    ],
    actores: {
      ladron: {
        en: 'ladron_timbre', mira: 'izq', pose: 'llamar', expresion: 'pillo',
        acciones: [
          { t: 'p132', pose: 'senalar', expresion: 'contento' },
          { t: 'p136', expresion: 'pillo', pose: 'cruzados' },
        ],
      },
    },
    efectos: [
      { tipo: 'notas', en: [0.45, 1.75, -0.5], t: 'p133', dur: 1.2 },
      { tipo: 'brillos', en: [0.4, 1.3, -0.8], t: 'p133', dur: 0.5, escala: 0.5 },
      { tipo: 'polvo', en: [0, 0.1, -2.0], t: 'p136+0.4', dur: 0.9, escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      pulsaCasa(piezas.casa, entre(t, 'p133', 'p133+0.3') ? 1 : 0);
      // por detrás: se despeja la fila para que se vean los puntales y la utilería
      if (t >= T('p135+0.25')) for (const id of ['casa3', 'casa4', 'casa5', 'casa6']) if (piezas[id]) piezas[id].visible = false;
    },
  },

  // ---------- 16 · «si nadie abre, entra tranquilo»: ganzúa, puerta y silbido (p138-p142) ----------
  {
    plato: 'calle', de: 'p138', luz: 'noche',
    camara: [
      { a: 'ladron', plano: 'medio', lado: 16, altura: 2, focal: 40, empuje: 0.04 },
      { t: 'p141', a: 'ladron', plano: 'medio', lado: -12, altura: 3, focal: 40, sigue: true, mov: 'suave', dur: 0.5 },
    ],
    actores: {
      ladron: {
        en: [0.95, 0, -0.3], mira: 'izq', pose: 'abajo', expresion: 'aburrido',
        acciones: [
          { t: 'p139', pose: 'rascar', expresion: 'sospecha' },
          { t: 'p140', objeto: 'llave', pose: 'sostener', expresion: 'pillo' },
          { t: 'p141', anda: [-0.2, 0, -0.75], dur: 0.7, expresion: 'contento', pose: 'abajo' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'ladron', t: 'p139', hasta: 'p140' },
      { tipo: 'notas', actor: 'ladron', ancla: 'boca', t: 'p141+0.1', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      abreCasa(piezas.casa, suave(t, 'p141', 'p141+0.45'));
    },
  },

  // ---------- 17 · se abre la puerta: el experto asoma, el ladrón huye (p143-p151) ----------
  {
    plato: 'calle', de: 'p143', luz: 'noche',
    camara: [
      { a: [0.3, 1.1, -0.5], apunta: 0, alto: 3.9, lado: 12, altura: 2, focal: 36, empuje: 0.04 },
      { t: 'p146', a: [0.3, 1.1, -0.5], apunta: 0, alto: 3.5, lado: 8, altura: 2, focal: 38, dur: 0.25 },
      { t: 'p147', a: 'ladron', plano: 'americano', lado: 38, altura: 2, focal: 36, sigue: true, mov: 'suave', dur: 0.5 },
    ],
    sacudidas: [{ t: 'p146', fuerza: 1.2 }],
    actores: {
      ladron: {
        en: [0.8, 0, -0.3], mira: 'izq', pose: 'abajo', expresion: 'pillo', objeto: 'saco',
        acciones: [
          { t: 'p145', expresion: 'contento' },
          { t: 'p146', salta: 0.35, dur: 0.35, expresion: 'miedo', pose: 'encoger' },
          { t: 'p147', gira: true, anda: [-9, 0, 2.6], dur: 1.5, pose: 'abajo' },
        ],
      },
      joven: {
        en: [-0.15, 0, -0.78], mira: 'der', visible: false, pose: 'sostener', objeto: 'lupa', expresion: 'pillo',
        acciones: [
          { t: 'p146', visible: true, pose: 'arriba', expresion: 'pillo' },
          { t: 'p149', expresion: 'sospecha', pose: 'sostener' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ladron', t: 'p146' },
      { tipo: 'velocidad', actor: 'ladron', ancla: 'pecho', t: 'p147', dur: 1.4, dir: 1 },
      { tipo: 'polvo', en: [0.5, 0.05, 0.4], t: 'p147', dur: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      abreCasa(piezas.casa, suave(t, 'p146', 'p146+0.18'), 78);
    },
  },

  // ---------- 18 · laboratorio: el jefe ante la pizarra, el experto con la lupa al fondo (p152-p160) ----------
  {
    plato: 'laboratorio', de: 'p152', transicion: 'barrido',
    camara: [
      { a: [-0.75, 0.6, -1.5], apunta: 0, alto: 6.4, lado: -4, altura: 2, focal: 35, empuje: 0.03 },
      { t: 'p158', a: 'experto', plano: 'primer', lado: 8, altura: 2, focal: 45, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      jefe: {
        en: [-2.6, 0, -1.0], mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p156', pose: 'alto' },
          { t: 'p158', expresion: 'pillo' },
        ],
      },
      experto: {
        en: [1.05, 0, -2.7], mira: 'izq', pose: 'pensar', objeto: 'lupa', expresion: 'pensativo',
        acciones: [{ t: 'p158', expresion: 'sospecha', pose: 'sostener' }],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'jefe', t: 'p156' },
      { tipo: 'interrogacion', sobre: 'experto', t: 'p158+0.15' },
    ],
  },

  // ---------- 19 · la fila de puertas: todas contestan (p161-p166) ----------
  {
    plato: 'laboratorio', de: 'p161',
    camara: [
      { pos: [-3.9, 2.0, 1.1], mira: [-3.9, 0.6, -4.4], focal: 28, empuje: 0.03 },
      { t: 'p164', pos: [0, 2.0, 5.4], mira: [0, 1.0, -4.5], focal: 20, mov: 'suave', dur: 0.55 },
    ],
    actores: {
      ladron: {
        en: [-4.95, 0, -3.5], mira: 'der', pose: 'llamar', expresion: 'pillo',
        acciones: [
          { t: 'p161+0.4', expresion: 'sorpresa', pose: 'abajo' },
          { t: 'p162', anda: [-2.75, 0, -3.5], dur: 0.45, pose: 'llamar', expresion: 'pillo' },
          { t: 'p163+0.3', expresion: 'sorpresa', pose: 'encoger' },
          { t: 'p164', anda: [-2.0, 0, -2.6], dur: 0.4, mira: 'izq', expresion: 'miedo', pose: 'encoger' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'ladron', t: 'p163+0.35' },
      { tipo: 'onda', en: [0, 1.4, -4.1], t: 'p164', dur: 1.4, escala: 3 },
      { tipo: 'notas', en: [-2.75, 2.3, -3.9], t: 'p163+0.3', dur: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      if (piezas.pizarra) piezas.pizarra.visible = false;
      if (piezas.banco_experto) piezas.banco_experto.visible = false;
      // [pulsa desde, abre desde]: la 1.ª y la 2.ª las toca el ladrón; las otras contestan solas, una tras otra
      const horario = [
        ['p161+0.2', 'p161+0.4'],
        ['p163+0.1', 'p163+0.3'],
        ['p164-0.1', 'p164'],
        ['p165-0.1', 'p165'],
        ['p165f-0.1', 'p165f'],
        ['p166-0.1', 'p166'],
      ];
      horario.forEach(([a, b], i) => {
        const p = piezas['puerta' + (i + 1)];
        if (!p) return;
        p.userData.pulsa(entre(t, a, b) ? 1 : 0);
        p.userData.abre(suave(t, T(b), T(b) + 0.4));
      });
    },
  },
];
