// acto4 · planos 19–21 (p148–p175): el mecanismo (fila de banqueros con sellos OK, restaurante con fila) y Carnegie dice que no la conocía.
import { T, rampa, lleva, anclaDe, esconde } from '../ayudas.js';

// Sello «OK» (un cartel verde) que se pone sobre el saco que lleva cada banquero; se crea la primera vez que hace falta.
function sello(plato, id) {
  if (!plato.piezas[id]) {
    const p = plato.pon(['cartel', { tipo: 'pared', texto: 'OK', ancho: 0.34, altoCartel: 0.2, fondo: '#2fa84f', colorTexto: '#ffffff', id }]);
    plato.reposo(plato.piezas[id], { visible: false });
    return p;
  }
  return plato.piezas[id];
}

const LUZ_FRIA = { base: 'interior_frio', puntuales: 0.3, grado: { vineta: 0.4 } };

export default [
  // ───────── P19 · «Y es que cada préstamo parecía una prueba para el siguiente banquero» (p148–p159)
  {
    plato: 'banco-cleveland', de: 'p145', luz: LUZ_FRIA, transicion: 'corte',
    camara: [
      { a: ['fila_perfil1', 'fila_perfil2', 'fila_perfil3', 'fila_perfil4'], plano: 'conjunto', lado: 22, altura: 1.5, focal: 40, desplaza: [0, -0.1], empuje: 0.07 },
      { t: 'p152', a: 'fila_perfil4', plano: 'medio', apunta: 0.75, lado: 18, altura: 2, focal: 40, desplaza: [-0.1, 0], empuje: 0.06, dur: 0.4 },
    ],
    actores: {
      banquero4: { en: 'fila_perfil1', mira: 'der', pose: 'senalar', expresion: 'serio', acciones: [
        { t: 'p148', expresion: 'pensativo' }, { t: 'p150', expresion: 'sorpresa', bote: true } ] },
      banquero3: { en: 'fila_perfil2', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'saco', acciones: [
        { t: 'p149', expresion: 'pensativo' }, { t: 'p150+0.2', expresion: 'sorpresa', bote: true } ] },
      gordo: { en: 'fila_perfil3', mira: 'der', pose: 'senalar', expresion: 'serio', objeto: 'saco', acciones: [
        { t: 'p150', expresion: 'pensativo' }, { t: 'p150+0.4', expresion: 'sorpresa', bote: true } ] },
      flaco: { en: 'fila_perfil4', mira: 'der', pose: 'sostener', expresion: 'serio', objeto: 'saco', acciones: [
        { t: 'p151', mira: 'izq', expresion: 'contento' },
        { t: 'p152', bote: true }, { t: 'p153', bote: true }, { t: 'p154', bote: true, expresion: 'orgulloso' } ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'gordo', ancla: 'manoDer', t: 'p150', dur: 1.2, n: 5 },
    ],
    alFotograma(_, { t, plato, camara }) {
      const quien = [['ok1', 'banquero3', 'p148'], ['ok2', 'gordo', 'p150'], ['ok3', 'flaco', 'p150']];
      for (const [id, actor, cuando] of quien) {
        const s = sello(plato, id);
        if (t >= T(cuando)) {
          const k = rampa(t, cuando, cuando + '+0.15');
          const [x, y, z] = anclaDe(actor, 'manoDer');
          lleva(s, [x, y + 0.2, z], { camara, acerca: 0.12, escala: 1.6 - 0.6 * k });
        } else esconde(s);
      }
    },
  },

  // ───────── P20 · «Es como un restaurante con fila: nadie revisa la cocina» (p160–p169)
  {
    plato: 'restaurante', de: 'p155', transicion: 'corte',
    camara: [
      { a: [0.3, 1.0, -0.5], alto: 14, apunta: 0.5, lado: 4, altura: 5, focal: 28, empuje: 0.03 },
      { t: 'p161', a: [-4.5, 1.7, -4.4], alto: 5.5, apunta: 0.5, lado: 18, altura: 2, focal: 40, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      cocinero: { en: 'cocinero', mira: 'der', pose: 'arriba', expresion: 'contento', acciones: [
        { t: 'p161', bote: true }, { t: 'p162', pose: 'abrir', bote: true }, { t: 'p164', expresion: 'risa' } ] },
      conocido: { en: 'cliente1', mira: 'izq', pose: 'abajo', expresion: 'neutro', acciones: [
        { t: 'p158', expresion: 'contento' }, { t: 'p160', pose: 'cruzados' } ] },
      presidente: { en: 'cliente2', mira: 'izq', pose: 'abajo', expresion: 'neutro', acciones: [
        { t: 'p158+0.2', expresion: 'contento' }, { t: 'p160', pose: 'cruzados', bote: true } ] },
    },
    efectos: [
      { tipo: 'humo', en: [-4.5, 1.3, -4.3], t: 'p161', dur: 2.5, escala: 1.6 },
      { tipo: 'humo', en: [-4.2, 1.3, -4.3], t: 'p162+0.3', dur: 2.0, escala: 1.2, n: 5 },
    ],
  },

  // ───────── P21 · «Carnegie dijo que ni la conocía» (p170–p175)
  {
    plato: 'despacho-carnegie', de: 'p166', transicion: 'fundido',
    camara: [
      { a: 'ventana', plano: 'conjunto', apunta: 0.4, lado: 12, altura: 2, focal: 30, empuje: 0.04 },
      { t: 'p166', a: 'carnegie', plano: 'medio', apunta: 0.72, alto: 2.5, lado: 26, altura: 3, focal: 36, desplaza: [0.16, 0], empuje: 0.06, dur: 0.4 },
    ],
    actores: {
      carnegie: { en: 'carnegie', mira: 'izq', pose: 'alto', expresion: 'sorpresa', habla: ['p166', 'p170f'], acciones: [
        { t: 'p167', expresion: 'serio' },
        { t: 'p168', pose: 'abrir', inclinacion: 6, bote: true }, { t: 'p168+0.2', inclinacion: -6 },
        { t: 'p169', pose: 'alto', inclinacion: 6 }, { t: 'p169+0.2', inclinacion: -6 },
        { t: 'p170', pose: 'abrir', inclinacion: 5 }, { t: 'p170+0.2', inclinacion: -5 }, { t: 'p170+0.4', inclinacion: 0 } ] },
    },
  },
];
