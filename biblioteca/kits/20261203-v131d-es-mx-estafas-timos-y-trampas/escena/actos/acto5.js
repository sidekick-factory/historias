// acto5 · planos 21–23 (p183–p209f): el niño de las galletas al que su hermano le roba por detrás y que no puede chivarse
// a mamá; y el remate: el sheriff gasta su «devolución» en el banco y el Servicio Secreto lo detiene. Ver ../../planos.md.
import { T, rampa, suave, anclaDe, lleva, esconde } from '../ayudas.js';

const RAD = Math.PI / 180;

// La galleta que pasa de la mano del niño a la del hermano (plano 21): se crea la primera vez, oculta en reposo.
function galleta(plato) {
  if (!plato.piezas.acto5_galleta) {
    const p = plato.pon(['cocina-galleta', { id: 'acto5_galleta', radio: 0.075 }]);
    plato.reposo(plato.piezas.acto5_galleta || p, { visible: false });
  }
  return plato.piezas.acto5_galleta;
}
// La mano de un actor que queda hacia un lado de la pantalla (no depende de cómo nombre el motor cada mano).
function manoHacia(actor, lado) {
  const a = anclaDe(actor, 'manoIzq'), b = anclaDe(actor, 'manoDer');
  return (lado === 'izq') === (a[0] < b[0]) ? a : b;
}
const mezcla = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

export default [
  // ---- 21 · «Like getting tricked while stealing cookies: you can't exactly tell Mom.» ----
  {
    plato: 'cocina', de: 'p187', transicion: 'barrido',
    camara: [
      { a: ['nino', 'hermano'], alto: 2.5, apunta: 0.6, focal: 40, empuje: 0.05 },
      { t: 'p197', a: 'mama', plano: 'americano', apunta: 0.55, lado: 8, focal: 35, dur: 0.28, empuje: 0.08 },
      { t: 'p199', a: ['nino', 'hermano'], plano: 'medio', apunta: 0.75, focal: 40, mov: 'corte', empuje: 0.1 },
    ],
    actores: {
      nino: {
        en: 'nino', mira: 'der', pose: 'sostener', expresion: 'codicia',
        acciones: [
          { t: 'p190', mira: 'izq', expresion: 'sorpresa', pose: 'abajo' },
          { t: 'p193', mira: 'der', expresion: 'codicia', pose: 'sostener' },
          { t: 'p197', expresion: 'miedo', pose: 'taparse', mira: 'izq' },
          { t: 'p198', tiembla: true, dur: 0.8 },
        ],
      },
      hermano: {
        en: 'hermano', mira: 'der', pose: 'sostener', expresion: 'pillo',
        acciones: [
          { t: 'p189', bote: true },
          { t: 'p190', pose: 'atras', expresion: 'guino' },
          { t: 'p193', pose: 'sostener', expresion: 'risa' },
          { t: 'p197', pose: 'atras', expresion: 'miedo', mira: 'izq' },
        ],
      },
      mama: {
        en: [-2.4, 0, -3.25], mira: 'der', pose: 'jarras', expresion: 'sospecha', visible: false,
        acciones: [
          { t: 'p191-0.05', visible: true, anda: 'mama', dur: 0.3 },
          { t: 'p198', bote: true, expresion: 'enfado' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'nino', t: 'p190' },
      { tipo: 'exclamacion', sobre: 'mama', t: 'p197+0.1' },
      { tipo: 'sudor', sobre: 'nino', t: 'p198', hasta: 'p201' },
      { tipo: 'sudor', sobre: 'hermano', t: 'p199', hasta: 'p201' },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // la puerta: cerrada hasta que mamá la abre de golpe en «exactly»
      const hoja = piezas.puerta && piezas.puerta.userData.partes && piezas.puerta.userData.partes.hoja;
      if (hoja) hoja.rotation.y = -95 * RAD * suave(t, 'p191-0.12', 'p197+0.12');
      // la tapa del tarro, ladeada mientras el niño mete la mano
      const tapa = piezas.tarro && piezas.tarro.userData.partes && piezas.tarro.userData.partes.tapa;
      if (tapa && t < T('p197')) { tapa.position.y += 0.05; tapa.rotation.z = 0.5; tapa.position.x += 0.1; }
      // la galleta: en la mano del niño (lado del hermano) → la mano del hermano (p185) → escondida a su espalda
      // (p186) → a su boca (p188) → comida (p189)
      const g = galleta(plato);
      if (t >= T('p194f')) return esconde(g);
      const deNino = manoHacia('nino', 'izq'), deHermano = manoHacia('hermano', 'der');
      let en;
      if (t < T('p189')) en = deNino;
      else if (t < T('p190')) en = mezcla(deNino, deHermano, suave(t, 'p189', 'p189+0.3'));
      else if (t < T('p193')) return esconde(g);
      else { const b = anclaDe('hermano', 'boca'); en = mezcla(deHermano, [b[0] + 0.13, b[1] - 0.04, b[2]], suave(t, 'p193', 'p193+0.25')); }
      lleva(g, en, { camara, acerca: 0.08, escala: 1.1 });
    },
  },

  // ---- 22 · «So the sheriff spends his refund,» — el sheriff, ufano, desliza el billete por la ventanilla ----
  {
    plato: 'banco', de: 'p201', transicion: 'fundido',
    camara: [
      { a: ['cajero', 'sheriff'], plano: 'medio', lado: -10, altura: 2, focal: 45, empuje: 0.05 },
      { t: 'p207', a: ['cajero', 'sheriff'], plano: 'medio', lado: -14, altura: 2, focal: 50, dur: 0.3, empuje: 0.07 },
    ],
    actores: {
      sheriff: {
        en: [0.85, 0, 0.75], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p203', anda: 'cliente', dur: 0.4 },
          { t: 'p205', pose: 'ofrecer', objeto: 'billete', bote: true },
        ],
      },
      cajero: {
        en: 'cajero', mira: 'der', pose: 'sostener', objeto: 'lupa', expresion: 'pensativo',
        acciones: [
          { t: 'p206', cara: [0.4, -0.3] },
          { t: 'p207', expresion: 'sospecha', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', actor: 'sheriff', ancla: 'manoDer', t: 'p205', dur: 1.2, escala: 0.6 },
      { tipo: 'interrogacion', sobre: 'cajero', t: 'p207+0.1' },
    ],
  },

  // ---- 23 · «and the Secret Service arrests him for passing counterfeit money.» ----
  {
    plato: 'banco', de: 'p209', transicion: 'destello',
    camara: [
      { a: [0.85, 0, 0.7], plano: 'conjunto', apunta: 0.5, lado: -10, altura: 3, focal: 30, empuje: 0.04 },
      { t: 'p214', a: [0.45, 0, 0.8], alto: 4.2, apunta: 0.5, lado: -6, altura: 3, focal: 35, dur: 0.25, empuje: 0.05 },
      { t: 'p218', a: [0.4, 0, 0.5], alto: 3.6, apunta: 0.6, lado: -6, altura: 18, focal: 40, dur: 0.3, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p214', fuerza: 1.5 }, { t: 'p220', fuerza: 0.9 }],
    actores: {
      sheriff: {
        en: 'cliente', mira: 'izq', pose: 'ofrecer', objeto: 'billete', expresion: 'orgulloso',
        acciones: [
          { t: 'p210+0.1', mira: 'der', expresion: 'sorpresa', bote: true },
          { t: 'p214', pose: 'arriba', objeto: null, expresion: 'miedo' },
          { t: 'p214+0.1', tiembla: true, dur: 1.4 },
          { t: 'p220', expresion: 'llorando', bote: true },
        ],
      },
      cajero: {
        en: [0.15, 0, -0.55], mira: 'der', pose: 'sostener', objeto: 'lupa', expresion: 'sospecha',
        acciones: [
          { t: 'p214', objeto: null, pose: 'arriba', expresion: 'enfado', bote: true },
          { t: 'p218', mira: 'izq', cara: [-0.6, 0] },
          { t: 'p220', bote: true },
        ],
      },
      agente1: {
        en: [-2.9, 0, 1.25], mira: 'der', expresion: 'serio', visible: false,
        acciones: [
          { t: 'p210', visible: true, anda: 'agente1', dur: 0.75 },
          { t: 'p214', anda: [-0.3, 0, 0.85], dur: 0.25 },
          { t: 'p214+0.2', mira: 'der', pose: 'empujar' },
        ],
      },
      agente2: {
        en: [2.2, 0, -0.55], mira: 'izq', expresion: 'serio', visible: false,
        acciones: [
          { t: 'p210', visible: true, anda: [2.25, 0, 1.3], dur: 0.45 },
          { t: 'p213', anda: 'agente2', dur: 0.35 },
          { t: 'p214', anda: [1.15, 0, 0.82], dur: 0.25 },
          { t: 'p214+0.2', mira: 'izq', pose: 'empujar' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'sheriff', t: 'p214' },
      { tipo: 'sudor', sobre: 'sheriff', t: 'p216', hasta: 'p220' },
      { tipo: 'estrellas', sobre: 'sheriff', t: 'p220', dur: 1.0 },
      { tipo: 'enfado', junto: 'cajero', t: 'p218', dir: 1 },
    ],
    alFotograma(_, { t, plato, piezas, camara }) {
      // el billete falso, grande y en alto en la mano del cajero desde p204; en «counterfeit» le cae el sello FAKE
      if (!plato.piezas.acto5_falso) {
        plato.reposo(plato.pon(['billete', { id: 'acto5_falso', ancho: 0.62 }]), { visible: false });
        plato.reposo(plato.pon(['cartel', { id: 'acto5_sello', tipo: 'pared', texto: 'FAKE', ancho: 0.5, altoCartel: 0.2, fondo: '#e23b3b', colorTexto: '#ffffff' }]), { visible: false });
      }
      if (t >= T('p214')) {
        const p = [0.42, 2.07 + Math.sin(t * 6) * 0.02, 0.75];
        lleva(plato.piezas.acto5_falso, p, { camara, acerca: 0.3, gira: [0, 0, Math.sin(t * 9) * 6] });
        if (t >= T('p218')) {
          const k = suave(t, 'p218', 'p218+0.12');
          lleva(plato.piezas.acto5_sello, [p[0], p[1] + 0.02, p[2]], { camara, acerca: 0.36, gira: [0, 0, -14], escala: 2.2 - 1.2 * k });
        }
      }
      // la puerta del despacho se abre de golpe (portazo en «Secret»)
      const hoja = piezas.puerta && piezas.puerta.userData.partes && piezas.puerta.userData.partes.hoja;
      if (hoja) hoja.rotation.y = -80 * RAD * rampa(t, 'p210', 'p210+0.14');
    },
  },
];
