// acto5 — el remate (planos 23-25): el brindis en el día equivocado, el encogerse de hombros y el sol que se va del circo vacío.
const abre = (piezas, k) => {
  // puertaSalida: reposo = abierta 100°; k = 0 cerrada → 1 abierta del todo
  const p = piezas.puertaSalida?.userData?.partes;
  if (!p) return;
  for (const h of [p.hoja_izq, p.hoja_der]) if (h) h.rotation.y *= k;
};
const rampa01 = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

export default [
  // ---------- 23 · brindis bajo el cartel «DEC 25» ----------
  {
    plato: 'calle', de: 'p187', luz: 'atardecer',
    camara: [
      { pos: [0.3, 1.0, 3.4], mira: [0, 0.95, -1.6], focal: 24, empuje: 0.05 },
      { t: 'p195', pos: [0.2, 1.3, 2.6], mira: [0, 1.7, -1.8], focal: 26, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      sen: { en: 'sen', mira: 'der', pose: 'sostener', expresion: 'contento', objeto: 'taza',
        acciones: [
          { t: 'p193', anda: [-0.7, 0, -1.2], dur: 0.5 },
          { t: 'p195', bote: true },
          { t: 'p198', expresion: 'nervioso' },
        ] },
      vec: { en: 'vec', mira: 'izq', pose: 'sostener', expresion: 'contento', objeto: 'taza',
        acciones: [
          { t: 'p193', anda: [0.7, 0, -1.2], dur: 0.5 },
          { t: 'p195', bote: true },
          { t: 'p198', expresion: 'nervioso' },
        ] },
    },
    efectos: [
      { tipo: 'notas', en: [0, 2.6, -1.2], t: 'p188', hasta: 'p195' },
      { tipo: 'brillos', en: [0, 1.7, -1.2], t: 'p195', dur: 1.4, n: 14 },
      { tipo: 'sudor', sobre: 'sen', t: 'p198', hasta: 'p199f' },
      { tipo: 'sudor', sobre: 'vec', t: 'p198+0.1', hasta: 'p199f' },
    ],
    alFotograma(_, { piezas }) { piezas.cartelDic.visible = true; },
  },
  // ---------- 24 · «Nobody can prove who copied whom» ----------
  {
    plato: 'calle', de: 'p200', luz: 'atardecer',
    camara: [
      { a: ['sen', 'vec'], plano: 'americano', focal: 35, lado: -6, apunta: 0.55, empuje: 0.06 },
      { t: 'p204', a: ['sen', 'vec'], plano: 'medio', focal: 40, lado: 6, apunta: 0.6, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      sen: { en: [-0.75, 0, -1.2], mira: 'der', pose: 'sostener', expresion: 'sospecha', objeto: 'taza',
        acciones: [
          { t: 'p201', pose: 'encoger', expresion: 'neutro' },
          { t: 'p204', pose: 'encoger', expresion: 'sorpresa', bote: true },
        ] },
      vec: { en: [0.75, 0, -1.2], mira: 'izq', pose: 'sostener', expresion: 'nervioso', objeto: 'taza',
        acciones: [
          { t: 'p201+0.15', pose: 'encoger', expresion: 'neutro' },
          { t: 'p204', pose: 'encoger', expresion: 'triste', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'sen', t: 'p202' },
      { tipo: 'interrogacion', sobre: 'vec', t: 'p203+0.1' },
      { tipo: 'interrogacion', sobre: 'sen', t: 'p205' },
    ],
  },
  // ---------- 25 · el sol se va del circo vacío ----------
  {
    plato: 'circo', de: 'p206', luz: 'noche', multitudes: [], transicion: 'fundido',
    camara: [
      // el circo vacío: el pastel apagado en la tarima, el sol serio con su maletín
      { pos: [-2.6, 1.3, 9.2], mira: [0.5, 1.2, 4.4], focal: 30, empuje: 0.03 },
      // el sol camina hacia la puerta de salida
      { t: 'p210', pos: [-2.8, 1.0, -6.5], mira: [-1.0, 0.7, -13], focal: 30, mov: 'corte', empuje: 0.04 },
    ],
    actores: {
      sol: { en: [0, 0.6, 4.5], mira: 'izq', pose: 'abajo', expresion: 'serio', objeto: 'maletin',
        acciones: [
          { t: 'p208', mira: 'izq' },
          { t: 'p209', anda: [-1.2, 0.6, 4.5], dur: 0.35 },
          { t: 'p210', en: [-4.2, 0, -12.2], mira: 'der' },
          { t: 'p210', anda: [0.1, 0, -13.2], dur: 1.45 },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [-0.4, 0, -12.8], t: 'p213', dur: 1.2 },
      { tipo: 'polvo', en: [-2.5, 0, -12.4], t: 'p212' },
    ],
    alFotograma(_, { t, piezas }) {
      // las hojas de la puerta se abren al llegar el sol (la clave T se resuelve fuera: aprox. segundos de p211 → p214)
      // pastel apagado: sin llama ni su luz
      const pa = piezas.pastel;
      if (pa) {
        if (pa.userData.partes?.llama) pa.userData.partes.llama.visible = false;
        pa.traverse((o) => { if (o.isLight) o.intensity = 0; });
      }
      abre(piezas, 0.12 + 0.88 * rampa01(t, 62.2, 62.9));
    },
  },
];
