// acto1 — planos 1-6 (p0 a p52): el gancho, el hallazgo del «Vermeer» y el arresto.
import { pulso } from '../ayudas.js';

export default [
  // 1 · p0-p11 · La celda: el pintor, orgulloso tras los barrotes; el jefe, fuera, lee su expediente con la boca abierta.
  {
    plato: 'comisaria', de: 0,
    camara: [
      { pos: [1.75, 1.25, 4.5], mira: [1.75, 1.05, 0], focal: 33, empuje: 0.03 },
      { t: 'p4', pos: [1.85, 1.25, 4.1], mira: [1.85, 1.1, 0], focal: 33, mov: 'suave', dur: 1.2, empuje: 0.03 },
    ],
    actores: {
      pintor: { en: [2.55, 0, 0.1], mira: 'izq', pose: 'arriba', expresion: 'pillo', habla: ['p0', 'p11f'],
        acciones: [{ t: 'p4', expresion: 'orgulloso', bote: true }, { t: 'p10', expresion: 'risa' }] },
      jefe: { en: [0.95, 0, 0.3], mira: 'der', pose: 'sostener', objeto: 'libro', expresion: 'sorpresa',
        acciones: [{ t: 'p9', expresion: 'grito', bote: true }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'jefe', t: 'p9' }],
    alFotograma(_, { piezas }) { if (piezas.barrotes) piezas.barrotes.visible = false; },   // sin la reja frontal: se ve la cara del pintor
  },

  // 2 · p12-p19 · Al acabar la guerra, dos soldados aliados hallan el «Vermeer» entre cajas.
  {
    plato: 'mina-goring', de: 'p12', transicion: 'destello',
    camara: [
      { a: ['soldado1', 'soldado2'], alto: 3.5, lado: 0, altura: 2, apunta: 0.5, focal: 32, empuje: 0.05 },
    ],
    actores: {
      soldado1: { en: [-1.1, 0, -0.9], mira: 'der', pose: 'senalar', expresion: 'sorpresa',
        acciones: [{ t: 'p16', expresion: 'contento', bote: true }] },
      soldado2: { en: [1.1, 0, -0.7], mira: 'izq', pose: 'sostener', objeto: 'lupa', expresion: 'pensativo',
        acciones: [{ t: 'p16', expresion: 'sorpresa', bote: true }, { t: 'p18', pose: 'arriba' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0, 1.5, -2.2], t: 'p18', escala: 1.4 }, { tipo: 'exclamacion', sobre: 'soldado2', t: 'p16' }],
  },

  // 3 · p20-p25 · «en la colección del nazi Göring»: él, junto al cuadro, satisfecho.
  {
    plato: 'mina-goring', de: 'p20',
    camara: [
      { a: 'goring', plano: 'entero', lado: 24, desplaza: [0.12, 0.02], focal: 40, empuje: 0.05 },
    ],
    actores: {
      goring: { en: 'goring', mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p24', expresion: 'codicia', bote: true }] },
    },
    efectos: [{ tipo: 'corazones', sobre: 'goring', t: 'p24' }],
  },

  // 4 · p26-p38 · Vender un tesoro al enemigo era traición: el jefe golpea el expediente; el pintor suda.
  {
    plato: 'comisaria', de: 'p26',
    camara: [
      { pos: [-2.2, 1.5, 2.4], mira: [-2.2, 0.9, -2.4], focal: 38, empuje: 0.03 },
      { t: 'p35', a: 'pintor', plano: 'medio', lado: 14, altura: 2, desplaza: [-0.05, 0.05], focal: 38, mov: 'suave', dur: 1.6, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p26', fuerza: 1.2 }, { t: 'p33', fuerza: 1.0 }],
    actores: {
      jefe: { en: 'jefe', mira: 'der', pose: 'senalar', expresion: 'serio', habla: ['p26', 'p38f'],
        acciones: [{ t: 'p26', bote: true }, { t: 'p32', expresion: 'enfado', bote: true }, { t: 'p33', pose: 'jarras' }] },
      pintor: { en: [-1.5, 0, -2.2], mira: 'izq', pose: 'encoger', expresion: 'nervioso',
        acciones: [{ t: 'p35', expresion: 'miedo' }, { t: 'p36', tiembla: true, dur: 1.0 }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'jefe', t: 'p32', dir: 1 },
      { tipo: 'sudor', sobre: 'pintor', t: 'p35', hasta: 'p39' },
    ],
    alFotograma(_, { t, piezas }) {
      const e = piezas.expediente;
      if (e) e.position.y += 0.1 * (pulso(t, 'p26', 'p26+0.25') + pulso(t, 'p33', 'p33+0.25'));
    },
  },

  // 5 · p39-p46 · La pista lleva a un pintor de Ámsterdam: los dos policías cruzan la puerta del taller; él pinta de espaldas.
  {
    plato: 'taller', de: 'p39', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [1.0, 1.5, 0.8], mira: [0.2, 1.1, -4.5], focal: 30, empuje: 0.03 },
      { t: 'p43', pos: [0.3, 1.5, 0.9], mira: [-0.9, 1.0, -2.0], focal: 26, dur: 0.5, empuje: 0.03 },
    ],
    actores: {
      pintor: { en: [-1.1, 0, -1.7], mira: 'izq', espaldas: true, pose: 'frotar', expresion: 'contento' },
      jefe: { en: [0.2, 0, -5.6], mira: 'izq', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p39+0.2', anda: [-0.25, 0, -2.0], dur: 1.7 }] },
      policia1: { en: [0.9, 0, -5.9], mira: 'izq', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p39+0.5', anda: [0.5, 0, -2.1], dur: 1.6 }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-0.1, 0, -2.9], t: 'p44' }, { tipo: 'polvo', en: [0.6, 0, -3.0], t: 'p44+0.2' },
    ],
  },

  // 6 · p47-p52 · Han van Meegeren, y lo arrestan.
  {
    plato: 'taller', de: 'p47',
    camara: [
      { a: ['pintor', 'jefe', 'policia1'], alto: 3.1, lado: -6, altura: 2, apunta: 0.5, focal: 36, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p52', fuerza: 1.5 }],
    actores: {
      pintor: { en: [-0.45, 0, -1.4], mira: 'der', espaldas: true, pose: 'sostener', expresion: 'contento',
        acciones: [{ t: 'p47', espaldas: false, expresion: 'sorpresa', bote: true }, { t: 'p49', pose: 'taparse' }, { t: 'p52', expresion: 'miedo' }] },
      jefe: { en: [0.55, 0, -1.2], mira: 'izq', pose: 'jarras', expresion: 'serio',
        acciones: [{ t: 'p50', pose: 'abrir' }, { t: 'p52', pose: 'ofrecer', bote: true }] },
      policia1: { en: [1.35, 0, -1.6], mira: 'izq', pose: 'cruzados', expresion: 'serio' },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'pintor', t: 'p49' },
      { tipo: 'estrellas', sobre: 'pintor', t: 'p52' },
    ],
  },
];
