// acto4 — el mecanismo (planos 15–19, p116–p179): el chip «mira en una tabla», cinco huecos, la bola cae en uno y Intel lo calla.
import { Pieza } from '../motor/src/motor.js';
import { T, rampa, suave, pulso, porCamino } from '../ayudas.js';
import { TABLA, centroCelda } from '../piezas/aula-tabla.js';

// ---- la tabla en el mundo (pizarra en [0.4, 1.6, -3.8]; su cara pintada, en z = -3.7) ----
const TABLA_EN = [0.4, 1.6, -3.8];
const celda = (i, j, z = -3.58) => { const [cx, cy] = centroCelda(i, j); return [TABLA_EN[0] + cx, TABLA_EN[1] + cy, z]; };

// ---- las «flechas» que el chip lanza hacia la tabla (piezas nuevas, creadas desde el plano) ----
const flecha = () => {
  const p = new Pieza('flecha');
  p.caja({ tam: [0.5, 0.07, 0.07], en: [-0.12, 0, 0], centro: true, color: '#ffe98a', emite: '#ffd23f', fuerza: 2.2, sombra: false });
  p.cilindro({ radio: 0.17, radio2: 0, alto: 0.3, lados: 8, gira: [0, 0, -90], en: [0.28, 0, 0], centro: true, color: '#fff2b0', emite: '#ffd23f', fuerza: 2.6, sombra: false });
  return p.fin();
};
const N_FLECHAS = 5;
const DESTINOS = [celda(2, 8), celda(4, 2), celda(4, 5), celda(6, 4), celda(8, 8)];   // casillas con producto (ninguna es un hueco)
const SALE = 0.2, VUELA = 0.75;                                                      // segundos entre flechas y de vuelo
const INICIO = [2.15, 1.8, -1.3], CIMA = [1.0, 3.0, -2.6];

// ---- el camino de la bola sobre la tabla: de arriba a la izquierda, por la segunda fila, hasta caer en el hueco del centro ----
const CAMINO_BOLA = [[-0.8, 2.55, -3.57], [-0.25, 2.3, -3.57], [0.45, 2.22, -3.57], [1.05, 2.0, -3.57], [0.95, 1.62, -3.57], [0.58, 1.4, -3.6]];

export default [
  // ===================== 15 · p116–p124 · «Wait, how does a chip forget how to divide?» =====================
  {
    plato: 'aula', de: 'p116', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: [1.75, 1.1, -1.2], alto: 4.3, apunta: 0, lado: 10, focal: 35, desplaza: [0, 0.04], empuje: 0.05 },
      { t: 'p123', a: 'profesor', alto: 3.4, apunta: 0.5, lado: 8, focal: 35, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      profesor: {
        en: [1.0, 0, -0.9], mira: 'der', pose: 'pensar', expresion: 'pensativo', habla: ['p116', 'p124f'],
        acciones: [
          { t: 'p121', pose: 'rascar', expresion: 'sospecha' },
          { t: 'p124', expresion: 'sorpresa', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'profesor', t: 'p117' },
      { tipo: 'brillos', en: 'chip', desplaza: [0, 0.8, 0.4], t: 'p120', dur: 1.6, n: 5 },
    ],
  },

  // ===================== 16 · p125–p142 · el chip busca en la tabla (flechas) =====================
  {
    plato: 'aula', de: 'p125', luz: 'noche',
    camara: [
      { a: [0.9, 1.4, -2.0], alto: 6.5, apunta: 0, lado: 0, altura: 3, focal: 35, desplaza: [0, 0.05], empuje: 0.03 },
      { t: 'p137', a: [0.4, 1.5, -3.7], alto: 3.7, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.1], empuje: 0.04, dur: 0.4 },
    ],
    actores: {
      profesor: {
        en: [-0.1, 0, -1.4], mira: 'der', pose: 'senalar', expresion: 'neutro',
        acciones: [
          { t: 'p126', expresion: 'contento' },
          { t: 'p134', mira: 'izq', pose: 'senalar', expresion: 'contento', bote: true },
        ],
      },
    },
    efectos: [
      ...Array.from({ length: N_FLECHAS }, (_, i) => ({ tipo: 'onda', en: 'chip', desplaza: [0, 0.8, 0.3], t: `p128+${(i * SALE).toFixed(2)}`, escala: 0.8, color: '#ffe98a' })),
      { tipo: 'brillos', en: 'chip', desplaza: [0, 0.8, 0.4], t: 'p127', dur: 2, n: 6, color: '#ffe98a' },
      ...DESTINOS.map((d, i) => ({ tipo: 'chispas', en: d, t: `p128+${(VUELA * 0.96 + i * SALE).toFixed(2)}`, escala: 0.8, n: 7, color: '#ffe98a', semilla: i + 1 })),
      { tipo: 'brillos', en: [0.4, 1.5, -3.45], t: 'p139', dur: 1.8, n: 7, escala: 1.6, color: '#ffffff' },
    ],
    alFotograma(_, { t, plato, piezas }) {
      // el chip late cada vez que lanza una flecha
      let lat = 0;
      for (let i = 0; i < N_FLECHAS; i++) lat += pulso(t, T('p128') + i * SALE, T('p128') + i * SALE + 0.2);
      if (piezas.chip) piezas.chip.scale.setScalar(2 * (1 + 0.05 * Math.min(1, lat)));
      for (let i = 0; i < N_FLECHAS; i++) {
        const id = 'flecha' + i;
        if (!piezas[id]) { const g = plato.pon([flecha, { id }]); plato.reposo(g, { visible: false }); }
        const f = piezas[id];
        const a = T('p128') + i * SALE, k = rampa(t, a, a + VUELA);
        if (k <= 0 || k >= 1) { f.visible = false; continue; }
        const e = k * k * (3 - 2 * k) * 0.6 + k * 0.4;
        const ruta = [INICIO, CIMA, DESTINOS[i]];
        const p = porCamino(ruta, e), q = porCamino(ruta, Math.min(1, e + 0.03));
        f.visible = true;
        f.position.set(p[0], p[1], p[2]);
        f.rotation.set(0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]));
        f.scale.setScalar(1.5 * (1 - 0.7 * rampa(t, a + VUELA * 0.88, a + VUELA)));
      }
    },
  },

  // ===================== 17 · p143–p153 · cinco casillas en blanco, una a una =====================
  {
    plato: 'aula', de: 'p143', luz: 'noche',
    camara: [
      { a: [0.58, 1.4, -3.7], alto: 3.8, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.1], empuje: 0.03 },
      { t: 'p148', a: [0.58, 1.3, -3.7], alto: 3.5, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.12], mov: 'suave', dur: 0.7, empuje: 0.03 },
      { t: 'p150', a: [-0.05, 1.3, -3.2], alto: 6.4, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.08], dur: 0.45, empuje: 0.03 },
    ],
    actores: {
      profesor: {
        en: [-1.1, 0, -3.0], mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [
          { t: 'p149', expresion: 'sospecha' },
          { t: 'p150', expresion: 'sospecha', cara: [0.7, 0] },
        ],
      },
    },
    efectos: [
      { tipo: 'destello', en: 'hueco0', desplaza: [0, 0, 0.25], t: 'p145', escala: 0.8 },
      { tipo: 'destello', en: 'hueco1', desplaza: [0, 0, 0.25], t: 'p146', escala: 0.5 },
      { tipo: 'destello', en: 'hueco2', desplaza: [0, 0, 0.25], t: 'p147', escala: 0.5 },
      { tipo: 'destello', en: 'hueco3', desplaza: [0, 0, 0.25], t: 'p148', escala: 0.5 },
      { tipo: 'destello', en: 'hueco4', desplaza: [0, 0, 0.25], t: 'p149', escala: 0.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const partes = piezas.tabla.userData.partes;
      ['p145', 'p146', 'p147', 'p148', 'p149'].forEach((p, k) => { partes['halo' + k].visible = t >= T(p); });
    },
  },

  // ===================== 18 · p154–p170 · la bola cae en un hueco y la respuesta sale torcida =====================
  {
    plato: 'aula', de: 'p154', luz: 'noche',
    camara: [
      { a: [-0.1, 2.05, -3.6], alto: 3.0, apunta: 0, lado: -6, focal: 40, desplaza: [0, 0.1] },
      { t: 'p157', a: [0.6, 1.85, -3.6], alto: 2.8, apunta: 0, lado: -6, focal: 40, desplaza: [0, 0.1], mov: 'suave', dur: 1.2 },
      { t: 'p161', a: [0.58, 1.5, -3.6], alto: 2.3, apunta: 0, lado: -4, focal: 40, desplaza: [0, 0.1], mov: 'suave', dur: 0.8 },
      { t: 'p164', a: [-0.05, 1.3, -3.2], alto: 6.4, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.08], dur: 0.4, empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p163', fuerza: 1.1 }],
    actores: {
      profesor: {
        en: [-1.1, 0, -3.0], mira: 'der', pose: 'senalar', expresion: 'sospecha',
        acciones: [
          { t: 'p164', expresion: 'pillo', pose: 'cruzados', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: [0.58, 1.4, -3.5], t: 'p163', escala: 0.7, n: 8, color: '#ffd21f' },
      { tipo: 'exclamacion', en: [0.4, 2.0, -3.4], t: 'p164', escala: 1.6 },
      { tipo: 'estrellas', en: [0.4, 1.4, -3.3], t: 'p165', escala: 2.4, n: 5 },
    ],
    alFotograma(_, { t, piezas }) {
      const bola = piezas.bola, partes = piezas.tabla.userData.partes;
      const k = rampa(t, 'p154', 'p163');
      const hasta = T('p164+0.05');
      if (t < T('p154') || t >= hasta) bola.visible = false;
      else {
        const p = porCamino(CAMINO_BOLA, k);
        const rebote = Math.abs(Math.sin(k * Math.PI * 5)) * 0.09 * (1 - k);
        bola.visible = true;
        bola.position.set(p[0], p[1] + rebote, p[2]);
        bola.rotation.set(0, 0, -k * 22);
        bola.scale.setScalar(1 - 0.4 * rampa(t, T('p163') - 0.1, T('p163') + 0.1));
      }
      partes.halo2.visible = t >= T('p163');
      const r = partes.resultado;
      if (t >= T('p164')) { r.visible = true; r.scale.setScalar(0.4 + 0.6 * suave(t, 'p164', 'p164+0.25') + 0.12 * pulso(t, 'p164', 'p164+0.35')); }
    },
  },

  // ===================== 19 · p171–p179 · Intel guarda el papel y pide silencio =====================
  {
    plato: 'intel', de: 'p171', luz: { base: 'noche', grado: { exposicion: 0.8, saturacion: 1.2, contraste: 1.12 } }, transicion: 'fundido', multitudes: [],
    camara: [
      { a: [-2.5, 1.2, -2.5], alto: 3.1, apunta: 0, lado: -12, focal: 35, empuje: 0.04 },
      { t: 'p177', a: [-2.3, 1.35, -2.4], alto: 2.5, apunta: 0, lado: -10, focal: 35, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      jefe: {
        en: [-2.0, 0, -2.3], mira: 'izq', pose: 'sostener', expresion: 'pillo', objeto: 'pergamino',
        acciones: [
          { t: 'p174', objeto: null, pose: 'frotar', expresion: 'pillo' },
          { t: 'p177', pose: 'llamar', expresion: 'serio', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'jefe', t: 'p177', hasta: 'p179f' },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.archivo.userData.partes.cajon.position.z = 0.4 * (1 - suave(t, 'p175', 'p176+0.15'));
    },
  },
];
