// acto1 — planos 1 a 8 (p0–p79): el gancho, la situación y la burla (taller + estudio).
// Convención de pelotas: naranja limpia = ligera, azul = pintada. El protagonista es `presentador` (magenta).
import { T, rampa, suave, entre, lleva, esconde, anclaDe, porCamino } from '../ayudas.js';
import { posBola } from '../piezas/taller-bandeja-pelotas.js';

const B1 = [-0.4, 0.78, -2.2], B2 = [0.8, 0.78, -2.2];
const TINTA_AZUL = '#4f86d6';

// Crea una pieza desde un plano la primera vez que hace falta (queda oculta en reposo; el plano que la usa la muestra).
function unaVez(plato, piezas, id, spec) {
  if (!piezas[id]) { const g = plato.pon([spec[0], { ...spec[1], id }]); plato.reposo(g, { visible: false }); return { g, nueva: true }; }
  return { g: piezas[id], nueva: false };
}

// Lleva la jeringa para que la punta de la aguja quede en `objetivo` (la aguja apunta a +X con la inclinación rz).
function jeringaA(jer, THREE, objetivo, rz = -12) {
  lleva(jer, [0, 0, 0], { gira: [0, 0, rz] });
  jer.updateMatrixWorld(true);
  const p = jer.localToWorld(new THREE.Vector3(0.4, 0, 0));
  jer.position.set(objetivo[0] - p.x, objetivo[1] - p.y, objetivo[2] - p.z);
}

// ------- plano 1: la mesa con la bandeja limpia; el pintor pincha una pelota con la jeringa (p0–p9)
const BOLA1 = posBola(3, 1, B2);            // la pelota que pincha
const PUNTA1 = [BOLA1[0] - 0.04, BOLA1[1] + 0.02, BOLA1[2] + 0.04];

// ------- plano 4: la jeringa inyecta la pelota grande de la mesa (la pelota de prueba, 14 cm)
const BOLA4 = [-0.15, 0.92, -2.15];

export default [
  // 1 · p0–p9 · «Un presentador de televisión mandó preparar treinta pelotas de ping-pong»
  {
    plato: 'taller', de: 0,
    camara: [
      { a: [0.5, 1.2, -2.0], alto: 2.9, apunta: 0.5, lado: 6, altura: 6, focal: 38, empuje: 0.06 },
      { t: 'p3', a: ['pintor', 'presentador'], alto: 3.7, apunta: 0.5, lado: 0, altura: 5, focal: 35, dur: 0.5, empuje: 0.05 },
      { t: 'p6', a: [0.6, 1.05, -2.2], alto: 2.2, apunta: 0, lado: 0, altura: 10, focal: 40, dur: 0.9, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      pintor: { en: [0.12, 0, -1.55], mira: 'der', pose: 'sostener', expresion: 'pillo', mano: 'der',
        acciones: [{ t: 'p5', expresion: 'pensativo' }, { t: 'p7', expresion: 'pillo', bote: true }] },
      presentador: { en: [1.65, 0, -1.3], mira: 'izq', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p4', expresion: 'orgulloso' }, { t: 'p7', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'brillos', en: BOLA1, t: 'p7', dur: 1.2, escala: 1 },
    ],
    alFotograma(tl, { t, piezas, camara, THREE }) {
      esconde(piezas.bandeja_pintada);
      const jer = piezas.jeringa;
      const k = suave(t, 'p0', 'p7');
      const tip = [PUNTA1[0] - 0.4 * (1 - k), PUNTA1[1] + 0.22 * (1 - k), PUNTA1[2] + 0.12 * (1 - k)];
      jeringaA(jer, THREE, tip);
      // la gota azul se forma en la punta tras el pinchazo y cae
      const g = jer.userData.partes.gota;
      const kg = rampa(t, 'p7+0.15', 'p9+0.2');
      if (kg > 0) { g.visible = true; g.position.y = -0.012 - 0.22 * kg * kg; g.scale.setScalar(1 - 0.3 * kg); }
      const em = jer.userData.partes;
      const kp = 1 - 0.35 * suave(t, 'p7', 'p8');
      em.embolo.position.x = 0.26 * (1 - kp); em.liquido.scale.x = kp;
    },
  },

  // 2 · p10–p16 · «y la lotería dejó de ser azar»
  {
    plato: 'estudio', de: 'p10', transicion: 'destello',
    camara: [
      { a: 'maquina', alto: 7.0, apunta: 0.5, lado: 0, altura: 8, focal: 35, empuje: 0.04 },
      { t: 'p13', a: [0, 1.75, -3.0], alto: 2.4, apunta: 0, lado: 0, altura: 6, focal: 40, foco: [0, 1.62, -3.0], dur: 0.4 },
    ],
    actores: {
      presentador: { en: [-0.55, 0, -0.4], mira: 'der', pose: 'saludar', expresion: 'contento',
        acciones: [{ t: 'p13', expresion: 'pillo', pose: 'jarras' }] },
    },
    efectos: [
      { tipo: 'brillos', en: 'bombo1', t: 'p13', dur: 1.4, escala: 1.4 },
    ],
  },

  // 3 · p17–p25 · «Presentaba el sorteo diario de la lotería de Pensilvania»
  {
    plato: 'estudio', de: 'p17',
    camara: [
      { pos: [0.3, 2.0, 6.2], mira: [-0.4, 2.1, -3.5], focal: 28, empuje: 0.03 },
      { t: 'p21', a: 'presentador', alto: 3.4, apunta: 0.62, lado: 0, altura: 3, focal: 35, dur: 0.4 },
    ],
    actores: {
      presentador: { en: [-1.0, 0, 0.1], mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: ['p17', 'p25f'],
        acciones: [{ t: 'p21', pose: 'ofrecer', expresion: 'contento' }, { t: 'p25', expresion: 'guino' }] },
    },
  },

  // 4 · p26–p33 · «Un compañero, con una jeringa, pintó por dentro»
  {
    plato: 'taller', de: 'p26',
    camara: [
      { a: [-0.5, 1.0, -2.1], alto: 1.65, apunta: 0, lado: 10, altura: 14, focal: 50, empuje: 0.03 },
      { t: 'p30', a: [-0.6, 1.2, -2.0], alto: 2.3, apunta: 0, lado: 0, altura: 4, focal: 45, dur: 0.35 },
    ],
    actores: {
      pintor: { en: [-0.95, 0, -1.55], mira: 'der', pose: 'sostener', expresion: 'pensativo', mano: 'der',
        acciones: [{ t: 'p31', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'salpicadura', en: [BOLA4[0] - 0.12, BOLA4[1] + 0.08, BOLA4[2] + 0.1], t: 'p31', color: TINTA_AZUL, escala: 1.1 },
    ],
    alFotograma(tl, { t, plato, piezas, THREE }) {
      esconde(piezas.bandeja_pintada); esconde(piezas.bandeja_limpia);
      const bola = piezas.pelota_prueba;
      const { g: azul, nueva } = unaVez(plato, piezas, 'pelota_azul', ['pelota', { en: [0, 0, 0], radio: 0.14, n: 7, pintada: true }]);
      const pasada = t >= T('p31');
      bola.position.set(...BOLA4); azul.position.set(...BOLA4);
      bola.visible = !pasada; azul.visible = pasada;
      const jer = piezas.jeringa;
      const k = suave(t, 'p26', 'p27');
      jeringaA(jer, THREE, [BOLA4[0] - 0.14 + 0.03 - 0.15 * (1 - k), BOLA4[1] + 0.03 + 0.06 * (1 - k), BOLA4[2] + 0.05]);
      const kp = 1 - 0.5 * suave(t, 'p28', 'p31');
      jer.userData.partes.embolo.position.x = 0.26 * (1 - kp); jer.userData.partes.liquido.scale.x = kp;
    },
  },

  // 5 · p34–p43 · «todas las pelotas, menos las del cuatro y el seis»
  {
    plato: 'taller', de: 'p34',
    camara: [
      { a: [-0.5, 1.0, -2.2], alto: 3.4, apunta: 0, lado: 0, altura: 10, focal: 40, empuje: 0.04 },
      { t: 'p40', a: posBola(4, 1, B1), alto: 0.62, apunta: 0, lado: 0, altura: 10, focal: 50, dur: 0.35 },
      { t: 'p43', a: posBola(6, 1, B1), alto: 0.62, apunta: 0, lado: 0, altura: 10, focal: 50, dur: 0.3 },
    ],
    actores: {
      pintor: { en: [-0.95, 0, -1.75], mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p40', expresion: 'contento' }, { t: 'p43', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'brillos', en: posBola(4, 1, B1), t: 'p40', dur: 1.0, escala: 0.8 },
      { tipo: 'brillos', en: posBola(6, 1, B1), t: 'p43', dur: 1.0, escala: 0.8 },
    ],
    alFotograma(tl, { piezas }) {
      esconde(piezas.bandeja_limpia); esconde(piezas.jeringa);
    },
  },

  // 6 · p44–p55 · «Las pesadas se quedaban abajo; solo el cuatro y el seis subían»
  {
    plato: 'estudio', de: 'p44',
    camara: [
      { a: [0, 1.3, -3.0], alto: 2.4, apunta: 0, lado: 0, altura: 4, focal: 40, foco: [0, 1.62, -3.0], empuje: 0.03 },
      { t: 'p51', a: [0, 2.3, -3.0], alto: 2.4, apunta: 0, lado: 0, altura: 3, focal: 40, foco: [0, 2.6, -3.0], dur: 1.1, mov: 'suave' },
    ],
    actores: {
      presentador: { en: [0.7, 0, -4.6], mira: 'izq', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p55', pose: 'celebrar', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 2.98, -3.0], t: 'p55', dur: 1.0, escala: 1 },
    ],
    alFotograma(tl, { t, plato, piezas, THREE }) {
      esconde(piezas.maquina);
      const { g: mq, nueva } = unaVez(plato, piezas, 'maquina_pintada', ['estudio_sorteo_maquina', { en: 'maquina', pintadas: true, luz: false }]);
      if (nueva) { mq.visible = true; plato.animar(t); }
      mq.visible = true;
      const P = mq.userData.partes, S = mq.userData.sitios;
      const sube = (b, a, z, abajo = 0) => {
        const k = rampa(t, a, z);
        if (k <= 0) return;
        const p0 = P[b].position.toArray();
        const entrada = S.tubo[1], boca = [S.boca[1][0], S.boca[1][1] + 0.02 - abajo, S.boca[1][2]];
        // sale del remolino, entra por el tubo y llega a la boca
        const q = porCamino([p0, [entrada[0], entrada[1] - 0.15, entrada[2]], entrada, boca], suave(t, a, z));
        P[b].position.set(q[0], q[1], q[2]);
      };
      sube('b1_4', 'p51', 'p53+0.2');
      sube('b1_6', 'p54', 'p55+0.25', 0.27);
    },
  },

  // 7 · p56–p67 · «Su socio se rio: «¿Pelotas con pintura? ¿Ese es todo tu plan?»»
  {
    plato: 'taller', de: 'p56',
    camara: [
      { a: 'socio', plano: 'medio', lado: 0, altura: 4, focal: 45, empuje: 0.05 },
      { t: 'p63', a: 'presentador', plano: 'medio', lado: 0, altura: 4, focal: 45, dur: 0.3 },
    ],
    sacudidas: [{ t: 'p57', fuerza: 0.6 }],
    actores: {
      socio: { en: 'socio', mira: 'izq', pose: 'jarras', expresion: 'risa', habla: ['p60', 'p67f'],
        acciones: [{ t: 'p58', bote: true }, { t: 'p60', pose: 'senalar', bote: true }, { t: 'p63', bote: true }] },
      presentador: { en: 'presentador', mira: 'der', pose: 'jarras', expresion: 'neutro',
        acciones: [{ t: 'p63', expresion: 'serio' }, { t: 'p65', pose: 'cruzados' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'socio', t: 'p60', dur: 1.2 },
      { tipo: 'sudor', sobre: 'presentador', t: 'p65', hasta: 'p67f', escala: 1.6 },
    ],
  },

  // 8 · p68–p79 · «Él contestó: «Es una lotería, no una bóveda. Yo tengo una llave.»»
  {
    plato: 'taller', de: 'p68',
    camara: [
      { a: 'presentador', plano: 'medio', lado: 0, altura: 4, focal: 45, empuje: 0.05 },
      { t: 'p77', a: [2.1, 1.05, -1.0], alto: 1.3, apunta: 0, lado: 0, altura: 4, focal: 50, dur: 0.35 },
    ],
    actores: {
      presentador: { en: 'presentador', mira: 'der', pose: 'sostener', expresion: 'pillo', objeto: 'llave', mano: 'der', habla: ['p70', 'p79f'],
        acciones: [{ t: 'p73', expresion: 'guino' }, { t: 'p76', expresion: 'pillo', pose: 'ofrecer' }, { t: 'p79', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'presentador', ancla: 'manoDer', t: 'p79', dur: 1.2 },
    ],
  },
];
