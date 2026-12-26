// acto2 · planos 7–12 (p52–p98): los cómplices y la burla. Todo en el banco, luz interior_calido.
import { suave } from '../ayudas.js';

// Abre la puerta de la calle (hoja con bisagra: negativo = hacia el hall) entre dos instantes.
const abre = (piezas, t, a, b, grados = 75, c = null, d = null) => {
  const h = piezas.puerta && piezas.puerta.userData.partes && piezas.puerta.userData.partes.hoja;
  if (h) h.rotation.y = -(grados * Math.PI / 180) * (suave(t, a, b) - (c ? suave(t, c, d) : 0));
};

// La puerta de la cámara acorazada (sin id) viene abierta 40° y se planta delante del cajero1: aquí se cierra.
// Se apunta su reposo la primera vez (así el resto de planos y de actos la siguen viendo abierta, en cualquier orden de fotogramas).
const guardada = new WeakSet();
const cierraCamara = (plato) => {
  plato.escena.traverse((o) => {
    const p = o.userData && o.userData.partes && o.userData.partes.puerta;
    if (!p || !p.userData.partes || !p.userData.partes.volante) return;
    if (!guardada.has(p)) { plato.reposo(p); guardada.add(p); }
    p.rotation.y = 0;
  });
};

export default [
  // 7 · «Los cajeros eran cómplices»: los dos cajeros se guiñan tras sus rejas, con el costal rotulado en el mostrador.
  {
    plato: 'banco', de: 'p52', luz: 'interior_calido',
    camara: [
      { a: [-2.0, 0, -0.2], alto: 2.7, apunta: 0.8, lado: 0, altura: 2, focal: 45, empuje: 0.03 },
      { t: 'p55', a: [-0.1, 0, -0.2], alto: 2.5, apunta: 0.8, lado: 0, altura: 2, focal: 45, empuje: 0.05 },
    ],
    actores: {
      cajero1: { en: 'cajero1', mira: 'der', expresion: 'neutro', pose: 'abajo',
        acciones: [{ t: 'p52+0.1', expresion: 'guino', pose: 'senalar' }, { t: 'p55', expresion: 'contento', bote: true }] },
      cajero2: { en: 'cajero2', mira: 'izq', expresion: 'neutro', pose: 'abajo',
        acciones: [{ t: 'p55', expresion: 'pillo', pose: 'cruzados', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', junto: 'cajero1', t: 'p52+0.2', dur: 0.8, escala: 0.8 },
      { tipo: 'brillos', junto: 'cajero2', t: 'p55', dur: 0.8, escala: 0.8 },
    ],
    alFotograma(_, { plato, piezas }) { cierraCamara(plato); if (piezas.maletin) piezas.maletin.visible = false; if (piezas.fajos) piezas.fajos.visible = false; },
  },

  // 8 · «los clientes eran apostadores y matones»: la fila delante de las ventanillas; uno tira un dado, el otro es el matón.
  {
    plato: 'banco', de: 'p56', luz: 'interior_calido',
    camara: [
      { a: [-1.0, 0.15, 1.5], alto: 4.8, lado: -16, altura: 3, focal: 40, empuje: 0.03 },
      { t: 'p58', a: [-1.0, 0.15, 1.5], alto: 4.5, lado: 8, altura: 3, focal: 40, mov: 'suave', dur: 1.8, empuje: 0.04 },
    ],
    actores: {
      apostador1: { en: [-1.7, 0, 1.5], mira: 'der', expresion: 'sospecha', pose: 'sostener', objeto: 'moneda', mano: 'der',
        acciones: [
          { t: 'p57', pose: 'arriba', salta: 0.12, dur: 0.35 },
          { t: 'p58', pose: 'sostener', expresion: 'pillo' },
          { t: 'p60', pose: 'arriba', salta: 0.15, dur: 0.35, expresion: 'sospecha' },
        ] },
      apostador2: { en: [-0.3, 0, 1.6], mira: 'izq', expresion: 'enfado', pose: 'cruzados',
        acciones: [{ t: 'p59', expresion: 'pillo', bote: true }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'apostador2', t: 'p56+0.3', dur: 1.2, dir: 1 },
      { tipo: 'exclamacion', sobre: 'apostador1', t: 'p58', dur: 0.8 },
    ],
    alFotograma(_, { plato }) { cierraCamara(plato); },
  },

  // 9 · «y los mensajeros, conductores de tranvía con uniforme»: el mensajero entra por la puerta con un costal y la cámara lo sigue.
  {
    plato: 'banco', de: 'p62', luz: 'interior_calido',
    camara: [
      { pos: [0.2, 0.9, 3.3], mira: [4.3, 1.1, 3.95], focal: 35, empuje: 0.02 },
      { t: 'p65', a: 'mensajero', plano: 'americano', lado: -36, altura: 2, focal: 35, sigue: true, empuje: 0.02 },
    ],
    actores: {
      mensajero: { en: [4.4, 0, 3.95], mira: 'izq', expresion: 'neutro', pose: 'sostener', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p62', anda: [0.4, 0, 2.9], dur: 2.5 },
          { t: 'p67', expresion: 'contento' },
        ] },
    },
    alFotograma(_, { t, piezas }) { abre(piezas, t, 'p62-0.8', 'p62-0.2', 55, 'p66', 'p67'); },
  },

  // 10 · «Llega el millonario, orgulloso: "A mí no me engaña nadie"»: entra por la puerta, contrapicado, habla desde p74.
  {
    plato: 'banco', de: 'p70', luz: 'interior_calido',
    camara: [
      { pos: [-0.6, 0.55, 3.7], mira: [4.4, 1.4, 3.5], focal: 40, empuje: 0.02 },
      { t: 'p74', a: 'millonario', plano: 'medio', lado: -22, altura: -14, apunta: 0.7, focal: 38, sigue: true, empuje: 0.06 },
    ],
    actores: {
      millonario: { en: [4.45, 0, 3.95], mira: 'izq', expresion: 'orgulloso', pose: 'jarras', habla: ['p74', 'p79f'],
        acciones: [
          { t: 'p70', anda: [1.9, 0, 3.4], dur: 1.55 },
          { t: 'p74', salta: 0.06, dur: 0.25 },
        ] },
    },
    efectos: [{ tipo: 'brillos', junto: 'millonario', t: 'p73', dur: 0.8, escala: 0.8 }],
    alFotograma(_, { t, piezas }) { abre(piezas, t, 'p69', 'p70+0.2', 55, 'p76', 'p77'); },
  },

  // 11 · «a los estafadores los huelo a una cuadra»: primer plano del millonario; al fondo, desenfocado, el estafador suda.
  {
    plato: 'banco', de: 'p80', luz: 'interior_calido',
    camara: [{ a: 'millonario', alto: 2.4, lado: 20, altura: -4, apunta: 0.85, focal: 50, desplaza: [0.12, 0.05], foco: 'millonario', sigue: true, empuje: 0.05 }],
    actores: {
      millonario: { en: [1.9, 0, 3.4], mira: 'izq', expresion: 'risa', pose: 'senalar', habla: ['p80', 'p87f'],
        acciones: [
          { t: 'p80', anda: [0.7, 0, 2.5], dur: 1.8 },
          { t: 'p83+0.3', pose: 'pensar', expresion: 'orgulloso' },
        ] },
      estafador: { en: [0.6, 0, 1.0], mira: 'izq', expresion: 'pillo', pose: 'cruzados',
        acciones: [{ t: 'p85', expresion: 'nervioso' }] },
    },
    efectos: [{ tipo: 'sudor', sobre: 'estafador', t: 'p85', hasta: 'p87f', escala: 3, desplaza: [0, 0.05, 0.3] }],
  },

  // 12 · «Claro, señor… El presidente lo atiende en un momento»: el cajero1 servicial señala el banco de madera; el millonario asiente.
  {
    plato: 'banco', de: 'p88', luz: 'interior_calido',
    camara: [
      { a: 'cajero1', alto: 2.6, apunta: 0.8, lado: 12, altura: 2, focal: 40, empuje: 0.04 },
      { t: 'p94', a: [-1.2, 0, 0.6], alto: 4.4, apunta: 0.85, lado: -10, altura: 2, focal: 38, empuje: 0.04 },
    ],
    actores: {
      cajero1: { en: 'cajero1', mira: 'der', expresion: 'contento', pose: 'abrir', habla: ['p88', 'p98f'],
        acciones: [{ t: 'p92', pose: 'senalar' }] },
      millonario: { en: [-0.8, 0, 1.2], mira: 'izq', expresion: 'orgulloso', pose: 'jarras',
        acciones: [{ t: 'p93', mira: 'der' }, { t: 'p94', bote: true, expresion: 'contento' }] },
    },
    alFotograma(_, { plato, piezas }) { cierraCamara(plato); if (piezas.costal_ventanilla) piezas.costal_ventanilla.visible = false; },
  },
];
