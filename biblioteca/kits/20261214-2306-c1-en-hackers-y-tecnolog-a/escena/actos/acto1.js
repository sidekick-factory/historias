// Acto 1 — gancho, situación y burla: planos 1–6 (p0–p66, 0,00–18,32 s). Platós: cuarto (1, 2, 5) y oficina (3, 4, 6).
import { rampa, suave, pulso, T } from '../ayudas.js';

// La palabra compartida «JAVASCRIPT» como objeto de plano: se crea la primera vez que hace falta y en reposo está oculta.
// k = 0 entera, k = 1 partida en dos líneas (java arriba, script debajo): mismas fórmulas que la pieza.
function palabra(plato, piezas, opciones, en, escala, k, gira = 0) {
  let g = piezas.palabra;
  if (!g) {
    g = plato.pon(['palabra-javascript', { en: [0, 0, 0], id: 'palabra', ...opciones }]);
    plato.reposo(g, { visible: false });
  }
  const y0 = (opciones.alza ?? 0.55) + 0.21;
  g.userData.partes.java.position.set(-0.65 * (1 - k), y0 + 0.24 * k, 0);
  g.userData.partes.script.position.set(0.45 * (1 - k) + 0.12 * k, y0 - 0.24 * k - 0.04 * k, 0.04 * k);
  g.visible = true;
  g.position.set(en[0], en[1], en[2]);
  g.rotation.y = gira;
  g.scale.setScalar(escala);
  return g;
}

export default [
  // ───────── 1 · p0–p10 · el contador gigante y Samy tecleando ─────────
  {
    plato: 'cuarto', de: 'p0',
    camara: [
      { pos: [0.1, 1.5, 2.7], mira: [0.0, 1.45, -2.5], focal: 32, empuje: 0.03 },
      { t: 'p4', pos: [-0.25, 1.6, 2.1], mira: [-0.4, 1.7, -2.5], focal: 32, mov: 'rafaga', dur: 0.4, empuje: 0.02 },
      { t: 'p8', pos: [-0.15, 1.55, 1.7], mira: [-0.1, 1.6, -2.0], focal: 32, mov: 'suave', dur: 0.7, empuje: 0.02 },
    ],
    actores: {
      samy: { en: 'samy', mira: 'izq', pose: 'teclear', expresion: 'pillo',
        acciones: [{ t: 'p4', expresion: 'contento', bote: true }, { t: 'p8', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'samy', t: 'p0' },
      { tipo: 'brillos', en: [-0.75, 1.9, -2.3], t: 'p4', dur: 1.8, n: 7, escala: 1.6 },
      { tipo: 'destello', en: [-0.75, 1.9, -2.3], t: 'p4', escala: 1.2 },
    ],
    alFotograma(tl, { t, piezas }) {
      // el contador late al decir «million»
      const k = pulso(t, 'p4', 'p5');
      piezas.tv_millon.scale.setScalar(1 + 0.05 * k);
    },
  },

  // ───────── 2 · p11–p16 · la palabra se parte en dos ─────────
  {
    plato: 'cuarto', de: 'p11', transicion: 'corte',
    camara: [
      { pos: [-0.3, 1.15, 0.7], mira: [-0.3, 1.15, -1.8], focal: 24, empuje: 0.03 },
      { t: 'p14', pos: [-0.4, 1.15, 0.2], mira: [-0.4, 1.15, -1.8], focal: 24, mov: 'rafaga', dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      samy: { en: [0.1, 0, -1.4], mira: 'izq', pose: 'teclear', expresion: 'guino',
        acciones: [{ t: 'p14', pose: 'senalar', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'destello', en: [-0.7, 1.12, -1.7], t: 'p16', escala: 1.0 },
      { tipo: 'chispas', en: [-0.7, 1.12, -1.6], t: 'p16', n: 14 },
    ],
    sacudidas: [{ t: 'p16', fuerza: 1.4 }],
    alFotograma(tl, { t, plato, piezas }) {
      const k = suave(t, 'p15', 'p16+0.15');
      // la palabra entera aparece al empezar y, al decir «half», se parte
      piezas.silla.position.x -= 0.9;
      const g = palabra(plato, piezas, { alza: 0.08 }, [-0.7, 0.78, -1.7], 0.5, k);
      g.position.y += 0.02 * Math.sin(T('p11') * 0 + t * 5);   // un temblor
      const s = rampa(t, 'p14', 'p15');
      g.rotation.z = Math.sin(t * 40) * 0.02 * s * (1 - k);
    },
  },

  // ───────── 3 · p17–p28 · la oficina deja decorar los perfiles ─────────
  {
    plato: 'oficina', de: 'p17', luz: 'dia', transicion: 'barrido',
    camara: [
      { pos: [0.4, 1.5, 4.4], mira: [0, 1.1, -1.0], focal: 32, empuje: 0.03 },
      { t: 'p21', pos: [0.1, 1.3, 3.9], mira: [0, 1.0, -0.5], focal: 35, mov: 'suave', dur: 1.4, empuje: 0.04 },
    ],
    actores: {
      brad: { en: [0.6, 0, -0.55], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p21', pose: 'encoger', expresion: 'contento' }, { t: 'p25', pose: 'abajo', expresion: 'risa' }] },
      tina: { en: [-0.6, 0, -0.5], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p23', expresion: 'contento', bote: true }, { t: 'p25', pose: 'encoger' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.55, 1.55, -1.3], t: 'p22', dur: 1.5, n: 4 },
      { tipo: 'brillos', en: [1.4, 1.55, -1.3], t: 'p24', dur: 1.5, n: 4 },
    ],
  },

  // ───────── 4 · p29–p41 · el filtro que borra palabras peligrosas ─────────
  {
    plato: 'oficina', de: 'p29', luz: 'dia', transicion: 'corte',
    camara: [
      { pos: [0.0, 1.5, 3.8], mira: [0.0, 1.35, -0.5], focal: 35, empuje: 0.03 },
      { t: 'p35', pos: [0.0, 1.55, 3.0], mira: [0.0, 1.5, -0.5], focal: 35, mov: 'suave', dur: 0.5, empuje: 0.04 },
      { t: 'p39', pos: [0.0, 1.7, 3.4], mira: [0.0, 1.75, -0.9], focal: 35, mov: 'rafaga', dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      brad: { en: [0.55, 0, -0.5], mira: 'izq', pose: 'abajo', expresion: 'orgulloso',
        acciones: [{ t: 'p35', pose: 'celebrar', expresion: 'contento', bote: true }, { t: 'p38', pose: 'jarras', expresion: 'orgulloso' }] },
      tina: { en: [-0.55, 0, -0.5], mira: 'der', pose: 'abajo', expresion: 'orgulloso',
        acciones: [{ t: 'p35', pose: 'celebrar', expresion: 'contento', bote: true }, { t: 'p38', pose: 'jarras', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.6, -0.3], t: 'p35', dur: 1.2, n: 6 },
      { tipo: 'estrellas', en: [0, 2.3, -0.9], t: 'p40', dur: 1.2, escala: 1.4 },
      { tipo: 'chispas', en: [0, 2.35, -0.6], t: 'p41', n: 12, color: '#ff3b30' },
    ],
    sacudidas: [{ t: 'p41', fuerza: 1.8 }],
    alFotograma(tl, { t, plato, piezas }) {
      const g = palabra(plato, piezas, { alza: 0.05, cruz: true }, [0, 2.0, -0.9], 0.75, 0);
      const ap = suave(t, 'p37+0.3', 'p38+0.1');   // el rótulo aparece al decir «dangerous word»
      g.visible = ap > 0;
      g.scale.setScalar(0.75 * (0.3 + 0.7 * ap));
      const c = g.userData.partes.cruz;
      const s = rampa(t, 'p41', 'p41+0.12');
      c.visible = s > 0;
      c.scale.set(1 + (1 - s) * 0.8, 1 + (1 - s) * 0.8, 1);
    },
  },

  // ───────── 5 · p42–p56 · Samy escribe la palabra con un salto de línea ─────────
  {
    plato: 'cuarto', de: 'p42', transicion: 'destello',
    camara: [
      { pos: [0.1, 1.45, 1.7], mira: [-0.2, 1.3, -1.7], focal: 22, empuje: 0.03 },
      { t: 'p47', pos: [0.05, 1.45, 1.3], mira: [-0.25, 1.3, -1.7], focal: 23, mov: 'suave', dur: 0.5, empuje: 0.05 },
      { t: 'p52', pos: [-0.1, 1.4, 0.7], mira: [-0.35, 1.25, -1.8], focal: 25, mov: 'rafaga', dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      samy: { en: [0.15, 0, -1.4], mira: 'izq', pose: 'teclear', expresion: 'pillo',
        acciones: [{ t: 'p47', expresion: 'pillo', bote: true }, { t: 'p53', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.7, 1.15, -1.8], t: 'p54', dur: 1.4, n: 5 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      // «with a line break in the middle»: la palabra se parte en dos líneas delante de la pantalla
      const k = suave(t, 'p52', 'p53+0.1');
      piezas.silla.position.x -= 0.9;
      palabra(plato, piezas, { alza: 0.08 }, [-0.7, 0.9, -1.88], 0.55, k);
    },
  },

  // ───────── 6 · p57–p66 · el ingeniero se ríe: «¡eso no es un hack, es una errata!» ─────────
  {
    plato: 'oficina', de: 'p57', luz: 'dia', transicion: 'corte',
    camara: [
      { a: ['brad', 'tina'], plano: 'medio', apunta: 0.65, lado: -8, altura: 4, balanceo: -3, focal: 40, empuje: 0.04 },
      { t: 'p60', a: 'brad', plano: 'medio', apunta: 0.68, desplaza: [0.12, 0], lado: 8, balanceo: 3, focal: 42, mov: 'suave', dur: 0.6, empuje: 0.05 },
      { t: 'p64', a: 'brad', plano: 'medio', apunta: 0.78, lado: 0, balanceo: -4, focal: 50, mov: 'rafaga', dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      brad: { en: [0.45, 0, -0.55], mira: 'der', pose: 'abajo', expresion: 'risa', habla: ['p60', 'p66f'],
        acciones: [{ t: 'p59', bote: true }, { t: 'p60', pose: 'senalar' }, { t: 'p64', expresion: 'risa', bote: true }] },
      tina: { en: [-0.65, 0, -0.35], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p62', bote: true, expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'brillos', junto: 'brad', t: 'p59', dur: 1.2, n: 4 },
    ],
    sacudidas: ['p59', { t: 'p66', fuerza: 1.0 }],
  },
];
