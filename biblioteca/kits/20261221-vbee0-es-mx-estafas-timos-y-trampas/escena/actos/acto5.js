// acto5 — planos 20–25 (p172–p226): la fuga, el reconocimiento y el remate (muelle de Vigo, junta de cuentas).
import { rampa, suave, lleva, anclaDe, esconde, porCamino } from '../ayudas.js';

// pasa por una función de tiempo: a → b con suavizado
const mezcla = (a, b, k) => a + (b - a) * k;

// los periódicos que caen sobre el jefe en el plano 23 (se crean la primera vez que hacen falta)
const PAPELES = [
  { p: 'p206', d: 0.15, x: -0.12, lado: -1, rz: -50 },
  { p: 'p207', d: 0.20, x: 0.22, lado: 1, rz: 60 },
  { p: 'p208', d: 0, x: -0.30, lado: -1, rz: -70 },
  { p: 'p209', d: 0.05, x: 0.08, lado: 1, rz: 45 },
  { p: 'p209', d: 0, x: 0.30, lado: 1, rz: 80 },
  { p: 'p210', d: 0, x: -0.18, lado: -1, rz: -55 },
];

export default [
  // 20 · «He was convicted, escaped from jail, and sailed to Spain working as a sailor»
  // de noche el jefe se cuela por la reja, corre al muelle; al amanecer ya es marinero y frota la cubierta
  {
    plato: 'muelle', de: 'p172', luz: { de: 'noche', a: 'amanecer', desde: 'p178', hasta: 'p181' },
    camara: [
      { pos: [-2.7, 1.5, 4.0], mira: [-3.5, 1.2, 0.3], focal: 26, empuje: 0.03 },
      { t: 'p175', pos: [-0.9, 1.4, 4.6], mira: [-1.4, 1.1, 1.2], focal: 26, mov: 'suave', dur: 0.9, empuje: 0.02 },
      { t: 'p178', pos: [1.6, 1.4, 4.2], mira: [1.0, 1.1, 0.9], focal: 28, mov: 'suave', dur: 0.8, empuje: 0.04 },
    ],
    actores: {
      jefe: { en: [-3.7, 0, 0.2], mira: 'der', pose: 'abajo', expresion: 'miedo', habla: false,
        acciones: [
          { t: 'p174', expresion: 'nervioso', pose: 'abajo', anda: [-3.0, 0, 0.9], dur: 0.35 },
          { t: 'p175', expresion: 'miedo', anda: [-2.0, 0, 2.0], dur: 0.6 },
          { t: 'p176+0.1', anda: [0.9, 0, 1.3], dur: 0.9 },
          { t: 'p179', visible: false },
        ] },
      jefe_marinero: { en: [0.9, 0, 1.3], mira: 'der', pose: 'frotar', objeto: 'cubo', expresion: 'neutro', visible: false,
        acciones: [
          { t: 'p179', visible: true },
          { t: 'p182', expresion: 'serio' },
          { t: 'p184', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'velocidad', sobre: 'jefe', t: 'p175', dur: 1.0, dir: -1 },
      { tipo: 'polvo', en: [-2.2, 0, 2.0], t: 'p176' },
      { tipo: 'destello', en: [0.9, 1.2, 1.4], t: 'p179', escala: 0.9 },
      { tipo: 'salpicadura', en: [1.4, 0.35, 1.1], t: 'p183' },
    ],
  },

  // 21 · «They say Spanish officers, who couldn't read English»: el periódico en inglés, boca abajo
  {
    plato: 'muelle', de: 'p186', luz: 'amanecer',
    camara: [
      { pos: [1.3, 1.45, 4.3], mira: [1.3, 1.25, 1.0], focal: 24, empuje: 0.03 },
      { t: 'p191', pos: [1.3, 1.5, 3.4], mira: [1.3, 1.35, 1.2], focal: 28, mov: 'rafaga', empuje: 0.04 },
    ],
    actores: {
      oficial: { en: [0.5, 0, 1.2], mira: 'der', pose: 'sostener', expresion: 'serio', habla: false,
        acciones: [{ t: 'p191', expresion: 'sospecha' }, { t: 'p193', pose: 'rascar', expresion: 'pensativo' }] },
      oficial2: { en: [2.1, 0, 1.4], mira: 'izq', pose: 'sostener', expresion: 'serio', escala: 0.97,
        acciones: [{ t: 'p193', pose: 'rascar', expresion: 'sorpresa' }] },
      jefe_marinero: { en: [3.1, 0, -0.1], mira: 'izq', pose: 'frotar', objeto: 'cubo', expresion: 'nervioso',
        acciones: [{ t: 'p194', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'oficial', t: 'p193' },
      { tipo: 'interrogacion', sobre: 'oficial2', t: 'p194', escala: 0.8 },
      { tipo: 'sudor', sobre: 'jefe_marinero', t: 'p194', hasta: 'p197' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const p = piezas.periodico;
      if (!p) return;
      // el periódico en inglés, entre los dos oficiales; al darle la vuelta (p190–p191) queda boca abajo
      const k = suave(t, 'p191', 'p193+0.1');
      lleva(p, [1.3, 1.05 - 0.75 * 0.62, 1.75], { camara, escala: 0.62 });
      if (p.userData.partes && p.userData.partes.hoja) p.userData.partes.hoja.rotation.z = 0;
      const hoja = piezas.periodico_suelo; if (hoja) hoja.visible = false;
    },
  },

  // 22 · «arrested him after recognizing a cartoon»: la caricatura junto a la cara del marinero
  {
    plato: 'muelle', de: 'p197', luz: 'amanecer', transicion: 'corte',
    camara: [
      { pos: [0.3, 1.55, 3.9], mira: [0.3, 1.45, 1.2], focal: 28, empuje: 0.05 },
      { t: 'p201', pos: [-0.2, 1.6, 3.2], mira: [-0.35, 1.55, 1.2], focal: 32, mov: 'rafaga', empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p200', fuerza: 1.4 }],
    actores: {
      jefe_marinero: { en: [-0.5, 0, 1.2], mira: 'der', pose: 'abajo', objeto: null, expresion: 'nervioso',
        acciones: [
          { t: 'p200', expresion: 'miedo', pose: 'encoger' },
          { t: 'p203', pose: 'arriba', expresion: 'grito' },
        ] },
      oficial: { en: [1.1, 0, 1.2], mira: 'izq', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p200', expresion: 'sorpresa' }, { t: 'p203', expresion: 'enfado' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'oficial', t: 'p200' },
      { tipo: 'sudor', sobre: 'jefe_marinero', t: 'p200+0.2', hasta: 'p204' },
      { tipo: 'destello', actor: 'jefe_marinero', ancla: 'manoDer', t: 'p203', escala: 0.8 },
      { tipo: 'destello', actor: 'jefe_marinero', ancla: 'manoIzq', t: 'p203+0.05', escala: 0.8 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      const k = suave(t, 'p197', 'p197+0.25');
      lleva(piezas.caricatura, [0.35, mezcla(0.3, 1.05, k), 1.55], { camara, escala: 0.72, gira: [0, 0, Math.sin(rampa(t, 'p200', 'p201') * 3) * 3] });
    },
  },

  // 23 · «He'd shrugged off every number the newspapers printed»: recuerdo, los periódicos le resbalan
  {
    plato: 'junta', de: 'p206', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { a: 'jefe', plano: 'medio', focal: 36, empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p208', fuerza: 0.5 }],
    actores: {
      jefe: { en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'burla', habla: false,
        acciones: [
          { t: 'p206', pose: 'encoger', expresion: 'pillo' },
          { t: 'p209', expresion: 'risa' },
        ] },
    },
    efectos: [
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      PAPELES.forEach((pp, i) => {
        const id = `pp${i}`;
        if (!piezas[id]) {
          const g = plato.pon(['periodico', { id, titular: 'CITY|BILLS', sub: 'The numbers of the county', semilla: i + 1 }]);
          plato.reposo(g, { visible: false });
        }
        const g = piezas[id];
        const mas = (d) => `${pp.p}+${(pp.d + d).toFixed(2)}`;
        // llegada
        const caida = rampa(t, mas(0), mas(0.45));
        const resbala = rampa(t, mas(0.45), mas(1.25));
        if (caida <= 0 || resbala >= 1) { esconde(g); return; }
        const x = pp.x + pp.lado * 0.95 * resbala * resbala;
        const y = mezcla(3.3, 1.75, caida * caida) - resbala * 1.0;
        const rz = pp.rz * (0.25 + resbala * 0.75) * Math.PI / 180;
        const esc = 0.42;
        lleva(g, [x, y - 0.75 * esc, -1.28], { camara, escala: esc });
        if (g.userData.partes && g.userData.partes.hoja) g.userData.partes.hoja.rotation.z = rz;
      });
    },
  },

  // 24 · «But he hid his crimes in books nobody could read»: el libro ilegible, la caja fuerte, el oficinista mareado
  {
    plato: 'junta', de: 'p212', luz: 'atardecer',
    camara: [
      { a: 'libro_cuentas', alto: 1.25, altura: 15, focal: 40, empuje: 0.04 },
      { t: 'p213+0.3', pos: [2.4, 1.45, 1.8], mira: [2.35, 1.0, -2.3], focal: 30, mov: 'rafaga', empuje: 0.03 },
      { t: 'p214', a: 'oficinista', plano: 'medio', focal: 36, mov: 'rafaga', empuje: 0.03 },
    ],
    actores: {
      jefe: { en: 'jefe', mira: 'izq', pose: 'abrir', expresion: 'pillo', habla: false,
        acciones: [
          { t: 'p212', mira: 'der', pose: 'sostener', anda: [2.2, 0, -2.0], dur: 1.0 },
          { t: 'p213', expresion: 'orgulloso', pose: 'jarras' },
        ] },
      oficinista: { en: [1.2, 0, -0.9], mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p213', expresion: 'sorpresa' },
          { t: 'p214', pose: 'abajo', expresion: 'mareado' },
        ] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'oficinista', t: 'p214', dur: 1.8, n: 5 },
      { tipo: 'sudor', sobre: 'oficinista', t: 'p213' , hasta: 'p214' },
    ],
    sacudidas: [{ t: 'p213+0.35', fuerza: 0.9 }],
    alFotograma(_, { t, piezas }) {
      const libro = piezas.libro_cuentas, caja = piezas.caja_fuerte;
      if (!libro || !caja) return;
      const tapa = libro.userData.partes && libro.userData.partes.tapa;
      // el jefe cierra el libro
      if (tapa) tapa.rotation.z = -Math.PI * suave(t, 'p212', 'p212');
      // lo lleva a la caja: de la mesa a la puerta de la caja, más pequeño
      const k = suave(t, 'p212', 'p213+0.15');
      const dentro = rampa(t, 'p213+0.2', 'p213');
      if (k > 0) {
        const pos = porCamino([[-0.95, 0.77, -0.9], [0.9, 1.15, -1.3], [2.65, 1.0, -2.0]], k);
        const f = mezcla(1, 0.42, k);
        libro.position.set(pos[0] + (3.15 - pos[0]) * dentro * 0.5, pos[1] - dentro * 0.35, pos[2] + (-2.55 - pos[2]) * dentro * 0.7);
        libro.scale.setScalar(f);
        libro.rotation.y = -0.3 * k;
      }
      if (t >= (window.__corto.tiempo('p213+0.12'))) libro.visible = false;
      // la puerta de la caja: se abre al llegar y se cierra de golpe
      const abre = suave(t, 'p213+0.6', 'p213+0.1');
      const cierra = rampa(t, 'p213+0.15', 'p213+0.32');
      const puerta = caja.userData.partes && caja.userData.partes.puerta;
      if (puerta) puerta.rotation.y = -1.9 * abre * (1 - cierra);
    },
  },

  // 25 · «and a picture anyone could read brought him home»: la caricatura enorme, el oficial contento, el marinero abatido
  {
    plato: 'muelle', de: 'p215', luz: 'amanecer',
    camara: [
      { pos: [0.3, 1.9, 2.4], mira: [0.3, 1.9, 0.5], focal: 30, empuje: 0.05 },
      { t: 'p215', pos: [0.2, 1.75, 4.3], mira: [0.2, 1.65, 0.5], focal: 28, mov: 'suave', dur: 1.3, empuje: 0 },
    ],
    actores: {
      oficial: { en: [-0.85, 0, 1.5], mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: false,
        acciones: [{ t: 'p217', expresion: 'risa' }] },
      jefe_marinero: { en: [0.9, 0, 1.5], mira: 'izq', pose: 'abajo', objeto: null, expresion: 'triste',
        acciones: [{ t: 'p216', expresion: 'llorando' }] },
    },
    efectos: [
      { tipo: 'destello', en: [0.1, 1.9, 0.9], t: 'p217', escala: 0.8 },
      { tipo: 'brillos', actor: 'oficial', ancla: 'pecho', t: 'p217' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      lleva(piezas.caricatura, [0.1, 0.55, 0.2], { camara, escala: 1.45 });
      // el barco zarpa al fondo, rumbo al oeste
      const b = piezas.barco;
      if (b) { b.position.x = 2.5 + 4.5 * suave(t, 'p215', 'p217f'); b.position.z = -3.5 - 1.5 * suave(t, 'p215', 'p217f'); }
    },
  },
];
