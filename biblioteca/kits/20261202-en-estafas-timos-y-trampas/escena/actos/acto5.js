// acto5: la comparación, la cuenta y el remate (planos 21–24, p164–p207). Plan en ../../planos.md.
import { anclaDe, pulso, suave, porCamino, rampa, T } from '../ayudas.js';

export default [
  // 21 · «It's like a gym that opens at five in the morning: whoever shows up means it.»
  // Detalle del reloj a las 5:00 con OPEN 5 AM (suena a las cinco) → ráfaga al madrugador que sube la barra.
  {
    plato: 'gimnasio', de: 'p164', transicion: 'fundido',
    camara: [
      { pos: [1.65, 2.45, -0.3], mira: [1.65, 2.55, -5], focal: 50, empuje: 0.06 },
      { t: 'p172', pos: [0.6, 2.0, 5.6], mira: [0, 1.25, -1.6], focal: 26, dur: 0.4, empuje: 0.05 },
      { t: 'p176', pos: [0.35, 1.75, 2.35], mira: [0.05, 1.65, -1.2], focal: 38, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      madrugador: {
        en: 'madrugador', mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [
          { t: 'p176', pose: 'arriba', expresion: 'orgulloso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: 'reloj', t: 'p171', escala: 1.2 },
      { tipo: 'sudor', sobre: 'madrugador', t: 'p176+0.2', hasta: 'p179f' },
      { tipo: 'brillos', junto: 'madrugador', t: 'p178' },
    ],
    sacudidas: [{ t: 'p176+0.05', fuerza: 0.7 }],
    alFotograma(_, { t, piezas }) {
      // el despertador: el reloj tiembla a las cinco
      const k = pulso(t, 'p171', 'p174f');
      if (piezas.reloj) piezas.reloj.rotation.z += 0.08 * Math.sin(t * 22) * k;
      // la barra, en sus manos
      if (piezas.barra) {
        const a = anclaDe('madrugador', 'manoDer'), b = anclaDe('madrugador', 'manoIzq');
        const sube = 0.3 * suave(t, 'p176', 'p176+0.15'); // con los brazos arriba, la barra por encima de la coronilla
        piezas.barra.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sube, (a[2] + b[2]) / 2 + 0.03);
      }
    },
  },

  // 22 · «A security researcher did the math: the dumb version makes more money.»
  // La investigadora señala la pizarra → ráfaga a la barra DUMB → monedas.
  {
    plato: 'filtro', de: 'p180', transicion: 'barrido',
    camara: [
      { pos: [3.7, 1.25, 1.9], mira: [4.05, 1.45, -2.5], focal: 30, empuje: 0.05 },
      { t: 'p187', pos: [4.55, 1.25, 0.25], mira: [4.97, 1.2, -2.36], focal: 34, dur: 0.4, empuje: 0.06 },
    ],
    actores: {
      investigadora: {
        en: 'investigadora', mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [
          { t: 'p183', bote: true },
          { t: 'p187', expresion: 'pillo' },
          { t: 'p190', pose: 'celebrar', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'investigadora', t: 'p183' },
      { tipo: 'monedas', en: [4.85, 0.55, -1.75], t: 'p190', n: 22 },
      { tipo: 'brillos', en: 'barra_dumb', t: 'p188' },
    ],
  },

  // 23 · «So when you laugh and hit delete,»
  // La vecina se ríe del email del príncipe y le da a borrar: el portátil se cierra y el sobre se va a la papelera.
  {
    plato: 'salon', de: 'p192', transicion: 'destello',
    luz: { base: 'amanecer', sol: { az: 195, el: 28 } },
    camara: [{ pos: [0.15, 1.75, 1.55], mira: [-0.15, 1.38, -1.0], focal: 40, empuje: 0.07 }],
    actores: {
      vecina: {
        en: 'vecina', mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p195', expresion: 'risa', bote: true },
          { t: 'p197', pose: 'senalar' },
          { t: 'p198', pose: 'abajo', bote: true },
        ],
      },
    },
    efectos: [{ tipo: 'polvo', en: [0.15, 0.6, -0.7], t: 'p198+0.12' }],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p198', 'p198+0.18');
      const tapa = piezas.portatil?.userData?.partes?.tapa;
      if (tapa) tapa.rotation.x += (Math.PI / 2 - tapa.rotation.x) * k;
      const s = piezas.sobre;
      if (s) {
        const v = rampa(t, 'p198', 'p198f+0.1');
        if (v > 0) {
          const p0 = s.position.toArray();
          const p = porCamino([p0, [0.0, 1.95, -0.7], [-1.0, 1.6, -1.3], [-1.55, 0.4, -1.6]], v);
          s.position.set(p[0], p[1], p[2]);
          s.rotation.z += v * 6;
          if (v >= 1) s.visible = false;
        }
      }
    },
  },

  // 24 · «that's not the scam failing. That's the scam working.»
  // Amanece en el cuarto: el timador recostado junto a la pantalla con 1 NEW REPLY y los fajos; el colega, boquiabierto.
  // Empuje → ráfaga a primer del timador en p204; guiño en p206 (la última imagen).
  {
    plato: 'cuarto', de: 'p199', transicion: 'barrido', luz: { base: 'amanecer', sol: { az: 225, el: 14 } },
    camara: [
      { pos: [0, 1.55, 2.6], mira: [0, 1.25, -1.0], focal: 25, empuje: 0.07 },
      { t: 'p204', pos: [-0.4, 1.52, 1.0], mira: [-0.68, 1.4, -0.35], focal: 40, dur: 0.4, empuje: 0.06 },
    ],
    actores: {
      timador: {
        en: [-0.75, 0, -0.35], mira: 'der', pose: 'cruzados', expresion: 'pillo', inclinacion: -8,
        acciones: [
          { t: 'p206', expresion: 'guino', bote: true },
        ],
      },
      colega: {
        en: [0.85, 0, -0.9], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p202', tiembla: true, dur: 0.4 },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'colega', t: 'p202' },
      { tipo: 'brillos', junto: 'timador', t: 'p206' },
    ],
    alFotograma(_, { t, piezas }) {
      const pa = piezas.pantalla?.userData?.partes;
      if (pa) { pa.email1.visible = false; pa.respuesta.visible = true; }
      const d = piezas.dinero;
      if (d) { d.visible = true; d.position.set(-0.05, 0.75, -1.25); d.scale.setScalar(1.25); }
    },
  },
];
