// Superficies encimadas (Kresko, 11-dic-2026). Dos caras planas en el mismo sitio y mirando al mismo lado (el piso de la
// sala y el de su «prolongación», el tapete y el filete de un escritorio, un cartel pegado a la pared) pelean por quién
// se ve: la tarjeta elige una distinta en cada fotograma y el vídeo tiembla o parpadea (z-fighting).
//
// Al terminar de montar un plató se buscan esas caras y la MÁS PEQUEÑA de cada pareja se adelanta 3 mm hacia donde
// mira: lo pequeño (alfombra, cartel, tapete, el trozo que se añadió) queda siempre delante y la pelea se acaba. 3 mm no
// se ven en el vídeo. Solo se tocan esos triángulos, no la pieza entera.
//
// - Solo caras alineadas con los ejes (suelos, techos, paredes y lo que va pegado a ellas): son las que pelean.
// - Las piezas repetidas por instancias (filas de árboles, sillas…) no se tocan: comparten la forma entre copias.
// - Es determinista: el mismo plató da el mismo resultado en cualquier máquina (importa para el dibujo repartido).
// - Si algo falla, avisa en la consola y el plató sigue como estaba: nunca frena un vídeo.
import * as THREE from './tres.js';

const TOL = 0.0015;      // caras a menos de 1,5 mm se consideran en el mismo sitio
const ADELANTA = 0.003;  // la cara pequeña queda 3 mm por delante de la otra
const AREA_MIN = 1e-5;   // solapes de menos de 0,1 cm² no cuentan

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _n = new THREE.Vector3(), _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3();

/** Recoge las caras alineadas con los ejes de una malla, en coordenadas del mundo. */
function caras(malla, idMalla, salida) {
  const g = malla.geometry, pos = g.attributes.position, tid = g.attributes.tid;
  if (!pos || g.index) return;                 // las del motor llegan sin índice; una con índice no se toca
  const m = malla.matrixWorld;
  for (let i = 0; i + 2 < pos.count; i += 3) {
    _a.fromBufferAttribute(pos, i).applyMatrix4(m);
    _b.fromBufferAttribute(pos, i + 1).applyMatrix4(m);
    _c.fromBufferAttribute(pos, i + 2).applyMatrix4(m);
    _e1.subVectors(_b, _a); _e2.subVectors(_c, _a); _n.crossVectors(_e1, _e2);
    const area2 = _n.length();
    if (area2 < 1e-9) continue;
    _n.divideScalar(area2);
    const ax = Math.abs(_n.x) > 0.9995 ? 0 : Math.abs(_n.y) > 0.9995 ? 1 : Math.abs(_n.z) > 0.9995 ? 2 : -1;
    if (ax < 0) continue;
    const signo = _n.getComponent(ax) > 0 ? 1 : -1;
    const u = (ax + 1) % 3, v = (ax + 2) % 3;
    const us = [_a.getComponent(u), _b.getComponent(u), _c.getComponent(u)];
    const vs = [_a.getComponent(v), _b.getComponent(v), _c.getComponent(v)];
    salida.push({
      malla, idMalla, i, ax, signo, area: area2 / 2,
      coord: (_a.getComponent(ax) + _b.getComponent(ax) + _c.getComponent(ax)) / 3,
      dueño: idMalla + ':' + (tid ? tid.getX(i) : 0),
      u0: Math.min(...us), u1: Math.max(...us), v0: Math.min(...vs), v1: Math.max(...vs),
    });
  }
}

/**
 * Separa las caras encimadas de las mallas de `raiz` (normalmente plato.escena). Devuelve { parejas, triangulos }.
 * `excluir(o)` puede dejar fuera objetos concretos.
 */
export function separarEncimados(raiz, { excluir } = {}) {
  raiz.updateMatrixWorld(true);
  const lista = [];
  let id = 0;
  raiz.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.geometry) return;
    if (o.material && (o.material.transparent || o.material.depthWrite === false)) return;
    if (excluir && excluir(o)) return;
    caras(o, id++, lista);
  });
  // cubetas por eje, sentido y altura (en pasos de 3 mm); se mira la cubeta propia y la siguiente
  const cubetas = new Map();
  const clave = (f, k) => `${f.ax}|${f.signo}|${k}`;
  for (const f of lista) {
    const k = Math.floor(f.coord / 0.003);
    const c = clave(f, k);
    if (!cubetas.has(c)) cubetas.set(c, []);
    cubetas.get(c).push(f);
  }
  // por cada pareja de dueños distintos que se solapan: área encimada de cada dueño en ese plano
  const peleas = new Map();   // `${dueñoA}#${dueñoB}#ax#signo` -> { a: [caras de A], b: [caras de B], areaA, areaB }
  for (const [c, fs] of cubetas) {
    const [ax, signo, k] = c.split('|');
    const vecina = cubetas.get(`${ax}|${signo}|${Number(k) + 1}`) || [];
    const todas = fs.concat(vecina);
    for (const f of fs) {
      for (const g of todas) {
        if (g === f || g.dueño === f.dueño) continue;
        if (Math.abs(g.coord - f.coord) > TOL) continue;
        const du = Math.min(f.u1, g.u1) - Math.max(f.u0, g.u0), dv = Math.min(f.v1, g.v1) - Math.max(f.v0, g.v0);
        if (du <= 0 || dv <= 0 || du * dv < AREA_MIN) continue;
        const [p, q] = f.dueño < g.dueño ? [f, g] : [g, f];
        const kk = `${p.dueño}#${q.dueño}#${ax}#${signo}`;
        let pe = peleas.get(kk);
        if (!pe) { pe = { a: new Set(), b: new Set() }; peleas.set(kk, pe); }
        pe.a.add(p); pe.b.add(q);
      }
    }
  }
  // en cada pelea, el dueño con menos superficie encimada se adelanta (solo esos triángulos)
  const mover = new Map();    // cara -> cuánto adelantarla en su eje
  for (const pe of peleas.values()) {
    const area = (s) => { let t = 0; for (const f of s) t += f.area; return t; };
    const [chico, grande] = area(pe.a) <= area(pe.b) ? [pe.a, pe.b] : [pe.b, pe.a];
    let ref = -Infinity;
    for (const g of grande) ref = Math.max(ref, g.signo * g.coord);
    for (const f of chico) {
      const d = ref + ADELANTA - f.signo * f.coord;   // cuánto hay que avanzar para quedar 3 mm por delante
      if (d > 0) mover.set(f, Math.max(mover.get(f) || 0, d));
    }
  }
  const tocadas = new Set();
  const inv = new THREE.Matrix4();
  for (const [f, d] of mover) {
    const m = f.malla, pos = m.geometry.attributes.position;
    inv.copy(m.matrixWorld).invert();
    // el avance está en coordenadas del mundo: se pasa a las de la malla (diferencia de dos puntos transformados)
    const local = new THREE.Vector3(0, 0, 0).setComponent(f.ax, f.signo * d);
    const o = new THREE.Vector3(0, 0, 0).applyMatrix4(inv), p = local.clone().applyMatrix4(inv);
    p.sub(o);
    for (let j = 0; j < 3; j++) {
      pos.setXYZ(f.i + j, pos.getX(f.i + j) + p.x, pos.getY(f.i + j) + p.y, pos.getZ(f.i + j) + p.z);
    }
    tocadas.add(m);
  }
  for (const m of tocadas) {
    m.geometry.attributes.position.needsUpdate = true;
    m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere();
  }
  return { parejas: peleas.size, triangulos: mover.size };
}
