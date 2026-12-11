// Acto 1: planos 1–5 (0.0–14.2 s) — el gancho y la situación.
import { anclaDe, lleva } from '../ayudas.js';

// El móvil de atrezo gigante de Grant: se crea la primera vez que hace falta y vuelve a su reposo (oculto) cada fotograma.
function movilGrant(plato, texto) {
  const id = 'movil_grant_' + texto;
  if (!plato.piezas[id]) {
    const p = plato.pon(['telefono', { id, alto: 0.5, texto, acento: '#5cf2c2', fondo: '#10204a', color: '#1b1d27', luz: true }]);
    plato.reposo(p, { visible: false });
  }
  return plato.piezas[id];
}

export default [
  // 1 · p0–p8 · Grant con el móvil pegado a la oreja: sorpresa -> pillo
  {
    plato: 'habitacion', de: 0, luz: 'interior_frio',
    camara: [{ a: 'grant', plano: 'medio', lado: 20, altura: 3, apunta: 0.8, focal: 40, empuje: 0.05 }],
    actores: {
      grant: {
        en: 'grant', mira: 'izq', pose: 'llamar', expresion: 'sorpresa', mano: 'der',
        acciones: [{ t: 'p6', expresion: 'pillo' }],
      },
    },
    efectos: [{ tipo: 'onda', actor: 'grant', ancla: 'manoDer', t: 'p0', dur: 0.9, escala: 0.5 }, { tipo: 'onda', actor: 'grant', ancla: 'manoDer', t: 'p4', dur: 0.9, escala: 0.5 }],
    alFotograma(_, { plato, camara }) {
      const m = movilGrant(plato, 'RINGING');
      const a = anclaDe('grant', 'manoDer');
      lleva(m, [a[0] + 0.04, a[1] - 0.3, a[2]], { camara, acerca: 0.08, gira: [0, 0, 8] });
    },
  },

  // 2 · p9–p14 · el móvil de Nathan suena; Nathan duerme
  {
    plato: 'nathan', de: 'p8', luz: 'interior_calido',
    camara: [{ pos: [-1.05, 0.95, 0.55], mira: [-0.55, 0.78, -1.0], focal: 32, empuje: 0.04 }],
    actores: {
      nathan: { en: [-0.3, 0, -0.75], mira: 'izq', pose: 'abajo', expresion: 'dormido' },
    },
    efectos: [
      { tipo: 'onda', en: 'movil', t: 'p8', dur: 2.0, escala: 1.4 },
      { tipo: 'onda', en: 'movil', t: 'p11', dur: 1.8, escala: 1.4 },
      { tipo: 'zetas', sobre: 'nathan', t: 'p8', dur: 2.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.movil_nathan;
      if (m) { const k = Math.sin(t * 70) * 0.008 * (Math.floor(t * 6) % 2 === 0 ? 1 : 0.3); m.position.x += k; m.position.y += Math.abs(k) * 0.5; }
    },
  },

  // 3 · p15–p22 · barrido a Las Vegas; la cámara sube hasta la valla
  {
    plato: 'valla', de: 'p14', luz: 'atardecer', transicion: 'barrido',
    camara: [
      { pos: [2.6, 1.5, 14.5], mira: [0, 6.0, -10], focal: 30, empuje: 0.03 },
      { t: 'p16', pos: [1.4, 3.6, 8], mira: [0, 9, -14], focal: 35, mov: 'suave', dur: 2.2 },
    ],
    actores: {
      eli: { en: [1.5, 0, 6.5], mira: 'izq', pose: 'senalar', expresion: 'sorpresa', objeto: 'telefono', mano: 'izq',
        acciones: [{ t: 'p18', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'eli', t: 'p18' }, { tipo: 'brillos', en: [0, 10.8, -13], t: 'p22', dur: 1.2, escala: 2 }],
  },

  // 4 · p23–p31 · detalle frontal del cartel; destello en p28
  {
    plato: 'valla', de: 'p23', luz: 'atardecer',
    camara: [
      { pos: [0, 9.0, 0.5], mira: [0, 9.0, -14], focal: 33, empuje: 0.04 },
      { t: 'p31', pos: [2.4, 2.6, 11.5], mira: [0, 7.0, -10], focal: 30, mov: 'suave', dur: 1.3, empuje: 0.02 },
    ],
    actores: {
      eli: { en: [1.5, 0, 6.5], mira: 'izq', pose: 'senalar', expresion: 'sorpresa', objeto: 'telefono', mano: 'izq' },
    },
    efectos: [{ tipo: 'destello', en: [0, 10.8, -13], t: 'p30', dur: 0.8 }],
  },

  // 5 · p32–p45 · Grant marca y llama; ráfaga al móvil en p37
  {
    plato: 'habitacion', de: 'p35', luz: 'interior_frio',
    camara: [
      { a: 'grant', plano: 'americano', lado: 25, altura: 2, focal: 35, empuje: 0.04 },
      { t: 'p41', pos: [0.15, 1.2, 2.2], mira: [-0.7, 1.05, 0.4], focal: 36, empuje: 0.05 },
      { t: 'p47', a: 'grant', plano: 'americano', lado: 25, altura: 2, focal: 35, dur: 0.5, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      grant: {
        en: 'grant', mira: 'izq', pose: 'ofrecer', expresion: 'contento', mano: 'der',
        acciones: [{ t: 'p41', expresion: 'pillo' }],
      },
    },
    efectos: [{ tipo: 'notas', junto: 'grant', t: 'p50', dur: 1.5, n: 5, escala: 2.4 }],
    alFotograma(_, { plato, camara }) {
      const m = movilGrant(plato, 'NATHAN');
      const a = anclaDe('grant', 'manoDer');
      lleva(m, [a[0] + 0.08, a[1] - 0.04, a[2]], { camara, acerca: 0.08, gira: [0, 0, -6] });
    },
  },
];
