// Acto 1 · gancho y situación (planos 1-4, p0 a p36). Plató: tienda (Evart, Michigan, 2003).
import '../piezas/acto1-boleto.js';
import { rampa, T, entre, lleva } from '../ayudas.js';

// una pieza suelta del acto, creada la primera vez y escondida en reposo
function suelta(plato, id, def) {
  let b = plato.piezas[id];
  if (!b) { b = plato.pon([...def.slice(0, 1), { ...def[1], id }]); plato.reposo(b, { visible: false }); }
  return b;
}

const CIFRAS = ['cifra1', 'cifra2', 'cifra3', 'cifra4', 'cifra5'];
// cuándo entra cada cifra del cartel del premio (la 5 llega al tope)
const ENTRADAS = ['p23', 'p26', 'p28', 'p30', 'p34'];

export default [
  // 1 · GANCHO: el tendero (cabeza y hombros arriba) ofrece un abanico de boletos entre montones de boletos; el cartel del premio detrás.
  {
    plato: 'tienda', de: 0,
    camara: { pos: [0.15, 1.28, 1.45], mira: [0.15, 1.3, -0.6], focal: 32, empuje: 0.05 },
    actores: {
      tendero: {
        en: [0.15, 0, -0.6], mira: 'der', pose: 'ofrecer', objeto: 'boleto', expresion: 'pillo',
        acciones: [
          { t: 'p2', expresion: 'sorpresa', bote: true },   // «descubrió»: pop
          { t: 'p4', expresion: 'pillo' },
          { t: 'p8', expresion: 'guino' },                   // «comprar»: guiño a cámara
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [0.62, 1.95, -0.3], t: 'p2' },
      { tipo: 'brillos', en: [-0.3, 1.8, -0.3], t: 'p4' },
    ],
    alFotograma(_, { t, plato, camara }) {
      // dos torres de boletos a los lados del tendero (se ven desde el primer fotograma)
      const torre = (pref, x, n, giro) => {
        for (let i = 0; i < n; i++) {
          const b = suelta(plato, `${pref}${i}`, ['tienda_boletos', { n: 14, semilla: i + 3 }]);
          b.visible = true;
          b.position.set(x + 0.012 * Math.sin(i * 2.3), 1.0 + i * 0.15, -0.12);
          b.rotation.set(0, (giro + i * 17) * Math.PI / 180, 0);
          b.scale.setScalar(1.65);
        }
      };
      torre('acto1_tl', -0.2, 5, 12);
      torre('acto1_tr', 0.58, 4, -20);
      // llueven boletos por los lados de la cabeza (la cara y el guiño quedan limpios)
      for (let i = 0; i < 8; i++) {
        const b = suelta(plato, `acto1_llu${i}`, ['acto1_boleto', {}]);
        const lado = i % 2 ? 1 : -1;
        const u = (((t / 1.5) + i * 0.173) % 1 + 1) % 1;                 // 0 arriba → 1 abajo, en bucle
        const x = 0.15 + lado * (0.4 + 0.04 * (i % 3)) + 0.03 * Math.sin(t * 3 + i * 2);
        const y = 2.5 - 0.95 * u;
        const esc = 0.85 * (1 - Math.pow(u, 8));
        lleva(b, [x, y, -0.35 + 0.05 * (i % 3)], { camara, gira: [10 * Math.sin(t * 2 + i), 35 * Math.sin(t * 2.6 + i * 1.7), lado * 18 + 25 * Math.sin(t * 3 + i)], escala: Math.max(0.02, esc) });
      }
    },
  },

  // 2 · «lotería no es tirar el dinero»: el billete no va a la papelera: va al delantal.
  {
    plato: 'tienda', de: 'p9',
    camara: [
      { pos: [-1.6, 1.1, 2.1], mira: [-2.1, 0.8, 0.2], focal: 30, empuje: 0.07 },
      { t: 'p12', a: 'tendero', plano: 'primer', apunta: 0.72, lado: -8, focal: 45, dur: 0.3 },
    ],
    actores: {
      tendero: {
        en: [-2.45, 0, 0.2], mira: 'der', pose: 'sostener', objeto: 'billete', expresion: 'pillo',
        acciones: [
          { t: 'p11', expresion: 'sospecha' },
          { t: 'p12', pose: 'abajo', objeto: null, expresion: 'contento', bote: true },   // lo guarda en el delantal
                  ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.8, 1.1, 0.2], t: 'p9', dur: 1.2 },
      { tipo: 'brillos', actor: 'tendero', ancla: 'pecho', t: 'p12' },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // un boleto (la pila) flota sobre la papelera
      const p = piezas.pila;
      if (!p) return;
      p.visible = true;
      p.position.set(-1.75, 0.95 + 0.06 * Math.sin(t * 4), 0.25);
      p.rotation.set(0.3, t * 1.5, 0.2);
      p.scale.setScalar(1.8);
    },
  },

  // 3 · «el boleto costaba un dólar»: un boleto con «$1» ante la terminal.
  {
    plato: 'tienda', de: 'p15',
    camara: [
      { pos: [1.0, 1.3, 3.4], mira: [0.7, 1.15, 0.4], focal: 45, empuje: 0.05 },
      { t: 'p19', pos: [0.7, 1.3, 2.9], mira: [0.6, 1.2, 0.6], focal: 40, dur: 0.5 },
    ],
    actores: {
      tendero: {
        en: [0.4, 0, 1.0], mira: 'der', pose: 'ofrecer', objeto: 'boleto', expresion: 'neutro',
        acciones: [
          { t: 'p19', expresion: 'pensativo' },
          { t: 'p22', expresion: 'contento', bote: true },   // «dólar»: tick de caja
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'mano_boleto', t: 'p22' },
    ],
  },

  // 4 · el premio gordo crece; «un día, con el premio al tope»: atardece.
  {
    plato: 'tienda', de: 'p23', transicion: 'destello',
    luz: { de: 'dia', a: 'atardecer', desde: 'p30', hasta: 'p36f' },
    camara: [
      { pos: [-0.5, 1.5, 4.3], mira: [-0.5, 1.8, -0.6], focal: 45, empuje: 0.03 },
      { t: 'p30', a: 'tendero', plano: 'medio', apunta: 0.72, desplaza: [0.12, 0], lado: 10, focal: 40, dur: 0.3 },
      { t: 'p35', pos: [-0.5, 1.5, 4.8], mira: [-0.5, 1.8, -0.6], focal: 45, dur: 0.3 },
    ],
    actores: {
      tendero: {
        en: [-1.2, 0, -0.5], mira: 'der', pose: 'cruzados', expresion: 'neutro',
        acciones: [
          { t: 'p25', expresion: 'sorpresa', pose: 'senalar' },
          { t: 'p28', expresion: 'codicia' },
          { t: 'p30', expresion: 'codicia', bote: true },
          { t: 'p36', expresion: 'grito', salta: 0.15, dur: 0.3 },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'tendero', t: 'p36' },
      { tipo: 'brillos', en: 'premio', t: 'p36', desplaza: [0.8, 0, 0.2] },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.premio;
      if (!p) return;
      const partes = p.userData.partes;
      // la cifra visible depende del tiempo
      let cual = 0;
      ENTRADAS.forEach((e, i) => { if (t >= T(e)) cual = i; });
      CIFRAS.forEach((c, i) => { if (partes[c]) partes[c].visible = i === cual; });
      // el termómetro sube
      if (partes.nivel) partes.nivel.scale.y = 0.03 + 0.97 * rampa(t, 'p23', 'p34');
      // la estrella del tope: apagada hasta p36, luego parpadea
      if (partes.tope) {
        const k = t - T('p36');
        partes.tope.visible = k >= -0.02 && Math.floor((k + 0.02) * 9) % 2 === 0;
      }
    },
  },
];
