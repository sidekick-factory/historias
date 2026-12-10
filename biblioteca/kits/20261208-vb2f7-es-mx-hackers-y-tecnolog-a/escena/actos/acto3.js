// ACTO 3 · planos 11–16 (palabras 91–148): el cerco de la compañía y el arranque del mecanismo.
// 11 colega con auriculares, magnetófono y filtros · 12 el hacker sopla otra vez · 13 gran general: el silbato diminuto
// ante la máquina · 14 el cable con voz y órdenes en el mismo hilo · 15 el cartel «2600» · 16 el rack «FREE» y el silbato.
import { T, rampa, suave, entre, anclaDe, lleva, esconde } from '../ayudas.js';

// El silbato (pieza compartida) se crea la primera vez que un fotograma lo pide, oculto en reposo; cada plano lo saca con `lleva`.
const silbato = (plato, piezas, id, op = {}) => {
  if (!piezas[id]) { const p = plato.pon(['silbato', { id, ...op }]); plato.reposo(p, { visible: false }); }
  return piezas[id];
};

export default [
  // ───────────── 11 · «The company fights back with filters and secret recorders» ─────────────
  {
    plato: 'centralita', de: 'p100',
    foco: 'carrete', desenfoque: 7,
    camara: [
      { pos: [3.2, 0.5, 2.5], mira: [3.2, 0.45, -1.5], focal: 35, empuje: 0.04 },
      { t: 'p105', pos: [3.55, 1.2, 0.1], mira: [3.55, 0.9, -1.6], focal: 35, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      colega: {
        en: [2.65, 0, -1.4], mira: 'der', pose: 'sostener', expresion: 'serio', cara: [0.5, -0.3],
        acciones: [
          { t: 'p101', expresion: 'sospecha', cara: [0.7, -0.4] },
          { t: 'p104', expresion: 'nervioso', cara: [0.7, -0.5] },
                  ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'colega', t: 'p102', hasta: 'p105' },
      { tipo: 'brillos', en: [3.6, 1.45, -1.4], t: 'p105', dur: 1.6, n: 4, escala: 1.4 },
    ],
    sacudidas: [{ t: 'p105', fuerza: 0.7 }],
  },

  // ───────────── 12 · «The whistles keep working. Wait, how does a» ─────────────
  {
    plato: 'calle', de: 'p108',
    camara: [
      { a: 'hacker', plano: 'americano', altura: -14, lado: -14, balanceo: -6, focal: 32, empuje: 0.05 },
      { t: 'p112', a: 'hacker', plano: 'medio', altura: -8, lado: 12, balanceo: 5, focal: 35, dur: 0.4, empuje: 0.06 },
    ],
    actores: {
      hacker: {
        en: 'hacker', mira: 'der', pose: 'llamar', expresion: 'contento',
        acciones: [
          { t: 'p109', expresion: 'guino' },
          { t: 'p112', pose: 'jarras', expresion: 'pillo' },
        ],
      },
    },
    efectos: [
      { tipo: 'notas', actor: 'hacker', ancla: 'boca', desplaza: [0.55, 0.25, 0.1], t: 'p108', hasta: 'p112', n: 6, escala: 2.0 },
      { tipo: 'onda', actor: 'hacker', ancla: 'boca', desplaza: [0.5, 0, 0.1], t: 'p108+0.1', escala: 0.45 },
      { tipo: 'onda', actor: 'hacker', ancla: 'boca', desplaza: [0.5, 0, 0.1], t: 'p110', escala: 0.6 },
    ],
    sacudidas: [{ t: 'p112', fuerza: 0.8 }],
    alFotograma(_, { t, plato, piezas, camara, THREE }) {
      const s = silbato(plato, piezas, 'a3-sil12');
      const esc = 1.45, L = 0.28;
      const der = new THREE.Vector3(1, 0, 0).applyQuaternion(camara.quaternion);
      const boca = anclaDe('hacker', 'boca'), mano = anclaDe('hacker', 'manoDer');
      const enBoca = [boca[0] + der.x * 0.45 * L * esc, boca[1] - 0.03, boca[2] + der.z * 0.45 * L * esc];
      const k = suave(t, 'p112', 'p112+0.3');
      const p = enBoca.map((v, i) => v + (mano[i] - v) * k);
      lleva(s, p, { camara, acerca: 0.07, escala: esc, gira: [0, 0, 8 - 30 * k] });
    },
  },

  // ───────────── 13 · «toy boss around the biggest machine in America?» ─────────────
  {
    plato: 'centralita', de: 'p116', luz: 'noche', transicion: 'fundido', grado: { exposicion: 1.2 },
    camara: [
      { pos: [0.5, 0.5, 4.9], mira: [0.4, 1.7, -5], focal: 22, empuje: 0 },
      { t: 'p117', pos: [0.5, 0.75, 3.7], mira: [0.5, 1.2, -1], focal: 26, dur: 3.2, mov: 'suave' },
    ],
    actores: {},
    efectos: [
      { tipo: 'interrogacion', en: [0.5, 1.55, 1.5], t: 'p119', dur: 1.3, escala: 2.6 },
      { tipo: 'brillos', en: [0.5, 1.0, 1.55], t: 'p116', dur: 2, n: 4, escala: 1.2, color: '#ffd9a0' },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      const s = silbato(plato, piezas, 'a3-sil13', { color: '#ff4638' });
      const v = 0.04 * Math.sin(t * 7) * (1 - rampa(t, 'p121', 'p123'));
      lleva(s, [0.5, 0.9, 1.5], { camara, escala: 3.4, gira: [22, 0, v * 57] });
    },
  },

  // ───────────── 14 · «your voice and the network's secret orders rode the same wire» ─────────────
  {
    plato: 'centralita', de: 'p126', luz: 'noche',
    camara: [
      { pos: [-2.8, 0.95, 0.9], mira: [-1.9, 1.3, -2], focal: 35 },
      { t: 'p126', pos: [-0.2, 0.95, 0.9], mira: [0.7, 1.3, -2], focal: 35, dur: 3.0, mov: 'lineal' },
      { t: 'p134', pos: [1.0, 0.95, 0.5], mira: [1.6, 1.3, -2], focal: 35, dur: 0.35 },
      { t: 'p138', pos: [1.9, 0.95, 0.9], mira: [2.8, 1.3, -2], focal: 35, dur: 1.4, mov: 'suave' },
    ],
    actores: {
      colega: {
        en: [3.5, 0, -1.3], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p134', expresion: 'nervioso' }, { t: 'p138', expresion: 'sorpresa', bote: true }],
      },
    },
    efectos: [
      { tipo: 'notas', en: [-0.6, 1.5, -1.7], t: 'p129', dur: 1.8, n: 3, escala: 2.0 },
      { tipo: 'brillos', en: [1.5, 1.45, -1.8], t: 'p134', dur: 1.6, n: 6, escala: 1.6, color: '#ffb347' },
      { tipo: 'destello', en: [2.4, 1.4, -1.8], t: 'p139', escala: 1.1, color: '#ffffff' },
    ],
    alFotograma(_, { piezas }) {
      esconde(piezas.cartel2600);
    },
  },

  // ───────────── 15 · «An unused line played one note: twenty-six hundred hertz.» ─────────────
  {
    plato: 'centralita', de: 'p142', luz: 'noche',
    camara: [
      { pos: [0.3, 1.5, 1.3], mira: [0.3, 1.5, -3], focal: 35, balanceo: -2, empuje: 0.025 },
      { t: 'p145', pos: [-0.2, 1.5, 1.1], mira: [-0.2, 1.5, -3], focal: 35, balanceo: 2, dur: 0.35, empuje: 0.025 },
    ],
    actores: {},
    efectos: [
      { tipo: 'onda', en: [0, 2.75, -2.8], t: 'p145', escala: 2.6, color: '#ffe27a' },
      { tipo: 'notas', en: [0.9, 2.5, -2.8], t: 'p145', dur: 2.2, n: 3, escala: 1.8 },
      { tipo: 'brillos', en: [0, 1.6, -2.8], t: 'p147', dur: 1.5, n: 6, escala: 1.7, color: '#fff2b0' },
      { tipo: 'onda', en: [0, 2.75, -2.8], t: 'p149', escala: 3.2, color: '#ffe27a' },
    ],
    sacudidas: [{ t: 'p145', fuerza: 0.8 }, { t: 'p149', fuerza: 0.6 }],
    alFotograma(_, { piezas }) {
      esconde(piezas.cable);
      // la nota baja hacia el cartel para que todo quepa por encima de los subtítulos
      const pt = piezas.cartel2600.userData.partes;
      pt.nota.position.y -= 0.6; pt.ondas.position.y -= 0.6;
    },
  },

  // ───────────── 16 · «It meant, "this line is free." The cereal whistle sings it.» ─────────────
  {
    plato: 'centralita', de: 'p150', luz: 'noche', grado: { exposicion: 1.15 },
    camara: [
      { pos: [-3.3, 1.5, 3.4], mira: [-3.3, 1.45, 0.2], focal: 35, empuje: 0.05 },
      { t: 'p155', pos: [0.1, 1.2, 3.1], mira: [0.5, 0.85, 1.5], focal: 40, mov: 'corte', empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-3.3, 1.55, 0.7], t: 'p154', dur: 1.6, n: 6, escala: 1.5, color: '#9dffc4' },
      { tipo: 'onda', en: [0.5, 1.15, 1.55], t: 'p155', escala: 0.9, color: '#ffe27a' },
      { tipo: 'notas', en: [0.55, 1.15, 1.55], t: 'p155', dur: 2.4, n: 4, escala: 1.5 },
    ],
    sacudidas: [{ t: 'p155', fuerza: 0.5 }],
    alFotograma(_, { t, plato, piezas, camara }) {
      // el piloto verde: apagado al principio, parpadea y queda encendido en «free» (w143)
      const pt = piezas.rackLibre.userData.partes;
      const t143 = T('p154');
      const parpadeo = t < t143 - 0.5 ? false : t < t143 ? Math.floor(t * 14) % 2 === 0 : true;
      pt.piloto.visible = parpadeo;
      pt.piloto_off.visible = !parpadeo;
      // el silbato aparece en w144 con la misma nota
      const s = silbato(plato, piezas, 'a3-sil16', { color: '#ff4638' });
      if (t >= T('p155')) {
        const v = 0.05 * Math.sin(t * 40);
        lleva(s, [0.5, 0.9, 1.5], { camara, escala: 1.9, gira: [28, 18, v * 57] });
      }
    },
  },
];
