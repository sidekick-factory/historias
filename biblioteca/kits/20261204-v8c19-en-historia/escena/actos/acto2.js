// ACTO 2 · escalada: el hielo no se vende, se derrite, cárcel y la taberna (planos 8–13, p53 → p109).
import { T, rampa, suave, pulso, anclaDe, lleva, porCamino } from '../ayudas.js';

// una pieza creada la primera vez que hace falta; en reposo, oculta (la saca solo el plano que la usa)
function tomaPieza(plato, piezas, id, entrada) {
  if (!piezas[id]) {
    plato.pon([entrada[0], { ...entrada[1], id }]);
    plato.reposo(plato.piezas[id], { visible: false });
  }
  return plato.piezas[id];
}
const bloque = (plato, piezas) => tomaPieza(plato, piezas, 'hielo_mano', ['hielo', { tam: 0.42 }]);

export default [
  // 8 · «El hielo llega, y casi nadie lo compra: no saben usarlo.»  (caribe, día)
  {
    plato: 'caribe', de: 'p57', transicion: 'corte',
    camara: [
      { a: [0.2, 0.9, 1.5], alto: 5.0, lado: 42, apunta: 0.5, focal: 35, empuje: 0.04 },
      { t: 'p64', a: ['tudor', 'comprador'], plano: 'americano', lado: 20, focal: 38, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      tudor: { en: 'tudor', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p61', expresion: 'contento' }, { t: 'p66', expresion: 'nervioso', tiembla: true, dur: 0.5 }] },
      comprador: { en: [3.3, 0, 2.3], mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p57+0.2', anda: 'comprador', dur: 1.6 },
          { t: 'p61', pose: 'sostener', expresion: 'sospecha' },
          { t: 'p66', expresion: 'sorpresa', bote: true },
        ] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'comprador', t: 'p66' }],
    alFotograma(_, { t, piezas, plato, camara, actores }) {
      const b = bloque(plato, piezas);
      if (t >= T('p61')) {
        const c = actores.comprador.pos;
        const giro = Math.sin(rampa(t, 'p62', 'p67') * Math.PI * 2) * 25;       // lo da vuelta sin saber qué hacer
        lleva(b, [c[0] - 0.34, 1.0 + 0.05 * pulso(t, 'p61', 'p64'), c[2] + 0.1], { camara, acerca: 0.2, gira: [0, 0, giro], escala: 1 });
      }
    },
  },

  // 9 · «Sin dónde guardarlo, se derrite.»  (caribe, día cenital)
  {
    plato: 'caribe', de: 'p70', transicion: 'corte',
    camara: [{ pos: [1.6, 0.9, 6.6], mira: [-1.0, 0.45, 1.2], focal: 32, balanceo: -6, empuje: 0.04 }],
    actores: {
      tudor: { en: 'tudor', mira: 'izq', pose: 'encoger', expresion: 'miedo',
        acciones: [{ t: 'p73', expresion: 'dolor', tiembla: true, dur: 0.8 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'tudor', t: 'p71', hasta: 'p74f' },
      { tipo: 'humo', en: [-1.5, 0.7, 1.0], t: 'p71', dur: 2, n: 6, color: '#e8f6ff' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p71', 'p74f');
      piezas.pila_caribe.scale.setScalar(1 - 0.88 * k);
      piezas.charco.scale.setScalar(0.02 + 0.98 * suave(t, 'p70', 'p74f'));
    },
  },

  // 10 · «Pierde una fortuna y acaba preso por deudas.»  (cárcel, noche)
  {
    plato: 'carcel', de: 'p75', transicion: { tipo: 'fundido', fotogramas: 3 },
    camara: [{ pos: [0, 1.45, 4.5], mira: [0, 1.3, 0.5], focal: 38, empuje: 0.05 }],
    actores: {
      tudor: { en: 'celda', mira: 'der', pose: 'encoger', expresion: 'triste', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p77', pose: 'abajo', expresion: 'triste' },
          { t: 'p81', pose: 'taparse', expresion: 'miedo' },
          { t: 'p82', expresion: 'llorando', tiembla: true, dur: 1 },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'tudor', ancla: 'manoDer', t: 'p77', n: 8, escala: 1 },
      { tipo: 'sudor', sobre: 'tudor', t: 'p81' },
    ],
    alFotograma(_, { t, piezas }) {
      // el cerrojo cae en p74
      piezas.reja.userData.partes.cerrojo.rotation.z = 0.8 * (1 - rampa(t, 'p81', 'p81+0.12'));
    },
  },

  // 11 · «Pero se pone más raro: empieza a regalar hielo a los cantineros»  (taberna, cálido)
  {
    plato: 'taberna', de: 'p85', transicion: 'destello',
    camara: [
      { a: 'tudor', plano: 'entero', lado: 30, sigue: true, focal: 35, empuje: 0.03 },
      { t: 'p91', a: 'cantinero', plano: 'medio', lado: 8, altura: 8, focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      tudor: { en: 'puerta', mira: 'der', pose: 'sostener', expresion: 'pillo',
        acciones: [
          { t: 'p85+0.2', anda: 'tudor', dur: 1.5 },
          { t: 'p90', pose: 'ofrecer' },
        ] },
      cantinero: { en: 'cantinero', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p90', expresion: 'sorpresa', bote: true }, { t: 'p92', pose: 'abrir' }] },
    },
    efectos: [{ tipo: 'brillos', en: [0.68, 1.15, -0.3], t: 'p91', dur: 1.2 }],
    alFotograma(_, { t, piezas, plato, camara, actores }) {
      piezas.puerta.userData.partes.hoja.rotation.y = -1.25 * suave(t, T('p85') - 0.3, 'p85+0.4');
      piezas.copas.visible = false;
      const b = bloque(plato, piezas);
      const [x, , z] = actores.tudor.pos;
      const k = rampa(t, 'p89+0.3', 'p91');
      const a = [x + 0.32, 0.95, z + 0.1];
      const fin = [0.68, 0.93, -0.3];
      const p = k < 1 ? porCamino([a, [(a[0] + fin[0]) / 2, 1.5, (a[2] + fin[2]) / 2], fin], k) : fin;
      lleva(b, p, { camara, acerca: k < 1 ? 0.15 : 0, gira: [0, 0, 0], escala: k < 1 ? 1 : 0.85 });
    },
  },

  // 12 · «con una condición. La bebida fría, al precio de la tibia.»  (taberna)
  {
    plato: 'taberna', de: 'p95', transicion: 'corte',
    camara: [
      { a: 'tudor', plano: 'medio', lado: -10, apunta: 0.8, focal: 40, empuje: 0.05 },
      { t: 'p98', a: 'copas', plano: 'detalle', altura: 30, apunta: 0.4, focal: 40, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      tudor: { en: 'tudor', mira: 'der', pose: 'alto', expresion: 'pillo',
        acciones: [{ t: 'p100', expresion: 'guino' }] },
      cantinero: { en: 'cantinero', mira: 'izq', pose: 'cruzados', expresion: 'pensativo',
        acciones: [{ t: 'p102', expresion: 'sospecha' }] },
    },
    efectos: [{ tipo: 'monedas', en: [1.1, 1.0, -0.1], t: 'p104', n: 6, escala: 0.6 }],
    alFotograma(_, { t, piezas, plato, camara }) {
      // el bloque sigue sobre el mostrador, a la izquierda de las copas
      lleva(bloque(plato, piezas), [0.0, 0.93, -0.1], { camara, escala: 0.8 });
      // las copas tintinean al golpe de p89
      piezas.copas.position.y += 0.015 * pulso(t, 'p95', 'p95+0.2');
    },
  },

  // 13 · «Y quien la prueba fría ya no la quiere tibia.»  (taberna)
  {
    plato: 'taberna', de: 'p106', transicion: 'corte',
    camara: [
      { pos: [0.3, 1.5, 3.4], mira: [0.3, 1.3, 0], focal: 40, empuje: 0.05 },
      { t: 'p111', pos: [1.0, 1.5, 2.3], mira: [1.0, 1.4, -1.2], focal: 50, dur: 0.4, empuje: 0.05 },
      { t: 'p114', pos: [0.3, 1.6, 3.8], mira: [0.3, 1.35, 0], focal: 40, dur: 0.4, empuje: 0.04 },
    ],
    actores: {
      tudor: { en: [-0.05, 0, 0.5], mira: 'der', pose: 'cruzados', expresion: 'pillo',
        acciones: [{ t: 'p109', expresion: 'contento' }, { t: 'p114', pose: 'celebrar', expresion: 'risa' }] },
      cantinero: { en: 'cantinero', mira: 'izq', pose: 'abajo', expresion: 'sospecha',
        acciones: [
          { t: 'p108', objeto: 'taza', mano: 'der', pose: 'sostener', expresion: 'contento' },
          { t: 'p109+0.2', expresion: 'risa', bote: true },
          { t: 'p111', objeto: null, pose: 'atras', expresion: 'asco' },
        ] },
    },
    efectos: [
      { tipo: 'corazones', sobre: 'cantinero', t: 'p109' },
      { tipo: 'brillos', junto: 'tudor', t: 'p114', dur: 1 },
    ],
    alFotograma(_, { t, piezas, plato }) {
      // las copas de atrezo se cambian por dos sueltas: la fría se la lleva el cantinero, la tibia se aparta
      piezas.copas.visible = false;
      const fria = tomaPieza(plato, piezas, 'copa_fria', ['jarra', { tipo: 'copa', color: '#8fdcff', escala: 1.5 }]);
      const tibia = tomaPieza(plato, piezas, 'copa_tibia', ['jarra', { tipo: 'copa', color: '#e8892b', escala: 1.5 }]);
      fria.visible = t < T('p108');
      fria.position.set(0.6, 0.92, -0.3);
      fria.scale.setScalar(1.7);
      tibia.visible = true;
      tibia.scale.setScalar(1.7);
      tibia.position.set(1.2 + 0.9 * suave(t, 'p111', 'p112+0.3'), 0.92, -0.3);
    },
  },
];
