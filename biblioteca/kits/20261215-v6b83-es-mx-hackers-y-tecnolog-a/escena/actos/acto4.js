// Acto 4 — el remate (planos 19–22): oficina de noche, la alarma, la palanca, el ingeniero solo y el amanecer.
// Platós: oficina (tal cual). Objetos de plano (creados la primera vez que hacen falta, ocultos en reposo):
//   a4_cifra (contador «1,000,000» sobre patas), a4_tazas (tazas vacías), a4_reloj (reloj de pared a las 3), a4_palabra
//   (palabra-javascript partida con su cruz) y a4_flecha (flecha roja «OUR BUG»).
import { Pieza, hacer } from '../motor/src/motor.js';
import { T, rampa, suave, pulso } from '../ayudas.js';

// ---- objetos de plano ------------------------------------------------------------------------------------------
function taza(color) {
  const p = new Pieza('a4_taza');
  p.cilindro({ radio: 0.055, alto: 0.1, en: [0, 0, 0], lados: 14, color });
  p.cilindro({ radio: 0.045, alto: 0.004, en: [0, 0.098, 0], lados: 14, color: '#3a2417', tinta: false });
  p.caja({ tam: [0.03, 0.05, 0.015], en: [0.07, 0.025, 0], color });
  return p.fin();
}

function tazas() {
  const p = new Pieza('a4_tazas');
  const c = ['#f4f5f9', '#f2c230', '#27a79e', '#f4f5f9', '#e04a7a'];
  [[-0.2, 0.0], [0.15, 0.1], [0.45, 0.03], [-0.55, 0.12], [0.8, 0.06]].forEach(([x, z], i) => p.pon(taza(c[i]), { en: [x, 0, z], gira: i * 40 }));
  return p.fin();
}

function flechaOurBug() {
  const p = new Pieza('a4_flecha');
  // flecha roja que apunta hacia la derecha (+X): cola, cabeza y su rótulo encima
  p.extrusion({ forma: [[-0.1, 0.8], [-0.1, 0.36], [-0.3, 0.36], [0, 0], [0.3, 0.36], [0.1, 0.36], [0.1, 0.8]], fondo: 0.05, bisel: 0.01, color: '#e0262a', emite: '#e0262a', fuerza: 0.5 });
  p.cartel({ texto: 'NUESTRO BUG', tam: [1.1, 0.36], en: [0, 1.05, 0.04], fondo: '#fff6dc', colorTexto: '#e0262a', borde: '#2a1a2e', dobleCara: true });
  return p.fin();
}

function contador() {
  const p = new Pieza('a4_cifra');
  p.pon(hacer('cuarto_contador', { ancho: 1.8, numero: '1,000,000', rotulo: 'PERFILES INFECTADOS', acento: '#ff5560', fondo: '#4a0b16', luz: false }), { en: [0, 0, 0] });
  return p.fin();
}

/** Crea (una vez) una pieza de plano oculta en reposo. */
function aseg(plato, id, fabrica, ops = {}) {
  if (!plato.piezas[id]) {
    const g = plato.pon([fabrica, { id, ...ops }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}

// luz del apagón: la noche, pero casi sin sol ni lámparas
const APAGON = { base: 'noche', sol: { fuerza: 0.05 }, ambiente: { cielo: [0.03, 0.04, 0.1], suelo: [0.02, 0.02, 0.06] }, tarjeta: { dir: 0.15, amb: 0.9 }, puntuales: 0.08, grado: { exposicion: 0.62, resplandor: 0.5 } };
const SEMIAPAGON = { base: 'noche', sol: { fuerza: 0.2 }, ambiente: { cielo: [0.06, 0.08, 0.2], suelo: [0.04, 0.04, 0.12] }, tarjeta: { dir: 0.3, amb: 1.4 }, puntuales: 0.7, grado: { exposicion: 0.72, resplandor: 0.7 } };

// el monitor de estado: verde (ok), rojo (alarma) o apagado
function estado(piezas, modo) {
  const pa = piezas.estado && piezas.estado.userData.partes;
  if (!pa) return;
  pa.ok.visible = modo === 'ok';
  pa.alarma.visible = modo === 'alarma';
}

export default [
  // ------------------------------------------------------------------------------------------------ 19
  {
    plato: 'oficina', de: 'p187', luz: 'noche', transicion: 'barrido',
    camara: [
      { pos: [0.4, 1.2, 5.4], mira: [0.4, 1.75, -4], focal: 28, empuje: 0.05 },
      { t: 'p191', pos: [0.4, 1.1, 4.3], mira: [0.4, 1.9, -4], focal: 28, empuje: 0.08, dur: 0.45 },
      { t: 'p193', pos: [0.3, 1.1, 4.2], mira: [-0.3, 2.25, -4], focal: 30, empuje: 0.06, dur: 0.35 },
    ],
    sacudidas: [{ t: 'p191', fuerza: 1.1 }],
    actores: {
      brad: { en: [0.75, 0, 0.8], mira: 'izq', pose: 'abajo', expresion: 'sorpresa', cara: [0.2, 0.5],
        acciones: [{ t: 'p189', bote: true }, { t: 'p191', expresion: 'miedo', pose: 'encoger', cara: [0.3, 0.6] }, { t: 'p193', tiembla: true, dur: 1.2 }] },
      tina: { en: [-0.4, 0, 1.1], mira: 'der', pose: 'abajo', expresion: 'sorpresa', cara: [0.2, 0.5],
        acciones: [{ t: 'p188', expresion: 'miedo' }, { t: 'p191', expresion: 'grito', pose: 'arriba', cara: [0.3, 0.6] }, { t: 'p193', tiembla: true, dur: 1.2 }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'tina', t: 'p191' },
      { tipo: 'exclamacion', sobre: 'brad', t: 'p192' },
      { tipo: 'sudor', sobre: 'brad', t: 'p195', hasta: 'p197f' },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      estado(piezas, t >= T('p191') ? 'alarma' : 'ok');
      const c = aseg(plato, 'a4_cifra', contador, { en: [-1.45, 2.5, -3.93] });
      const k = suave(t, 'p193', 'p193+0.25');
      c.visible = k > 0;
      c.scale.setScalar(0.4 + 0.9 * k + 0.12 * pulso(t, 'p193', 'p193+0.4'));
    },
  },

  // ------------------------------------------------------------------------------------------------ 20
  {
    plato: 'oficina', de: 'p199',
    luz: { de: 'noche', a: APAGON, desde: 'p203+0.2', hasta: 'p205' },
    camara: [
      { pos: [1.55, 1.2, 3.2], mira: [1.55, 1.6, -1.0], focal: 28, empuje: 0.06 },
      { t: 'p204', pos: [1.2, 1.5, 5.4], mira: [1.2, 1.8, -2], focal: 26, mov: 'suave', dur: 1.3, empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p203', fuerza: 1.4 }],
    actores: {
      brad: { en: [1.95, 0, -0.7], mira: 'der', pose: 'arriba', expresion: 'serio', habla: false,
        acciones: [
          { t: 'p201', expresion: 'dolor' },
          { t: 'p203', pose: 'empujar', expresion: 'dolor', bote: true },
          { t: 'p204', pose: 'abajo', expresion: 'serio' },
        ] },
      tina: { en: [0.9, 0, -0.3], mira: 'der', pose: 'abajo', expresion: 'miedo',
        acciones: [{ t: 'p203', expresion: 'triste', pose: 'taparse' }, { t: 'p206', pose: 'abajo' }] },
    },
    efectos: [
      { tipo: 'chispas', en: [2.75, 1.3, -1.0], t: 'p203', dur: 0.8, escala: 1.2 },
      { tipo: 'destello', en: [2.75, 1.3, -1.0], t: 'p203', escala: 0.8 },
      { tipo: 'humo', en: [2.75, 1.5, -1.0], t: 'p204+0.2', dur: 1.5 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      // la palanca baja en «its» (p201); la baliza parpadea desde ahí; el monitor se apaga en «own» (p202)
      const pa = piezas.palanca && piezas.palanca.userData.partes;
      if (pa) {
        pa.palanca.rotation.z = -3 * suave(t, 'p202+0.2', 'p203+0.15');
        pa.baliza.visible = t >= T('p203') && Math.floor((t - T('p203')) * 6) % 2 === 0 || t >= T('p204');
      }
      estado(piezas, t >= T('p204') ? 'apagado' : 'alarma');
      // la cifra sigue a la vista un momento y se apaga con la luz
      const c = aseg(plato, 'a4_cifra', contador, { en: [-1.45, 2.5, -3.93] });
      c.visible = t < T('p204');
    },
  },

  // ------------------------------------------------------------------------------------------------ 21
  {
    plato: 'oficina', de: 'p210', luz: SEMIAPAGON, transicion: 'fundido',
    camara: [
      { pos: [0.85, 1.2, 3.0], mira: [0.85, 1.5, -1.0], focal: 30, empuje: 0.05 },
      { t: 'p213', pos: [0.75, 1.3, 1.9], mira: [0.75, 1.6, -0.6], focal: 38, mov: 'suave', dur: 0.4, empuje: 0.08 },
      { t: 'p215', pos: [0.8, 2.7, 1.5], mira: [0.8, 3.1, -4], focal: 45, mov: 'corte', empuje: 0.05 },
      { t: 'p217', pos: [0.4, 1.25, 2.3], mira: [0.4, 1.55, -1.0], focal: 32, mov: 'corte', empuje: 0.06 },
    ],
    actores: {
      brad: { en: [0.55, 0, -0.55], mira: 'der', pose: 'teclear', expresion: 'aburrido', cara: [0.6, -0.1], inclinacion: 6,
        acciones: [
          { t: 'p212', expresion: 'nervioso' },
          { t: 'p215', expresion: 'dormido', inclinacion: 12 },
          { t: 'p217', expresion: 'aburrido' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'brad', t: 'p211', hasta: 'p214' },
      { tipo: 'zetas', sobre: 'brad', t: 'p217', hasta: 'p219' },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      estado(piezas, 'apagado');
      const pa = piezas.palanca && piezas.palanca.userData.partes;
      if (pa) { pa.palanca.rotation.z = -3; pa.baliza.visible = Math.floor(t * 2.5) % 2 === 0; }
      const tz = aseg(plato, 'a4_tazas', tazas, { en: [-0.15, 1.05, -1.02] });
      tz.visible = true;
      const r = aseg(plato, 'a4_reloj', (o) => hacer('reloj_pared', { radio: 0.42, hora: 3.0, anda: true, velocidad: 1500, color: '#ffffff' }), { en: [0.8, 3.1, -3.97] });
      r.visible = true;
      // tecleo sin parar: la cabeza cabecea un poco
      const b = piezas.estado; void b;
    },
  },

  // ------------------------------------------------------------------------------------------------ 22
  {
    plato: 'oficina', de: 'p219', luz: 'amanecer',
    camara: [
      { pos: [1.0, 1.3, 3.3], mira: [1.0, 1.55, -1.0], focal: 32, empuje: 0.09 },
    ],
    actores: {
      brad: { en: [0.5, 0, -0.45], mira: 'der', pose: 'abajo', expresion: 'triste', inclinacion: 10,
        acciones: [{ t: 'p220', pose: 'taparse', expresion: 'triste' }] },
    },
    alFotograma(tl, { t, plato, piezas }) {
      estado(piezas, 'apagado');
      const pa = piezas.palanca && piezas.palanca.userData.partes;
      if (pa) { pa.palanca.rotation.z = -3; pa.baliza.visible = true; }
      const tz = aseg(plato, 'a4_tazas', tazas, { en: [-0.15, 1.05, -1.02] });
      tz.visible = true;
      const w = aseg(plato, 'a4_palabra', 'palabra-javascript', { en: [1.45, 1.0, -1.1], partida: 1, cruz: true, escala: 0.5 });
      w.visible = true;
      const cr = w.userData.partes.cruz;
      if (cr) cr.visible = t >= T('p223');
      const f = aseg(plato, 'a4_flecha', flechaOurBug, { en: [1.45, 1.8, -1.05], escala: 0.55 });
      f.visible = t >= T('p224');
      f.scale.setScalar(0.55 * (0.6 + 0.4 * suave(t, 'p224', 'p224+0.2')));
    },
  },
];
