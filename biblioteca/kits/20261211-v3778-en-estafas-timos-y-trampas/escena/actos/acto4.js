// acto4 · el mecanismo · la pizarra del aula · planos 14-19 (p116 → p163)
import '../piezas/acto4-x.js';
import { rampa, suave, pulso, entre, T, lleva, anclaDe } from '../ayudas.js';

const MAESTRO = [-2.3, 0, -2.2];
// centros de las casillas del boleto (pizarra-boleto) en el mundo: boleto en (-1.5, 2.65), casillas ±0.46 / +0.17 / -0.27
const CAS = [[-1.96, 2.82], [-1.5, 2.82], [-1.04, 2.82], [-1.96, 2.38], [-1.5, 2.38], [-1.04, 2.38]];
const ENCENDIDAS = [[0, 'p117'], [2, 'p118'], [4, 'p119']];   // casillas del boleto del plano 14 y 17
const ZB = -3.12;   // delante del boleto

const enciende = (piezas, t, lista) => {
  const pt = piezas.boleto.userData.partes;
  for (const [i, cuando] of lista) pt['halo' + i].visible = t >= T(cuando);
};

export default [
  // ---------------------------------------------------------------- 14 · tres aciertos pagaban cinco dólares (p116 → p122)
  {
    plato: 'pizarra', de: 'p116',
    camara: [
      { pos: [-0.85, 1.95, 0.0], mira: [-0.85, 1.95, -3.4], focal: 21, empuje: 0.03 },
      { t: 'p119', pos: [-0.7, 2.15, 0.0], mira: [-0.7, 2.45, -3.4], focal: 21, mov: 'suave', dur: 1.2, empuje: 0.05, balanceo: -2 },
    ],
    actores: {
      tendero: { en: [-1.3, 0, -2.5], mira: 'der', pose: 'senalar', expresion: 'contento', habla: ['p116', 'p121f'], acciones: [{ t: 'p120', expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [CAS[0][0], CAS[0][1], ZB], t: 'p117', dur: 0.8, escala: 0.7 },
      { tipo: 'brillos', en: [CAS[2][0], CAS[2][1], ZB], t: 'p118', dur: 0.8, escala: 0.7 },
      { tipo: 'brillos', en: [CAS[4][0], CAS[4][1], ZB], t: 'p119', dur: 0.8, escala: 0.7 },
      { tipo: 'monedas', en: [0, 2.9, -3.0], t: 'p120', dur: 1.4, n: 10 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      enciende(piezas, t, ENCENDIDAS);
      piezas.premio5.scale.setScalar(1 + 0.18 * pulso(t, 'p120', 'p121'));
      // el puntero en la mano del Tendero, apuntando hacia el boleto
      lleva(piezas.puntero, anclaDe('tendero', 'manoDer'), { gira: [0, 0, 8], escala: 0.9 });
    },
  },

  // ---------------------------------------------------------------- 15 · el gordo llega a cinco millones sin ganador (p122 → p132)
  {
    plato: 'pizarra', de: 'p122',
    camara: [
      { pos: [-0.1, 2.1, 1.0], mira: [-0.1, 2.1, -3.44], focal: 18, empuje: 0.03 },
      { t: 'p130', pos: [-0.5, 2.0, 0.4], mira: [-0.6, 2.3, -3.4], focal: 24, mov: 'suave', dur: 0.6, empuje: 0.04 },
    ],
    actores: {
      tendero: { en: [-1.1, 0, -1.7], mira: 'der', pose: 'senalar', expresion: 'serio', habla: ['p122', 'p131f'], acciones: [{ t: 'p128', expresion: 'sorpresa' }, { t: 'p130', pose: 'encoger', expresion: 'serio' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'tendero', t: 'p128', dur: 1.0 },
      { tipo: 'brillos', en: [0.1, 4.3, -3.1], t: 'p129', dur: 1.0, escala: 1.0 },
      { tipo: 'interrogacion', en: [2.15, 4.75, -3.0], t: 'p130+0.15', dur: 1.2 },
    ],
    sacudidas: [{ t: 'p130', fuerza: 1.0 }],
    alFotograma(_, { t, plato, piezas }) {
      // X roja de «nadie»: aparece sobre el boleto apagado con un pequeño bote
      let x = plato.piezas.x_nadie;
      if (!x) { x = plato.pon(['acto4_x', { id: 'x_nadie', tam: 1.3 }]); plato.reposo(x, { visible: false }); }
      if (t >= T('p130')) {
        const k = rampa(t, 'p130', 'p130+0.25');
        x.visible = true; x.position.set(-1.5, 2.65, -3.1); x.scale.setScalar(0.4 + 0.6 * k + 0.12 * Math.sin(k * Math.PI));
      }
      // «tope»: el rótulo del bote palpita
      piezas.bote.userData.partes.rotulo.scale.setScalar(1 + 0.06 * Math.sin((t - T('p122')) * 9));
      lleva(piezas.puntero, anclaDe('tendero', 'manoDer'), { gira: [0, 0, 8], escala: 0.9 });
    },
  },

  // ---------------------------------------------------------------- 16 · ese dinero baja a los premios chicos (p132 → p139)
  {
    plato: 'pizarra', de: 'p132',
    camara: [
      { pos: [1.9, 3.5, 0.2], mira: [1.9, 3.4, -3.44], focal: 24, empuje: 0.03 },
      { t: 'p134', pos: [-0.1, 1.5, 3.0], mira: [-0.1, 1.2, -3.44], focal: 22, mov: 'suave', dur: 1.5, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'monedas', en: [2.9, 2.6, -3.0], t: 'p133', dur: 1.2, n: 14 },
      { tipo: 'onda', en: [1.9, 1.15, -3.1], t: 'p136', dur: 0.8 },
      { tipo: 'monedas', en: [1.9, 1.0, -3.0], t: 'p136+0.1', dur: 1.0, n: 10 },
      { tipo: 'onda', en: [-0.1, 1.15, -3.1], t: 'p137+0.2', dur: 0.8 },
      { tipo: 'monedas', en: [-0.1, 1.0, -3.0], t: 'p137+0.3', dur: 1.0, n: 10 },
      { tipo: 'onda', en: [-2.1, 1.15, -3.1], t: 'p138', dur: 0.8 },
      { tipo: 'monedas', en: [-2.1, 1.0, -3.0], t: 'p138+0.1', dur: 1.0, n: 10 },
    ],
    alFotograma(_, { t, piezas }) {
      const b = piezas.bote.userData.partes, c = piezas.cascada.userData.partes;
      b.saco.rotation.z = -1.2 - 0.5 * suave(t, 'p132', 'p133+0.3');
      // la cascada baja por tramos: tronco, colector, bajantes
      c.chorro.visible = t >= T('p133');
      c.chorroH.visible = t >= T('p134');
      c.chorro0.visible = t >= T('p136');
      c.chorro1.visible = t >= T('p137+0.2');
      c.chorro2.visible = t >= T('p138');
      for (const [i, cuando] of [[0, 'p136+0.1'], [1, 'p137+0.3'], [2, 'p138+0.1']]) {
        c['caja' + i].scale.y = 1 + 0.22 * pulso(t, cuando, T(cuando) + 0.35);
      }
    },
  },

  // ---------------------------------------------------------------- 17 · y tres aciertos pagaban cincuenta (p139 → p144)
  {
    plato: 'pizarra', de: 'p139',
    camara: [
      { pos: [-0.2, 2.35, 1.8], mira: [-0.2, 2.4, -3.44], focal: 18, empuje: 0.03 },
      { t: 'p143', pos: [0.0, 2.35, 1.4], mira: [0.0, 2.45, -3.44], focal: 18, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      tendero: { en: [-2.4, 0, -2.3], mira: 'der', pose: 'senalar', expresion: 'contento', habla: ['p139', 'p143f'], acciones: [{ t: 'p143', pose: 'celebrar', expresion: 'risa', salta: 0.25 }] },
    },
    efectos: [
      { tipo: 'destello', en: [1.3, 2.65, -3.0], t: 'p143', escala: 1.2 },
      { tipo: 'brillos', en: [1.3, 2.9, -3.0], t: 'p143', dur: 1.2, escala: 1.4 },
    ],
    sacudidas: [{ t: 'p143', fuerza: 1.6 }],
    alFotograma(_, { t, piezas }) {
      enciende(piezas, t, [[0, 0], [2, 0], [4, 0]]);
      piezas.premio5.userData.partes.tacha.visible = t >= T('p141');
      const k = rampa(t, 'p143', 'p143+0.35');
      if (t >= T('p143')) {
        const p = piezas.premio50; p.visible = true;
        p.scale.setScalar(0.3 + 0.7 * k + 0.25 * Math.sin(k * Math.PI));
        p.userData.partes.brillo.visible = true;
      }
    },
  },

  // ---------------------------------------------------------------- 18 · cada boleto valía más de un dólar; uno es un volado (p144 → p157)
  {
    plato: 'pizarra', de: 'p144', transicion: 'destello',
    camara: [
      { pos: [-0.6, 1.5, 1.4], mira: [-0.6, 2.0, -3.0], focal: 24, empuje: 0.02 },
      // «valía»: se acerca despacio a la moneda y al boleto
      { t: 'p148', pos: [-0.6, 2.0, 0.9], mira: [-0.6, 2.4, -3.0], focal: 24, mov: 'suave', dur: 1.2, empuje: 0.02 },
      // «uno es un volado»: ráfaga a la moneda en el aire, con el Tendero a su lado
      { t: 'p153', pos: [-0.55, 2.6, 1.0], mira: [-0.55, 2.6, -2.6], focal: 24, empuje: 0.02 },
    ],
    actores: {
      tendero: { en: [-1.1, 0, -1.6], mira: 'der', pose: 'senalar', expresion: 'pensativo', habla: ['p144', 'p156f'], acciones: [{ t: 'p148', expresion: 'sorpresa' }, { t: 'p153', expresion: 'pensativo' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.5, 3.4, -3.0], t: 'p147', dur: 0.8, escala: 0.7 },
      { tipo: 'brillos', en: [0.1, 2.5, -2.4], t: 'p148', dur: 1.1, escala: 1.4 },
      { tipo: 'monedas', en: [0.1, 1.6, -2.4], t: 'p148+0.1', dur: 1.2, n: 12 },
      { tipo: 'estrellas', en: [0.1, 3.6, -2.4], t: 'p153', dur: 0.9, escala: 0.8 },
      { tipo: 'interrogacion', en: [0.9, 4.2, -2.4], t: 'p154', dur: 1.5 },
    ],
    sacudidas: [{ t: 'p148', fuerza: 0.6 }],
    alFotograma(_, { t, plato, piezas }) {
      const cart = (id, texto, ancho, alto) => {
        let c = plato.piezas[id];
        if (!c) { c = plato.pon(['acto4_cartel', { id, texto, ancho, alto }]); plato.reposo(c, { visible: false }); }
        return c;
      };
      // «$1» sobre el boleto en «boleto»; en «más de un dólar» pasa a «> $1» y el boleto crece
      const a = cart('cartel_1', '$1', 1.0, 0.56), b = cart('cartel_mas', '> $1', 1.5, 0.84);
      if (t >= T('p147') && t < T('p149')) { const k = rampa(t, 'p147', 'p147+0.25'); a.visible = true; a.position.set(-1.5, 3.55, -3.0); a.scale.setScalar(0.3 + 0.7 * k + 0.2 * Math.sin(k * Math.PI)); }
      if (t >= T('p149')) { const k = rampa(t, 'p149', 'p149+0.3'); b.visible = true; b.position.set(-1.1, 3.75, -3.0); b.scale.setScalar(0.3 + 0.7 * k + 0.25 * Math.sin(k * Math.PI)); }
      piezas.boleto.scale.setScalar(1 + 0.16 * suave(t, 'p149', 'p150+0.3'));

      // la moneda aparece en «valía» (con el «$» de cara) y, desde «uno», se lanza al aire: volado con varias vueltas
      const m = piezas.moneda, d = m.userData.partes.disco;
      if (t >= T('p148')) {
        m.visible = true;
        const kin = rampa(t, 'p148', 'p148+0.3');
        let y = 2.35 + 0.05 * Math.sin((t - T('p148')) * 5), giro = 0;
        if (t >= T('p153')) {
          const k = rampa(t, 'p153', 'p157');
          y = 2.35 + 1.15 * Math.sin(k * Math.PI);
          giro = k * Math.PI * 2 * 3;
        }
        m.position.set(0.0, y, -2.6);
        m.scale.setScalar((0.3 + 0.7 * kin + 0.25 * Math.sin(kin * Math.PI)) * (1 + 0.12 * pulso(t, 'p149', 'p150')));
        d.rotation.x = giro;
      }
      lleva(piezas.puntero, anclaDe('tendero', 'manoDer'), { gira: [0, 0, 8], escala: 0.9 });
    },
  },

  // ---------------------------------------------------------------- 19 · pero cien mil son una moneda cargada (p157 → p163f)
  {
    plato: 'pizarra', de: 'p157',
    camara: [
      // sigue en el encuadre de la moneda: ahora cae la cargada, con su lastre
      { pos: [-0.55, 2.6, 1.0], mira: [-0.55, 2.6, -2.6], focal: 24, empuje: 0.02 },
      // «cien mil»: ráfaga atrás para ver la montaña entera con su placa
      { t: 'p158', pos: [-0.3, 1.95, 1.8], mira: [-0.3, 0.65, -1.9], focal: 24, empuje: 0.03 },
    ],
    actores: {
      tendero: { en: [-1.1, 0, -1.6], mira: 'der', pose: 'senalar', expresion: 'neutro', habla: ['p157', 'p163f'], acciones: [{ t: 'p158', expresion: 'sorpresa' }, { t: 'p162', pose: 'celebrar', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'chispas', en: [0.0, 2.7, -2.4], t: 'p157+0.2', dur: 0.6 },
      { tipo: 'monedas', en: [0, 0.6, -1.9], t: 'p158+0.2', dur: 1.2, n: 16 },
      { tipo: 'chispas', en: [0.0, 2.6, -2.4], t: 'p161', dur: 0.8 },
      { tipo: 'brillos', en: [0.0, 2.6, -2.4], t: 'p161', dur: 1.0, escala: 1.2 },
      { tipo: 'brillos', en: [0.0, 3.2, -2.9], t: 'p162', dur: 1.4, escala: 1.8 },
    ],
    sacudidas: [{ t: 'p158+0.3', fuerza: 0.7 }, { t: 'p162', fuerza: 0.5 }],
    alFotograma(_, { t, piezas }) {
      const m = piezas.moneda_cargada, d = m.userData.partes.disco;
      m.visible = true;
      // cae desde arriba girando y, pase lo que pase, queda de CARA: dos vueltas enteras, con el lastre abajo
      const k = rampa(t, 'p157', 'p161');
      const ca = k * k;
      m.position.set(0.0, 2.1 + 1.1 * (1 - ca) + 0.15 * pulso(t, 'p161', 'p161+0.4'), -2.6);
      d.rotation.x = Math.PI * 2 * 2 * (1 - (1 - k) * (1 - k));
      m.userData.partes.lastre.scale.setScalar(1 + 0.3 * pulso(t, 'p161', 'p161+0.5'));
      // la montaña de «cien mil» crece en «cien mil»
      const l = piezas.lluvia.userData.partes;
      if (t >= T('p158')) {
        l.monton.visible = true;
        const g = suave(t, 'p158', 'p159+0.3');
        l.monton.scale.set(0.6 + 0.4 * g, g, 0.6 + 0.4 * g);
      }
      // lluvia de caras desde «una moneda»: tres capas que bajan a distinta velocidad
      ['caras0', 'caras1', 'caras2'].forEach((n, i) => {
        const ini = T('p161') + i * 0.2;
        if (t < ini) return;
        l[n].visible = true;
        const kk = Math.min(1, (t - ini) / 0.8);
        l[n].position.y = 4.2 * (1 - kk);
      });
      lleva(piezas.puntero, anclaDe('tendero', 'manoDer'), { gira: [0, 0, 8], escala: 0.9 });
    },
  },
];
