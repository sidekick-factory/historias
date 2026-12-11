// Acto 5 (planos 19 a 25): el descubrimiento y el remate. Oficina (la lupa), piso (la detención), juzgado (el mazo),
// campus (el dinero vuelve, los cursores, la acorazada y la factura que entra por la puertecita).
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, suave, pulso, lleva, porCamino, anclaDe } from '../ayudas.js';

// ---------- utilidades ----------
// Crea una pieza desde un plano (la primera vez que hace falta), oculta en reposo; el plano la saca con `lleva`.
function crea(plato, piezas, id, que, op = {}) {
  if (!piezas[id]) { const g = plato.pon([que, { ...op, id }]); plato.reposo(g, { visible: false }); }
  return piezas[id];
}

// Dos piernas de palo con pie, de 0,55 m, que cuelgan de la cadera (partes izq y der: rotation.z las balancea).
function piernas() {
  const p = new Pieza('piernas_f');
  for (const [n, x] of [['izq', -0.1], ['der', 0.1]]) {
    const q = p.parte(n, { en: [x, 0.58, 0] });
    q.cilindro({ radio: 0.028, alto: 0.5, lados: 6, en: [0, -0.5, 0], color: '#231a2b' });
    q.caja({ tam: [0.12, 0.05, 0.17], en: [0, -0.58, 0.03], color: '#ff7a1a' });
  }
  return p.fin();
}

// Las facturas del plató están tumbadas: la deja de pie (con un poco de inclinación hacia atrás), apoyada en y = 0.
function dePie(p) {
  const h = p && p.userData.partes && p.userData.partes.hoja;
  if (h) { h.position.set(0, 0, 0); h.rotation.set(-0.12, 0, 0); }
}

const AMANECER = 'amanecer';

export default [
  // ============ 19 · oficina · «Finally, Google's vendor team noticed,» ============
  {
    plato: 'oficina', de: 'p169',
    multitudes: ['equipo'],
    camara: [
      { pos: [-1.0, 1.4, 3.4], mira: [-1.7, 1.4, -1.5], focal: 28, empuje: 0.04 },
      { t: 'p171', pos: [-3.3, 1.5, 0.7], mira: [-2.8, 1.5, -1.3], focal: 35, empuje: 0.05, dur: 0.3 },
      { t: 'p172+0.05', pos: [-0.4, 1.5, 1.3], mira: [-1.3, 1.45, -0.4], focal: 32, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      accountant: {
        en: [-1.3, 0, -0.4], mira: 'izq', pose: 'teclear', expresion: 'neutro', cara: [0.6, -0.7],
        acciones: [
          { t: 'p171', expresion: 'pensativo' },
          { t: 'p172', pose: 'abajo', expresion: 'sorpresa', cara: [0.1, -0.1], bote: true },
        ],
      },
      clerk: {
        en: 'clerk', mira: 'izq', pose: 'abajo', expresion: 'neutro', miraA: 'accountant',
        acciones: [
          { t: 'p172', expresion: 'sorpresa', bote: true },
          { t: 'p173', expresion: 'contento', pose: 'senalar' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-2.8, 1.6, -1.0], t: 'p170', dur: 1.6, n: 6, escala: 1.4 },
      { tipo: 'exclamacion', sobre: 'accountant', t: 'p172' },
      { tipo: 'bombilla', sobre: 'accountant', t: 'p173', desplaza: [0.3, 0, 0] },
    ],
    alFotograma(_, { t, plato, piezas }) {
      // la lupa gigante barre el monitor del accountant de un lado a otro
      const l = crea(plato, piezas, 'lupa_g', 'campus_emblema', { tipo: 'lupa', tam: 0.3, color: '#ffd23f', en: [0, 0, 0] });
      const k = t - T('p169');
      lleva(l, [-2.8 + Math.sin(k * 2.6) * 0.3, -0.15 + Math.sin(k * 3.4) * 0.04, -1.15], { gira: [0, 0, -4 + Math.sin(k * 2.6) * 5] });
    },
  },

  // ============ 20 · piso al amanecer · «and he got arrested in Lithuania.» ============
  {
    plato: 'piso', de: 'p174', luz: { base: 'amanecer', sol: { az: 165 } }, transicion: 'destello',
    camara: [
      { pos: [-0.7, 1.45, 2.9], mira: [-2.15, 1.05, -1.2], focal: 24, empuje: 0.05 },
      { t: 'p178', a: ['schemer', 'cop'], plano: 'medio', lado: 10, focal: 32, empuje: 0.06 },
    ],
    actores: {
      cop: {
        en: [-4.2, 0, -0.2], mira: 'der', pose: 'abajo', expresion: 'serio',
        acciones: [
          { t: 'p174+0.1', anda: [-2.5, 0, -0.75], dur: 0.8 },
          { t: 'p176+0.05', pose: 'senalar', mira: 'der' },
          { t: 'p177', pose: 'sostener' },
        ],
      },
      schemer: {
        en: 'schemer', mira: 'izq', pose: 'teclear', expresion: 'neutro',
        acciones: [
          { t: 'p175', expresion: 'sorpresa', pose: 'abajo' },
          { t: 'p177', expresion: 'miedo', pose: 'arriba', bote: true },
        ],
      },
      buddy: {
        en: [-0.85, 0, -1.9], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p176', expresion: 'sorpresa' }, { t: 'p178', pose: 'taparse' }],
      },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'schemer', t: 'p178', dur: 1.3 },
      { tipo: 'polvo', en: [-3.2, 0, 0], t: 'p174+0.05' },
    ],
    alFotograma(_, { t, piezas }) {
      // la puerta se abre de golpe hacia el piso
      const h = piezas.puerta && piezas.puerta.userData.partes.hoja;
      if (h) h.rotation.y = -1.75 * suave(t, 'p174', 'p174+0.25');
    },
  },

  // ============ 21 · juzgado · «He got five years, and» ============
  {
    plato: 'juzgado', de: 'p180',
    camara: [
      { pos: [0, 2.05, 1.5], mira: [0, 1.75, -3], focal: 34, empuje: 0.04 },
      { t: 'p182', pos: [-1.4, 1.7, 2.0], mira: [-2.6, 1.3, -1.4], focal: 36, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p181+0.03', fuerza: 1.2 }],
    actores: {
      judge: {
        en: 'juez', mira: 'der', pose: 'arriba', objeto: 'martillo', mano: 'der', expresion: 'serio',
        acciones: [{ t: 'p181', pose: 'abajo', bote: true }, { t: 'p183', expresion: 'neutro' }],
      },
      schemer: {
        en: 'banquillo', mira: 'der', pose: 'abajo', expresion: 'triste', cara: [0.3, -0.8], inclinacion: 6,
        acciones: [{ t: 'p182', expresion: 'miedo', cara: [0.2, -0.9] }, { t: 'p183', expresion: 'triste', inclinacion: 9 }],
      },
    },
    efectos: [
      { tipo: 'onda', actor: 'judge', ancla: 'manoDer', t: 'p181' },
      { tipo: 'chispas', actor: 'judge', ancla: 'manoDer', t: 'p181', n: 8 },
      { tipo: 'estrellas', sobre: 'schemer', t: 'p182+0.1', dur: 1.1 },
      { tipo: 'brillos', en: [-3.3, 1.3, -1.7], t: 'p182', n: 5, dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      // el golpe del mazo hace dar un respingo a la balanza y a las banderas
      const g = pulso(t, 'p181', 'p182+0.1');
      if (piezas.balanza) piezas.balanza.rotation.z = 0.16 * g * Math.cos(rampa(t, 'p181', 'p182') * 14);
    },
  },

  // ============ 22 · campus al amanecer · «the companies said they got most of the money back.» ============
  {
    plato: 'campus', de: 'p185', luz: AMANECER, transicion: 'fundido',
    camara: [
      { pos: [0, 3.6, 17], mira: [0, 5.2, -6], focal: 22, empuje: 0.03 },
      { t: 'p188', a: 'accountant', plano: 'americano', lado: -10, focal: 36, empuje: 0.06 },
      { t: 'p191', a: 'clerk', plano: 'americano', lado: 10, focal: 36, empuje: 0.06 },
    ],
    actores: {
      accountant: {
        en: [-4.8, 0, -3], mira: 'der', pose: 'abajo', expresion: 'neutro', cara: [0.8, 0.5],
        acciones: [{ t: 'p189', expresion: 'sorpresa' }, { t: 'p191', expresion: 'contento', objeto: 'billete', pose: 'celebrar', bote: true }],
      },
      clerk: {
        en: [4.8, 0, -3], mira: 'izq', pose: 'abajo', expresion: 'neutro', cara: [0.8, 0.5],
        acciones: [{ t: 'p189', expresion: 'sorpresa' }, { t: 'p192', expresion: 'contento', objeto: 'billete', pose: 'celebrar', bote: true }],
      },
    },
    efectos: [
      { tipo: 'billetes', actor: 'accountant', ancla: 'manoDer', t: 'p191', n: 8 },
      { tipo: 'billetes', actor: 'clerk', ancla: 'manoDer', t: 'p193', n: 8 },
      { tipo: 'brillos', en: [-4.8, 1.9, -2.6], t: 'p193', n: 4, dur: 1.3 },
      { tipo: 'brillos', en: [4.8, 1.9, -2.6], t: 'p193', n: 4, dur: 1.3 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // ocho billetes vuelven en arco desde el primer término hasta las manos de los dos
      for (let i = 0; i < 8; i++) {
        const b = crea(plato, piezas, 'bv' + (i + 1), 'billete', { ancho: 0.8 });
        const a = i % 2 === 0 ? 'accountant' : 'clerk', lado = a === 'accountant' ? -1 : 1;
        const t0 = T('p185') + i * 0.11, k = rampa(t, t0, t0 + 0.95);
        if (k <= 0 || k >= 1) { b.visible = false; continue; }
        const fin = anclaDe(a, 'manoDer');
        const ini = [lado * 0.8 + (i % 4) * lado * 0.3, 0.3, 9];
        const medio = [lado * (3 + (i % 3)), 5 + (i % 4) * 0.6, 3];
        lleva(b, porCamino([ini, medio, [fin[0], fin[1] + 0.3, fin[2]], fin], suave(t, t0, t0 + 0.95)), { camara, gira: [0, 0, Math.sin(k * 9 + i) * 40], escala: 1 - 0.3 * k });
      }
    },
  },

  // ============ 23 · campus · «Two giants that track every click you make never checked who was really behind the bill.» ============
  {
    plato: 'campus', de: 'p195', luz: AMANECER,
    camara: [
      { pos: [0, 3.6, 7], mira: [0, 6.4, -6.5], focal: 26, empuje: 0.02 },
      { t: 'p198', pos: [-1.8, 4.8, 2.5], mira: [-3.2, 5.2, -5.5], focal: 28, empuje: 0.03, dur: 0.3 },
      { t: 'p200+0.1', pos: [3.4, 4.8, 2.5], mira: [4.8, 5.2, -5.5], focal: 28, empuje: 0.03, dur: 0.3 },
      { t: 'p203', pos: [4.1, 1.6, 5.2], mira: [4.6, 1.3, -1.5], focal: 35, mov: 'suave', dur: 1.0, empuje: 0.03 },
      { t: 'p205', pos: [4.8, 1.6, 3.4], mira: [5.3, 1.35, -1.5], focal: 35, dur: 0.45, empuje: 0.05 },
    ],
    actores: {
      accountant: {
        en: [4.2, 0, -1.9], mira: 'izq', pose: 'abajo', expresion: 'pillo',
        acciones: [
          { t: 'p204', anda: [5.4, 0, -1.75], dur: 0.35 },
          { t: 'p205', expresion: 'sorpresa', mira: 'izq', pose: 'senalar', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-3.4, 5.4, -4.2], t: 'p198', dur: 0.9, n: 5, escala: 1.6 },
      { tipo: 'brillos', en: [3.9, 5.4, -4.2], t: 'p200+0.1', dur: 0.9, n: 5, escala: 1.6 },
      { tipo: 'exclamacion', sobre: 'accountant', t: 'p205+0.1' },
    ],
    alFotograma(_, { t, piezas }) {
      // el cursor gigante cruza ante las dos fachadas y hace clic; las cuatro cámaras giran siguiéndolo
      dePie(piezas.factura_gigante);
      const A = suave(t, 'p195+0.1', 'p198'), B = suave(t, 'p198+0.4', 'p201'), C = suave(t, 'p201+0.2', 'p203+0.1');
      const cx = -6.4 + 2.1 * A + 8.2 * B + 2.6 * C, cy = 2.4 + Math.sin(rampa(t, 'p195', 'p203') * 9) * 0.3, cz = -4.6;
      const cur = piezas.cursor;
      const clic = Math.max(pulso(t, 'p198+0.05', 'p198+0.35'), pulso(t, 'p200', 'p200+0.3'), pulso(t, 'p202', 'p202+0.3'));
      if (cur && t < T('p203') + 0.3) lleva(cur, [cx, cy, cz], { escala: 2.2 * (1 - 0.18 * clic), gira: [0, 0, -4] });
      const mira = t < T('p203') ? [cx, cy + 3.85, cz] : [4.4, 1.4, -1.0];
      for (const id of ['cam1', 'cam2', 'cam3', 'cam4']) {
        const c = piezas[id];
        if (!c) continue;
        const ang = Math.atan2(mira[0] - c.position.x, mira[2] - c.position.z);
        c.userData.partes.cabeza.rotation.y = Math.max(-1.3, Math.min(1.3, ang));
      }
    },
  },

  // ============ 24 · campus · «Turns out the easiest thing to hack at a tech giant» ============
  {
    plato: 'campus', de: 'p211', luz: AMANECER,
    camara: [
      { pos: [-1.2, 2.0, 0.2], mira: [-4.9, 1.8, -5.6], focal: 30, empuje: 0.04 },
      { t: 'p217', pos: [-4.9, 2.0, -2.3], mira: [-5.9, 2.0, -5.7], focal: 32, empuje: 0.06 },
      { t: 'p221', pos: [-1.8, 1.75, -0.2], mira: [-3.3, 1.6, -3.0], focal: 36, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p217', fuerza: 0.9 }],
    actores: {
      accountant: {
        en: [-3.2, 0, -3.0], mira: 'izq', pose: 'cruzados', expresion: 'pensativo',
        acciones: [{ t: 'p217', expresion: 'sospecha' }, { t: 'p221', expresion: 'pillo' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-6, 2.0, -5.9], t: 'p217', dur: 1.2, n: 6, escala: 1.3 },
    ],
    alFotograma(_, { t, piezas }) {
      // el volante de la cámara acorazada gira y los cerrojos hacen clank en «hack»
      const a = piezas.acorazada;
      if (!a) return;
      const v = a.userData.partes.volante;
      if (v) v.rotation.z = -3.4 * suave(t, 'p216', 'p218');
    },
  },

  // ============ 25 · campus · «isn't the code. It's a bill nobody questions.» ============
  {
    plato: 'campus', de: 'p222', luz: AMANECER,
    camara: [
      { pos: [0.5, 1.3, -1.6], mira: [-2.4, 0.85, -5.8], focal: 34, empuje: 0.05 },
      { t: 'p227', pos: [0.4, 1.5, -0.6], mira: [-2.6, 1.0, -5.8], focal: 28, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p229', fuerza: 1.4 }],
    actores: {
      clerk: {
        en: [0.2, 0, -4.4], mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: null,
        acciones: [{ t: 'p225', expresion: 'sorpresa' }, { t: 'p227', pose: 'saludar', expresion: 'contento', bote: true }],
      },
      accountant: {
        en: [1.0, 0, -3.4], mira: 'izq', pose: 'cruzados', expresion: 'neutro',
        acciones: [{ t: 'p227', expresion: 'contento', bote: true }, { t: 'p229', pose: 'celebrar' }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-3.4, 1.2, -6.1], t: 'p227', dur: 1.3, n: 6, escala: 1.4 },
      { tipo: 'destello', en: [-3.4, 1.4, -6.0], t: 'p229', escala: 2.2 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // la puertecita se abre del todo; la factura (dos piernas pequeñas) camina hasta ella y entra
      const pu = piezas.puertecita && piezas.puertecita.userData.partes.hoja;
      if (pu) pu.rotation.y = -((52 + 60 * suave(t, 'p224', 'p227')) * Math.PI) / 180;
      const f = piezas.f1;
      const pie = crea(plato, piezas, 'piernas_f', piernas);
      if (!f) return;
      dePie(f);
      const k = rampa(t, 'p222', 'p228'), ent = rampa(t, 'p228', 'p228+0.35');
      if (ent >= 1) { f.visible = false; pie.visible = false; return; }
      const x = -1.4 + (-3.4 + 1.4) * k, z = -4.0 + (-6.0 + 4.0) * k + (-0.5) * ent;
      const paso = Math.sin((t - T('p222')) * 11) * (k < 1 ? 1 : 0.3);
      const alto = 0.55 + Math.abs(paso) * 0.035;
      lleva(f, [x, alto, z], { camara, gira: [0, 0, paso * 4], escala: [2.2 * (1 - ent), 2.2, 2.2] });
      lleva(pie, [x, 0, z + 0.02], { camara });
      pie.userData.partes.izq.rotation.z = paso * 0.55;
      pie.userData.partes.der.rotation.z = -paso * 0.55;
    },
  },
];
