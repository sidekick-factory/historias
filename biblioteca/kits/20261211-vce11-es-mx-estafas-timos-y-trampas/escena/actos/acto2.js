// Acto 2 — la burla y el envío (planos 6 a 9): piso (el buddy se ríe), piso (ENVIAR), oficina (pagan), piso (dos años).
import { Pieza, hacer } from '../motor/src/motor.js';
import { resolverLuz, mezclarLuz } from '../motor/src/luces.js';
import { rampa, suave, entre, T, lleva, porCamino, anclaDe } from '../ayudas.js';
import '../piezas/oficina-factura.js';

// ---- piezas que se crean desde el plano (ocultas en reposo; el plano las saca con `lleva`)
function sobreDe(plato, piezas, id) {
  if (piezas[id]) return piezas[id];
  const g = plato.pon([() => {
    const p = new Pieza('sobre');
    p.caja({ tam: [0.42, 0.28, 0.025], centro: true, en: [0, 0, 0], color: '#fffdf4' });
    p.extrusion({ forma: [[-0.21, 0.14], [0.21, 0.14], [0, -0.03]], fondo: 0.01, en: [0, 0, 0.0125], color: '#e6dcc0', funde: true });
    p.cilindro({ radio: 0.04, alto: 0.012, lados: 12, gira: [90, 0, 0], en: [0, -0.02, 0.026], color: '#d62f2f', funde: true });
    return p.fin();
  }, { id }]);
  plato.reposo(g, { visible: false });
  return g;
}
function billeteDe(plato, piezas, id) {
  if (piezas[id]) return piezas[id];
  const g = plato.pon(['billete', { ancho: 0.34, id }]);
  plato.reposo(g, { visible: false });
  return g;
}
// la ventana de día: un cielo plano y un sol que cruza, detrás del hueco (se saca solo en el plano 9)
function cieloDiaDe(plato, piezas, id) {
  if (piezas[id]) return piezas[id];
  const g = plato.pon([() => {
    const p = new Pieza('cielo_dia');
    p.plano({ tam: [2.1, 1.7], en: [0, 0, 0], color: '#6fb8ff', emite: '#6fb8ff', fuerza: 1.0, tinta: false, sombra: false });
    p.plano({ tam: [2.1, 0.5], en: [0, -0.6, 0.004], color: '#c9e6ff', emite: '#c9e6ff', fuerza: 1.0, tinta: false, sombra: false });
    return p.fin();
  }, { id }]);
  plato.reposo(g, { visible: false });
  return g;
}
function solDe(plato, piezas, id) {
  if (piezas[id]) return piezas[id];
  const g = plato.pon([() => {
    const p = new Pieza('sol');
    p.esfera({ radio: 0.2, en: [0, 0, 0], color: '#ffe066', emite: '#ffe066', fuerza: 1.6, tinta: false, sombra: false });
    return p.fin();
  }, { id }]);
  plato.reposo(g, { visible: false });
  return g;
}
function facturaDe(plato, piezas, id, ancho = 0.5) {
  if (piezas[id]) return piezas[id];
  const g = plato.pon(['oficina_factura', { ancho, tumbado: false, id }]);
  plato.reposo(g, { visible: false });
  return g;
}

// billetes que se escapan en fila por un camino (uno tras otro, desde `t0`, cada `sep` s, durando `dur`)
function chorroBilletes(plato, piezas, camara, prefijo, n, t, t0, sep, dur, camino) {
  for (let i = 0; i < n; i++) {
    const k = (t - (T(t0) + i * sep)) / dur;
    if (k <= 0 || k >= 1) continue;
    const b = billeteDe(plato, piezas, `${prefijo}${i}`);
    const q = camino.map((p) => [p[0] + Math.sin(i * 2.3) * 0.12, p[1] + Math.cos(i * 1.7) * 0.1, p[2]]);
    lleva(b, porCamino(q, k), { camara, gira: [0, 0, Math.sin(k * 9 + i) * 40], escala: 1 - 0.55 * k * k });
  }
}

export default [
  // ============ PLANO 6 · piso · el buddy se ríe (p45–p54)
  {
    plato: 'piso', de: 'p42',
    camara: [
      { pos: [-0.3, 1.3, 2.9], mira: [-0.3, 1.2, -0.8], focal: 28, empuje: 0.045 },
      { t: 'p50', pos: [-0.15, 1.35, 2.4], mira: [-0.15, 1.25, -0.8], focal: 28, dur: 0.4 },
    ],
    actores: {
      buddy: { en: [0.35, 0, -0.5], mira: 'izq', pose: 'senalar', expresion: 'risa', inclinacion: -14, habla: ['p46', 'p54f'],
        acciones: [
          { t: 'p42', tiembla: true, dur: 0.7 },
          { t: 'p46', bote: true },
          { t: 'p50', bote: true, pose: 'frotar' },
          { t: 'p53', tiembla: true, dur: 0.6, pose: 'senalar' },
        ] },
      schemer: { en: [-1.0, 0, -1.0], mira: 'der', pose: 'teclear', expresion: 'neutro',
        acciones: [
          { t: 'p43', expresion: 'sorpresa' },
          { t: 'p50', expresion: 'nervioso', pose: 'taparse' },
          { t: 'p54', expresion: 'pillo', pose: 'jarras' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'schemer', t: 'p50', hasta: 'p54f' },
    ],
  },

  // ============ PLANO 7 · piso · «He hit send anyway» (p55–p60)
  {
    plato: 'piso', de: 'p56',
    camara: [
      { a: 'portatil', plano: 'detalle', lado: -8, altura: 12, empuje: 0.06 },
      { t: 'p58+0.12', pos: [-0.35, 1.45, 1.6], mira: [-0.45, 1.25, -2.4], focal: 26, dur: 0.45 },
    ],
    actores: {
      schemer: { en: [-1.5, 0, -0.95], mira: 'der', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p57', pose: 'celebrar', expresion: 'serio', bote: true },
          { t: 'p59', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'chispas', en: [-1.05, 1.0, -1.45], t: 'p57', color: '#5cf2c2' },
      { tipo: 'velocidad', en: [-0.4, 1.35, -2.6], t: 'p59', dir: -1 },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      // el portátil da un golpecito al pulsar ENVIAR
      const p = piezas.portatil;
      if (p) p.position.y += -0.02 * Math.sin(rampa(t, 'p57', 'p57+0.18') * Math.PI);
      // el sobre sale del portátil y vuela por la ventana hacia la noche
      const s = sobreDe(plato, piezas, 'sobre_envio');
      const k = rampa(t, 'p58', 'p60+0.2');
      if (k > 0 && k < 1) {
        const esc = Math.min(1, 0.45 + k * 4) * (1 - 0.7 * k);
        lleva(s, porCamino([[-1.05, 1.0, -1.55], [-0.8, 1.45, -1.9], [-0.2, 1.6, -2.6], [0.1, 1.5, -3.6], [0.3, 1.9, -9]], k),
          { camara, gira: [0, 0, 18 + k * 160], escala: esc });
      }
    },
  },

  // ============ PLANO 8 · oficina · pagan sin mirar (p61–p74)
  {
    plato: 'oficina', de: 'p61', multitudes: [],
    camara: [
      { pos: [-1.95, 1.3, 2.7], mira: [-2.0, 1.15, -0.8], focal: 30, empuje: 0.04 },
      { t: 'p66', pos: [-1.95, 1.3, 2.2], mira: [-2.0, 1.2, -0.8], focal: 30, dur: 0.3 },
      { t: 'p69+0.1', pos: [2.7, 1.3, 2.7], mira: [3.0, 1.2, -0.8], focal: 30, dur: 0.55, mov: 'suave' },
    ],
    actores: {
      accountant: { en: [-1.45, 0, -0.55], mira: 'izq', pose: 'sostener', expresion: 'neutro',
        acciones: [
          { t: 'p64', expresion: 'sorpresa' },
          { t: 'p67', pose: 'teclear', expresion: 'contento' },
        ] },
      clerk: { en: [2.4, 0, -0.55], mira: 'der', pose: 'teclear', expresion: 'neutro',
        acciones: [{ t: 'p70', expresion: 'contento', bote: true }] },
    },
    efectos: [
      { tipo: 'chispas', en: [-2.2, 1.45, -0.7], t: 'p66', color: '#ff5a4a' },
      { tipo: 'billetes', sobre: 'accountant', t: 'p68', n: 8 },
      { tipo: 'billetes', sobre: 'clerk', t: 'p70', n: 8 },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      // la factura en el aire, ante el accountant, con el sello cayendo en p67
      const f = facturaDe(plato, piezas, 'factura_aire', 0.5);
      if (t < T('p68')) lleva(f, [-2.15, 1.35, -0.6], { camara, acerca: 0.1, gira: [0, 0, 4] });
      const sello = piezas.sello && piezas.sello.userData.partes && piezas.sello.userData.partes.sello;
      if (sello) sello.position.y += 0.22 * (1 - suave(t, 'p65+0.1', 'p66'));
      // billetes que salen volando por la ventana azul y por la morada
      chorroBilletes(plato, piezas, camara, 'bA', 6, t, 'p68', 0.16, 0.9, [[-2.2, 1.2, -0.6], [-3.0, 1.9, -2.0], [-3.7, 1.8, -3.5], [-3.8, 2.4, -7]]);
      chorroBilletes(plato, piezas, camara, 'bB', 6, t, 'p70', 0.14, 0.8, [[2.4, 1.2, -0.6], [3.0, 1.9, -2.0], [3.7, 1.8, -3.5], [3.8, 2.4, -7]]);
    },
  },

  // ============ PLANO 9 · piso · «For two years» (p75–p81)
  {
    plato: 'piso', de: 'p73',
    grado: {},
    camara: [
      { pos: [0.0, 1.5, 3.4], mira: [-0.5, 1.5, -2.4], focal: 26, empuje: 0.05 },
      { t: 'p76', a: [-2.0, 1.3, -1.8], plano: 'conjunto', lado: 10, altura: -4, dur: 0.35 },
    ],
    actores: {
      schemer: { en: [-1.5, 0, -0.95], mira: 'der', pose: 'teclear', expresion: 'pillo',
        acciones: [
          { t: 'p74', expresion: 'codicia' },
          { t: 'p77', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [-2.5, 0, -2.2], t: 'p75' },
      { tipo: 'polvo', en: [-2.2, 0.8, -2.5], t: 'p77' },
    ],
    alFotograma(tl, { t, plato, piezas, camara }) {
      // la luz y la ventana: noche → día (un sol cruza el cielo) → noche, en un suspiro
      const sk = rampa(t, 'p73+0.1', 'p75+0.4');
      const tri = Math.sin(sk * Math.PI);
      plato.aplicarLuz(mezclarLuz(plato.luz, resolverLuz({ base: 'dia' }), tri));
      plato.preparar(t, camara, plato.sol.target.position, plato.sol.shadow.camera.right);
      const cielo = cieloDiaDe(plato, piezas, 'cielo_dia'), sol = solDe(plato, piezas, 'sol_dia');
      if (sk > 0 && sk < 1) {
        cielo.visible = true; cielo.position.set(0, 1.7, -3.3);
        sol.visible = true; sol.position.set(-0.7 + 1.4 * sk, 1.2 + 0.75 * Math.sin(sk * Math.PI), -3.28);
      }
      // las pilas de facturas crecen hasta el techo
      const k = suave(t, 'p73', 'p78+0.3');
      if (piezas.pila) piezas.pila.scale.set(1 + 0.6 * k, 1 + 2.1 * k, 1 + 0.6 * k);
      if (piezas.pila_mesa) piezas.pila_mesa.scale.set(1 + 0.4 * k, 1 + 4 * k, 1 + 0.4 * k);
      // el reloj gira a toda prisa
      const r = piezas.reloj && piezas.reloj.userData.partes;
      if (r) { const s = Math.max(0, t - T('p73')); r.minutero.rotation.z = -s * 26; r.horaria.rotation.z = -s * 26 / 12; }
    },
  },
];
