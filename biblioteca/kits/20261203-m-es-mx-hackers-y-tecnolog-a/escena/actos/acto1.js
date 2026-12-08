// Acto 1 · el gancho y la situación (planos 1–6, p0–p52): Khalil escribe en el muro del jefe, encuentra el hueco en el cuarto,
// lo reporta y el empleado de seguridad lo descarta. Muro (día) → cuarto (noche) → muro → cuarto → oficina (día).
import { pieza } from '../motor/src/motor.js';
import { T, rampa, suave, pulso, anclaDe, porCamino, lleva } from '../ayudas.js';

// Una pieza creada desde el plano (oculta en reposo): la primera vez que hace falta.
function asegura(plato, id, que, opciones) {
  if (!plato.piezas[id]) {
    const g = plato.pon([que, { ...opciones, id }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}

// el aviso de Khalil: un sobre blanco con solapa azul
const sobre = () => pieza('sobre_aviso', (p) => {
  p.caja({ tam: [0.34, 0.22, 0.015], centro: true, en: [0, 0, 0], color: '#fbf8ef' });
  p.caja({ tam: [0.34, 0.07, 0.02], centro: true, en: [0, 0.075, 0.004], color: '#1877f2' });
  p.caja({ tam: [0.1, 0.07, 0.02], centro: true, en: [0, -0.02, 0.008], color: '#d6264a' });
}, { tinta: 'objeto' });

// la hoja del aviso que Gerardo tira: papel arrugado grande
const hoja = () => pieza('hoja_aviso', (p) => {
  p.caja({ tam: [0.3, 0.38, 0.02], centro: true, en: [0, 0, 0], color: '#fbf8ef' });
  p.caja({ tam: [0.2, 0.025, 0.024], centro: true, en: [0, 0.1, 0], color: '#1877f2' });
  p.caja({ tam: [0.2, 0.02, 0.024], centro: true, en: [0, 0.03, 0], color: '#9aa3b2' });
  p.caja({ tam: [0.2, 0.02, 0.024], centro: true, en: [0, -0.04, 0], color: '#9aa3b2' });
}, { tinta: 'objeto' });

const KH_CUARTO = [0.75, 0, -1.45];   // Khalil en su cuarto, a la derecha del portátil para que la pantalla se vea

export default [
  // ============ 1 · p0–p14 · EL GANCHO: Khalil acaba de pegar la nota en el muro del jefe ============
  {
    plato: 'muro', de: 0, luz: 'dia', multitudes: [],
    camara: [
      { pos: [3.5, 1.4, -0.2], mira: [3.5, 1.4, -4.4], focal: 32, empuje: 0.08 },
      { t: 'p10', pos: [3.5, 1.9, -1.2], mira: [3.5, 1.9, -5.9], focal: 35, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      khalil: {
        en: [2.8, 0, -4.4], mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [
          { t: 'p0+0.1', bote: true },
          { t: 'p6', pose: 'jarras', expresion: 'pillo' },
          { t: 'p10', pose: 'senalar', expresion: 'pillo', mira: 'der', bote: true },
          { t: 'p13', expresion: 'orgulloso' },
        ],
      },
      jefe: {
        en: [4.2, 0, -4.2], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p3', pose: 'taparse', expresion: 'sorpresa', tiembla: true, dur: 0.5 },
          { t: 'p9', pose: 'abajo', expresion: 'sospecha' },
          { t: 'p12', expresion: 'sorpresa', cara: [0.4, 0] },
        ],
      },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'jefe', t: 'p3' }],
    alFotograma(_, { t, plato, piezas }) {
      piezas.nota_jefe.visible = false;                               // la de PERDÓN llega en el plano 10
      const n = asegura(plato, 'nota_gancho', 'muro_nota', { en: [3.5, 2.4, -5.9], ancho: 1.6, alto: 1.0, texto: 'TU MURO\nTIENE UN\nFALLO', roll: -2 });
      n.visible = true;
      const k = 1 + 0.07 * pulso(t, 'p5', 'p5+0.35');                 // pop de la nota pegada
      n.scale.setScalar(k);
    },
  },

  // ============ 2 · p15–p19 · el cuarto a oscuras, Khalil ante el portátil ============
  {
    plato: 'cuarto', de: 'p15', luz: 'noche', transicion: 'corte',
    camara: [{ a: ['khalil', 'portatil'], plano: 'americano', lado: -12, empuje: 0.05 }],
    actores: {
      khalil: {
        en: KH_CUARTO, mira: 'izq', pose: 'teclear', expresion: 'serio',
        acciones: [
          { t: 'p17', bote: true },
          { t: 'p18', expresion: 'pensativo' },
        ],
      },
    },
    efectos: [{ tipo: 'notas', actor: 'khalil', ancla: 'manoDer', t: 'p17', n: 3, dur: 1.0, color: '#7ffbd0' }],
  },

  // ============ 3 · p20–p24 · «encontró un hueco en Facebook» ============
  {
    plato: 'cuarto', de: 'p20', luz: 'noche', transicion: 'corte',
    camara: [
      { a: ['khalil', 'portatil'], plano: 'medio', lado: 10, empuje: 0.05 },
      { t: 'p22', a: ['khalil', 'portatil'], plano: 'primer', lado: 8, focal: 36, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      khalil: {
        en: KH_CUARTO, mira: 'izq', pose: 'teclear', expresion: 'serio',
        acciones: [
          { t: 'p20', pose: 'senalar', expresion: 'sorpresa', bote: true },
          { t: 'p22', expresion: 'pillo', cara: [0.8, 0.2] },
        ],
      },
    },
    efectos: [{ tipo: 'bombilla', sobre: 'khalil', t: 'p22' }],
  },

  // ============ 4 · p25–p36 · cualquiera podía escribir en el muro de otro ============
  {
    plato: 'muro', de: 'p25', luz: 'dia', transicion: { tipo: 'fundido', fotogramas: 5 },
    multitudes: ['publico'],
    camara: [
      { pos: [4.6, 2.3, 6.4], mira: [2.7, 1.5, -4.2], focal: 35, empuje: 0.03 },
      { t: 'p33', a: 'jefe', plano: 'medio', lado: 8, empuje: 0.05, dur: 0.4 },
    ],
    actores: {
      jefe: {
        en: [4.3, 0, -1.8], mira: 'izq', pose: 'abajo', expresion: 'pensativo',
        acciones: [
          { t: 'p28', expresion: 'sospecha', cara: [0.5, 0] },
          { t: 'p33', expresion: 'sorpresa', pose: 'arriba', bote: true },
          { t: 'p35', expresion: 'enfado', pose: 'jarras', bote: true },
        ],
      },
    },
    efectos: [{ tipo: 'enfado', junto: 'jefe', t: 'p35', dir: 1 }],
    alFotograma(_, { t, plato, piezas }) {
      piezas.nota_jefe.visible = false;
      // tres notas que van pegando los desconocidos, una en p27, otra en p29 y otra en p31
      const notas = [
        ['nota_a', 'p27', [0.2, 1.75, -5.9], '#ff9ec7', 'HOLA!', 3],
        ['nota_b', 'p29', [3.0, 2.35, -5.9], '#8ff0c2', 'YO\nTAMBIEN', -4],
        ['nota_c', 'p31', [5.6, 1.7, -5.9], '#9fe3ff', 'AQUI\nESTUVE', 2],
      ];
      for (const [id, cuando, en, color, texto, roll] of notas) {
        const n = asegura(plato, id, 'muro_nota', { en, ancho: 0.85, alto: 0.6, texto, color, borde: '#ffffff', roll, lineas: false });
        const k = rampa(t, cuando, cuando + '+0.18');
        if (k > 0) { n.visible = true; n.scale.setScalar(0.4 + 0.6 * k + 0.12 * pulso(t, cuando, cuando + '+0.3')); }
        else n.visible = false;
      }
    },
  },

  // ============ 5 · p37–p43 · «Lo reportó»: Khalil pulsa enviar y el aviso sale volando ============
  {
    plato: 'cuarto', de: 'p37', luz: 'noche', transicion: 'corte',
    camara: [
      { a: ['khalil', 'portatil'], plano: 'medio', lado: -10, empuje: 0.04 },
      { t: 'p41', a: 'khalil', plano: 'medio', lado: -24, empuje: 0.04, dur: 0.7, mov: 'suave' },
    ],
    actores: {
      khalil: {
        en: KH_CUARTO, mira: 'izq', pose: 'teclear', expresion: 'serio',
        acciones: [
          { t: 'p38', bote: true, expresion: 'serio' },
          { t: 'p41', expresion: 'nervioso', pose: 'abajo' },
        ],
      },
    },
    efectos: [
      { tipo: 'velocidad', en: [0.4, 1.15, -2.2], t: 'p38', dir: 1, dur: 0.8 },
      { tipo: 'sudor', sobre: 'khalil', t: 'p42', hasta: 'p43f' },
    ],
    alFotograma(_, { t, plato, camara }) {
      const s = asegura(plato, 'sobre_aviso', sobre, {});
      const k = rampa(t, 'p38', 'p41+0.3');
      if (k <= 0) { s.visible = false; return; }
      const en = porCamino([[-0.15, 1.05, -2.3], [0.2, 2.1, -1.7], [1.2, 2.3, -1.4], [3.0, 2.0, -1.4]], k);
      lleva(s, en, { camara, gira: [0, 0, -14 * k], escala: 1.1 + 0.4 * k });
    },
  },

  // ============ 6 · p44–p52 · el empleado abre el enlace, no ve nada y lo tira a la papelera ============
  {
    plato: 'oficina', de: 'p44', luz: 'dia', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [{ a: [0.85, 0.75, -2.0], alto: 3.0, empuje: 0.07 }],
    actores: {
      gerardo: {
        en: 'gerardo', mira: 'izq', pose: 'sostener', objeto: 'pergamino', expresion: 'neutro',
        acciones: [
          { t: 'p47', pose: 'encoger', expresion: 'sospecha' },
          { t: 'p49', expresion: 'aburrido', bote: true },
          { t: 'p51', pose: 'sostener', mira: 'der', expresion: 'aburrido' },
          { t: 'p52', objeto: null, pose: 'abajo', expresion: 'aburrido', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'gerardo', t: 'p47' },
      { tipo: 'polvo', en: [1.45, 0.4, -1.7], t: 'p52+0.35', escala: 0.6 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const h = asegura(plato, 'hoja_aviso', hoja, {});
      const k = rampa(t, 'p52', 'p52+0.4');
      if (k <= 0) { h.visible = false; return; }
      const en = porCamino([anclaDe('gerardo', 'manoDer'), [1.0, 1.3, -1.8], [1.45, 0.62, -1.7]], k);
      lleva(h, en, { camara, gira: [0, 0, 220 * k], escala: 1 - 0.35 * k });
    },
  },
];
