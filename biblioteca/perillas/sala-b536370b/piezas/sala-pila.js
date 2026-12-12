// Torre de tacos de boletos de lotería atados con liga elástica (la base en y = 0: ponla sobre la mesa, y = 0,78).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const PAPEL = { amarillo: '#ffd23f', rosa: '#ff7fb0', azul: '#5aa8ff' };
const LIGA = { amarillo: '#e0262e', rosa: '#1d4fc4', azul: '#ff5a1f' };
const ORDEN = ['amarillo', 'rosa', 'azul'];

function torre(p, r, o, x0, z0, alto, n, giro, off) {
  const W = 0.24, D = 0.13, h = alto / n;
  for (let i = 0; i < n; i++) {
    const t = o.tono === 'mixto' ? ORDEN[(i + off) % 3] : o.tono;
    const col = PAPEL[t] || t, liga = o.liga || LIGA[t] || '#e0262e';
    const x = x0 + r.entre(-0.012, 0.012), z = z0 + r.entre(-0.01, 0.01), g = giro + r.entre(-7, 7), y = i * h;
    p.caja({ tam: [W, h * 0.96, D], en: [x, y, z], gira: g, color: col, emite: col, fuerza: 0.5 });
    p.caja({ tam: [W * 0.98, h * 0.14, D * 0.98], en: [x, y + h * 0.82, z], gira: g, color: util.mezclaColor(col, '#ffffff', 0.55), emite: col, fuerza: 0.6, funde: true });
    // dos renglones impresos de frente (el frente de un taco que gira g mira a g)
    const c = Math.cos((g * Math.PI) / 180), s = Math.sin((g * Math.PI) / 180);
    for (const [k, an, dx] of [[0.3, 0.6, -0.04], [0.55, 0.34, -0.07]]) {
      p.caja({ tam: [W * an, h * 0.1, 0.004], en: [x + dx * c + (D / 2 + 0.002) * s, y + h * k, z - dx * s + (D / 2 + 0.002) * c], gira: g, color: '#3a2a4a', tinta: false, sombra: false });
    }
    // la liga: dos tiras que dan la vuelta al taco
    for (const sx of [-0.075, 0.075]) p.caja({ tam: [0.026, h * 0.96 + 0.014, D + 0.014], en: [x + sx * c, y - 0.007, z - sx * s], gira: g, color: liga, emite: liga, fuerza: 0.35, funde: true });
  }
}

registrar('sala_pila', {
  mundo: 'comun',
  desc: 'Torre de tacos de boletos con liga (0,24 m de ancho). `alto` total (0,6), `n` tacos apilados, `tono`: amarillo | rosa | azul | mixto; la liga de otro color, muy visible. `racimo` > 1 la convierte en un grupo de torres de distinta altura (de 0,6 a 1,2 veces `alto`) en ~1 m de ancho. Base en y = 0.',
  op: { alto: 0.6, n: 5, tono: 'mixto', liga: null, racimo: 1, semilla: 1 },
}, (o) => {
  const p = new Pieza('sala_pila');
  const r = util.azar(o.semilla);
  if (o.racimo <= 1) { torre(p, r, o, 0, 0, o.alto, o.n, 0, o.semilla); return p.fin(); }
  const K = o.racimo;
  for (let i = 0; i < K; i++) {
    const fila = i % 2, col = Math.floor(i / 2);
    const x = (col - (Math.ceil(K / 2) - 1) / 2) * 0.3 + fila * 0.12 - 0.06, z = fila ? -0.12 : 0.1;
    const f = 0.6 + 0.6 * ((i * 5 + 3) % K) / Math.max(1, K - 1);
    torre(p, r, o, x, z, o.alto * f, Math.max(2, Math.round(o.n * f)), r.entre(-10, 10), i + o.semilla);
  }
  return p.fin();
});
