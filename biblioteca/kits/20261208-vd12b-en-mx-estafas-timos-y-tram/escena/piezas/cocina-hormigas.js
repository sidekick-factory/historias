// Fila de hormigas de dibujo que van por un camino sobre la mesa hasta el charco de miel (anima: función pura de t).
import { Pieza, registrar, THREE } from '../motor/src/motor.js';

const CUERPO = '#2e2438';

/** Una hormiga mirando a +X (unos 7,5 cm), con las patas en dos partes que se balancean. */
function hormiga(p, nombre, k) {
  const h = p.parte(nombre, { en: [0, 0, 0] });
  // abdomen, pecíolo y cabeza
  h.esfera({ radio: 0.0145, en: [-0.023, 0.017, 0], escala: [1.4, 0.92, 1.05], color: CUERPO, gira: [0, 0, 12] });
  h.esfera({ radio: 0.0042, en: [-0.019, 0.025, 0.0075], color: '#ffffff', tinta: false, sombra: false, funde: true });
  h.esfera({ radio: 0.0078, en: [0.005, 0.015, 0], escala: [1.45, 0.9, 0.9], color: CUERPO });
  h.esfera({ radio: 0.0115, en: [0.026, 0.019, 0], color: CUERPO });
  for (const s of [-1, 1]) {
    h.esfera({ radio: 0.0046, en: [0.032, 0.024, s * 0.0062], color: '#ffffff', tinta: false, funde: true });
    h.esfera({ radio: 0.0023, en: [0.0362, 0.0247, s * 0.0068], color: '#120e18', tinta: false, funde: true });
    h.tubo({ puntos: [[0.031, 0.028, s * 0.004], [0.04, 0.047, s * 0.01], [0.056, 0.043, s * 0.019]], radio: 0.0015, color: CUERPO, lados: 5 });
  }
  // patas: A = delantera y trasera de un lado + la del medio del otro; B, al revés
  const piv = [0.005, 0.013, 0];
  const pa = h.parte(nombre + 'a', { en: piv }), pb = h.parte(nombre + 'b', { en: piv });
  const patas = [[0.006, 0.026, 0.024], [0.0, 0.003, 0.03], [-0.006, -0.022, 0.026]];
  patas.forEach(([x0, xr, xf], i) => {
    for (const s of [-1, 1]) {
      const destino = ((i % 2 === 0) === (s > 0)) ? pa : pb;
      destino.tubo({ puntos: [[x0, 0, s * 0.004], [xr, 0.009, s * 0.022], [xr + (xf - xr) * 0.35 + (xr - x0) * 0.2, -0.0125, s * xf]], radio: 0.0017, color: CUERPO, lados: 5, curva: false });
    }
  });
  return h;
}

registrar('cocina_hormigas', {
  mundo: 'comun',
  desc: 'Fila de hormigas negras de dibujo (7,5 cm) que avanzan solas por un camino [[x, z], ...] sobre una superficie (y = 0 del origen) hasta un charco, más unas cuantas bebiendo en el charco. partes.h0..hN (cada una con sus patas hNa / hNb).',
  op: {
    camino: [[-0.74, 0.0], [-0.6, 0.05], [-0.45, 0.15], [-0.3, 0.2], [-0.15, 0.17], [-0.04, 0.145], [0.08, 0.16], [0.2, 0.165], [0.32, 0.11], [0.37, 0.0], [0.33, -0.12], [0.24, -0.2]],
    charco: [0.03, 0.05], radioCharco: 0.09, bebiendo: [165, 205, 245],
    vel: 0.11, separa: 0.092,
  },
}, (o) => {
  const p = new Pieza('cocina_hormigas');
  const curva = new THREE.CatmullRomCurve3(o.camino.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.4);
  const L = curva.getLength();
  const n = Math.max(1, Math.floor(L / o.separa));
  const ciclo = n * o.separa;
  const marchan = [];
  for (let i = 0; i < n; i++) marchan.push(hormiga(p, 'h' + i, i));
  const beben = o.bebiendo.map((a, j) => hormiga(p, 'h' + (n + j), n + j));
  // posición de reposo: cada una en su sitio de t = 0 (para que el encuadre la vea donde toca)
  const _pt = new THREE.Vector3(), _tg = new THREE.Vector3();
  const coloca = (g, u, t, i) => {
    const s = Math.min(Math.max(u, 0), L);
    curva.getPointAt(s / L, _pt); curva.getTangentAt(s / L, _tg);
    const lado = Math.sin(t * 3.1 + i * 1.7) * 0.004;
    g.position.set(_pt.x - _tg.z * lado, 0.0, _pt.z + _tg.x * lado);
    g.rotation.set(0, Math.atan2(-_tg.z, _tg.x) + Math.sin(t * 5 + i) * 0.08, 0);
    const k = Math.min(1, Math.max(0, u / 0.045), Math.max(0, (L - u) / 0.045));
    g.scale.setScalar(k < 0.001 ? 0.0001 : k);
    g.visible = u >= 0 && u <= L;
  };
  const patas = (g, t, i, fr) => {
    const a = Math.sin(t * fr + i * 0.9) * 0.38;
    g.userData.partes = g.userData.partes || {};
    const pa = g.children.find((c) => c.name === g.name + 'a'), pb = g.children.find((c) => c.name === g.name + 'b');
    if (pa) pa.rotation.y = a;
    if (pb) pb.rotation.y = -a;
    g.position.y = Math.abs(Math.sin(t * fr + i * 0.9)) * 0.0025 + 0.001;
  };
  p.anima((t, g) => {
    const P = g.userData.partes;
    for (let i = 0; i < n; i++) {
      const h = P['h' + i]; if (!h) continue;
      let u = (t * o.vel + (n - 1 - i) * o.separa) % ciclo;
      coloca(h, u, t, i);
      patas(h, t, i, 26);
    }
    o.bebiendo.forEach((ang, j) => {
      const h = P['h' + (n + j)]; if (!h) return;
      const a = (ang * Math.PI) / 180;
      const x = o.charco[0] + Math.cos(a) * o.radioCharco, z = o.charco[1] + Math.sin(a) * o.radioCharco;
      h.position.set(x, 0, z);
      h.rotation.set(0, Math.atan2(Math.sin(a), -Math.cos(a)) + Math.sin(t * 2.3 + j * 2) * 0.18, 0);
      h.scale.setScalar(1);
      h.visible = true;
      patas(h, t * 0.35, j + 3, 26);
    });
  });
  const g = p.fin();
  // reposo: el estado de t = 0 (sin esto, todas nacerían en el origen)
  for (const f of g.userData.anima) f(0, g);
  return g;
});
