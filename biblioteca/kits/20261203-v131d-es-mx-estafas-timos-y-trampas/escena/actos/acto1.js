// Acto 1 · planos 1 a 6 (p0–p50): el gancho, la caja, el truco del reloj, el banco y el doble fondo.
import { T, rampa, suave, limita, anclaDe, lleva, esconde, porCamino } from '../ayudas.js';

const CAJA = [0.25, 0.75, -0.72];          // origen de la pieza `caja` en la oficina
const RANURA = [0.25, 0.92, -0.43];        // salida de billetes (marca `ranura`)
const ENTRADA = [0.1, 1.33, -0.72];        // ranura de entrada, arriba de la tapa

// Un billete de atrezo creado desde el plano la primera vez que hace falta (oculto en reposo: solo lo saca este acto).
function billete(plato, id, ancho = 0.3) {
  if (!plato.piezas[id]) {
    const g = plato.pon(['billete', { id, ancho }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}

// azar fijo por índice
const R = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };

// Un billete que sale escupido por la ranura en t0: se desliza fuera (plano, como de una impresora) y sale volando
// hacia arriba y hacia la cámara, dando vueltas. Devuelve false si en t no está en el aire.
function escupe(pieza, t, t0, i, { camara, vida = 1.5, fuerza = 1, derecha = false } = {}) {
  const s = t - t0, D = 0.18, H = 0.26 * 0.44;
  if (s < 0 || s > vida) { esconde(pieza); return false; }
  if (s < D) {
    const k = s / D;
    lleva(pieza, [RANURA[0], RANURA[1] - 0.01, RANURA[2] - H + k * (H + 0.03)], { gira: [90, 0, 0] });
    return true;
  }
  const u = s - D;
  const vx = (R(i, 1) - (derecha ? 0.25 : 0.72)) * 1.5 * fuerza, vy = (1.8 + R(i, 2) * 0.8) * fuerza, vz = (0.35 + R(i, 3) * 0.5) * fuerza;
  const p = [RANURA[0] + vx * u, RANURA[1] + vy * u - 2.2 * u * u, RANURA[2] + 0.03 + vz * u];
  lleva(pieza, p, { camara, gira: [90 - u * (260 + R(i, 4) * 200), (R(i, 5) - 0.5) * 60, Math.sin(u * 7 + i) * 40] });
  return true;
}

export default [
  // 1 · p0–p11 · «He sold a Texas sheriff a wooden box that prints hundred-dollar bills.»
  {
    plato: 'oficina', de: 0,
    camara: [
      { a: [0.42, 1.05, -0.55], apunta: 0, alto: 4.3, altura: 6, focal: 35, empuje: 0.03 },
      { t: 'p8', a: [0.5, 1.15, -0.7], apunta: 0, alto: 2.5, lado: 4, altura: 8, focal: 35, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      sheriff: { en: [1.2, 0, -1.05], mira: 'izq', pose: 'abajo', expresion: 'codicia', cara: [0.5, -0.3],
        acciones: [
          { t: 'p5', bote: true },
          { t: 'p11', expresion: 'sorpresa', pose: 'arriba', cara: [0.2, 0.3] },
        ] },
      conde: { en: [-0.3, 0, -0.25], mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p7', expresion: 'orgulloso' }, { t: 'p12', expresion: 'pillo', pose: 'frotar' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.25, 1.15, -0.4], t: 0, dur: 3.4, n: 6 },
      { tipo: 'billetes', en: [0.4, 1.0, -0.3], t: 0, n: 10, escala: 0.7 },
      { tipo: 'billetes', en: [0.4, 1.0, -0.3], t: 'p11', n: 14, escala: 0.8 },
      { tipo: 'brillos', en: [0.25, 1.4, -0.4], t: 'p11', n: 8, escala: 1.3 },
    ],
    alFotograma(_, { t, plato, camara }) {
      // un chorro de billetes desde antes del primer fotograma; en p9 («prints») se acelera
      const lanza = [];
      for (let x = -0.5; x < T('p11'); x += 0.17) lanza.push(x);
      for (let x = T('p11'); x < T('p15'); x += 0.13) lanza.push(x);
      const N = 18;
      lanza.forEach((t0, j) => { if (t - t0 >= 0 && t - t0 <= 1.5) escupe(billete(plato, 'a1_vuela' + (j % N), 0.3), t, t0, j, { camara, derecha: true }); });
    },
  },

  // 2 · p12–p23 · «You see, it's a mahogany chest with two slots and fake levers.»
  {
    plato: 'oficina', de: 'p15', transicion: 'barrido',
    camara: [
      { a: [0.03, 1.12, -0.5], apunta: 0, alto: 2.25, lado: 14, altura: 12, focal: 40, empuje: 0.05 },
      { t: 'p21', a: [0.25, 1.02, -0.6], apunta: 0, alto: 0.95, lado: 20, altura: 14, focal: 50, dur: 0.3, empuje: 0.05 },
      { t: 'p23', a: [0.47, 1.45, -0.72], apunta: 0, alto: 0.8, lado: 22, altura: 18, focal: 50, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      conde: { en: [-0.36, 0, -0.05], mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p18', bote: true }, { t: 'p24', expresion: 'pillo' }] },
      sheriff: { en: [0.95, 0, -1.3], mira: 'izq', expresion: 'codicia', cara: [0.5, -0.3] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.25, 1.05, -0.4], t: 'p21', n: 5 },
      { tipo: 'chispas', en: [0.47, 1.62, -0.72], t: 'p24', n: 8, escala: 0.6 },
    ],
    alFotograma(_, { t, piezas }) {
      const P = piezas.caja.userData.partes;
      // se mueven solas, despacio al principio y a golpes desde p21 («and fake levers»)
      const fuerte = rampa(t, 'p23', 'p23+0.25');
      for (let i = 0; i < 3; i++) {
        const lento = Math.sin(t * 2.2 + i * 2.1) * 0.18;
        const golpe = Math.sign(Math.sin(t * 7 + i * 1.7)) * 0.5;
        P['palanca' + i].rotation.z = lento * (1 - fuerte) + golpe * fuerte;
      }
      P.manivela.rotation.x = t * 3;
    },
  },

  // 3 · p24–p31 · «Feed in one real hundred, wait six hours,»
  {
    plato: 'oficina', de: 'p26',
    camara: [
      { a: [0.18, 1.15, -0.75], apunta: 0, alto: 3.2, altura: 10, focal: 35, empuje: 0.03 },
      { t: 'p30', a: [-0.05, 2.45, -3], apunta: 0, alto: 1.15, altura: 2, focal: 40, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      conde: { en: [-0.4, 0, -0.15], mira: 'der', pose: 'sostener', objeto: 'billete', expresion: 'pillo',
        acciones: [
          { t: 'p26', pose: 'ofrecer', objeto: null },
          { t: 'p29', pose: 'jarras', expresion: 'orgulloso' },
        ] },
      sheriff: { en: [1.0, 0, -1.25], mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
        acciones: [{ t: 'p31', expresion: 'sospecha', cara: [-0.3, 0.6] }, { t: 'p32', bote: true }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'sheriff', t: 'p28', dur: 1.2 },
      { tipo: 'velocidad', en: [-0.05, 2.5, -2.9], t: 'p30', hasta: 'p33', escala: 0.6 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // el billete de la mano entra por la ranura de arriba (p25 → p26f)
      const b = billete(plato, 'a1_entra', 0.3);
      if (t >= T('p26') && t < T('p28')) {
        const k = suave(t, 'p26', 'p27f');
        const mano = anclaDe('conde', 'manoDer');
        const sobre = [ENTRADA[0], ENTRADA[1] + 0.02, ENTRADA[2]];
        const baja = limita((k - 0.6) / 0.4);
        const p = k < 0.6
          ? mano.map((v, i) => v + (sobre[i] - v) * (k / 0.6))
          : [sobre[0], sobre[1] - baja * 0.16, sobre[2]];
        lleva(b, p, { camara, gira: [0, 0, 0] });
      } else esconde(b);
      // el reloj: seis horas en lo que dura «wait six hours»
      const P = piezas.reloj.userData.partes;
      const h = 10.17 + 6 * suave(t, 'p30', 'p33') + (t - T('p26')) / 3600;
      P.horaria.rotation.z = -((h % 12) / 12) * Math.PI * 2;
      P.minutero.rotation.z = -(h % 1) * Math.PI * 2;
    },
  },

  // 4 · p32–p35 · «and out slide two.»
  {
    plato: 'oficina', de: 'p33',
    camara: [
      { a: RANURA, apunta: 0, alto: 0.95, altura: -6, focal: 45, empuje: 0.05 },
      { t: 'p36', a: [0.32, 1.0, -0.8], apunta: 0, alto: 2.75, altura: 5, focal: 40, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      sheriff: { en: [1.02, 0, -1.22], mira: 'izq', pose: 'abajo', expresion: 'codicia', inclinacion: 10,
        acciones: [{ t: 'p35', expresion: 'sorpresa', pose: 'arriba', inclinacion: 0, salta: 0.25 }] },
      conde: { en: [-0.3, 0, -0.12], mira: 'der', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p36', expresion: 'guino', cara: [-0.2, 0] }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'sheriff', t: 'p35' },
      { tipo: 'brillos', en: [0.25, 1.2, -0.3], t: 'p36', n: 6 },
    ],
    alFotograma(_, { t, plato, camara }) {
      // dos billetes grandes: se deslizan fuera y saltan a quedarse a la vista, uno a cada lado
      const sale = (id, t0, lado) => {
        const b = billete(plato, id, 0.42), H = 0.42 * 0.44, s = t - T(t0);
        if (s < 0) { esconde(b); return; }
        const k1 = limita(s / 0.25);
        if (s < 0.25) { lleva(b, [RANURA[0], RANURA[1] - 0.01, RANURA[2] - H + k1 * (H + 0.05)], { gira: [90, 0, 0] }); return; }
        const k2 = suave(s, 0.25, 0.6);
        const destino = [RANURA[0] + lado * 0.27, 1.3 + Math.sin((s - 0.6) * 4) * 0.02 * k2, -0.25];
        const desde = [RANURA[0], RANURA[1], RANURA[2] + 0.05];
        const p = desde.map((v, i) => v + (destino[i] - v) * k2);
        p[1] += Math.sin(k2 * Math.PI) * 0.2;
        lleva(b, p, { camara, gira: [90 * (1 - k2), 0, lado * 12 * k2 + Math.sin(s * 5) * 4 * k2] });
      };
      sale('a1_dos0', 'p34', -1);
      sale('a1_dos1', 'p35+0.12', 1);
    },
  },

  // 5 · p36–p41 · «The bank swears both are real.»
  {
    plato: 'banco', de: 'p37', transicion: 'barrido',
    camara: [
      { a: [0.22, 1.2, -0.1], apunta: 0, alto: 2.1, lado: -6, altura: 3, focal: 50, empuje: 0.04 },
      { t: 'p42', a: [0.2, 1.22, -0.1], apunta: 0, alto: 1.95, lado: -6, altura: 3, focal: 50, dur: 0.25, empuje: 0.06 },
    ],
    actores: {
      cajero: { en: [0, 0.18, -0.55], mira: 'der', pose: 'pensar', objeto: 'lupa', expresion: 'pensativo', cara: [0.4, -0.5],
        acciones: [
          { t: 'p39', mira: 'izq', cara: [0.4, -0.5] },
          { t: 'p42', expresion: 'contento', pose: 'celebrar', cara: [0, 0], bote: true },
        ] },
      sheriff: { en: [0.64, 0, 0.35], mira: 'izq', pose: 'frotar', expresion: 'codicia', cara: [0.5, -0.3],
        acciones: [{ t: 'p42', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 1.15, 0.2], t: 'p42', n: 8, escala: 0.8 },
    ],
    alFotograma(_, { plato, camara }) {
      lleva(billete(plato, 'a1_banco0', 0.22), [-0.14, 1.07, 0.16], { camara, gira: [-10, 0, -6] });
      lleva(billete(plato, 'a1_banco1', 0.22), [0.12, 1.07, 0.2], { camara, gira: [-10, 0, 6] });
    },
  },

  // 6 · p42–p50 · «Of course: the Count hid the second one inside.»  (flashback de noche)
  {
    plato: 'oficina', de: 'p45', transicion: 'fundido',
    luz: { base: 'noche', sol: { az: 96, el: 30, color: [0.42, 0.58, 1.0], fuerza: 1.3, luna: true },
      ambiente: { cielo: [0.12, 0.2, 0.86], suelo: [0.1, 0.12, 0.56] }, tarjeta: { dir: 0.6, amb: 3.0 }, puntuales: 0.5,
      grado: { exposicion: 1.15, saturacion: 1.12, contraste: 1.06, vineta: 0.35, resplandor: 0.9 } },
    camara: [
      { a: [-0.05, 1.12, -0.6], apunta: 0, alto: 2.5, lado: -15, altura: 42, focal: 40, empuje: 0.04 },
      { t: 'p48', a: [-0.12, 1.2, -0.55], apunta: 0, alto: 2.1, lado: -15, altura: 36, focal: 40, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      conde: { en: [-0.62, 0, -0.12], mira: 'der', pose: 'ofrecer', expresion: 'pillo', cara: [0.6, -0.5],
        acciones: [
          { t: 'p48', expresion: 'guino', cara: [0, 0], bote: true },
          { t: 'p50', pose: 'frotar', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.25, 0.95, -0.72], t: 'p48', n: 7 },
    ],
    alFotograma(_, { t, piezas }) {
      const P = piezas.caja.userData.partes;
      // la tapa abierta; se cierra de golpe en «inside»
      P.tapa.rotation.x = -1.25 * (1 - suave(t, 'p51', 'p51+0.2'));
      // el billete del doble fondo: de la mano del Conde a su escondite (p43 → p46)
      const k = suave(t, 'p45', 'p49');
      const mano = anclaDe('conde', 'manoDer');
      const reposo = [0, 0.05 + 0.05 + 0.085, 0];
      const enMano = [mano[0] - CAJA[0], mano[1] - CAJA[1], mano[2] - CAJA[2]];
      const b = P.billete;
      b.visible = true;
      b.position.set(...porCamino([enMano, [-0.05, 0.72, 0.2], [0, 0.55, 0], reposo], k));
      b.rotation.z = (1 - k) * 0.5;
    },
  },
];
