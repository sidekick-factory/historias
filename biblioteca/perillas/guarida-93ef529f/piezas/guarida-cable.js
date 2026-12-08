// Cable telefónico negro grueso que sigue `puntos` (en el mundo: `en` [0,0,0]), con `cintas` anillos de color y una clavija
// en cada extremo.
import { Pieza, THREE, registrar } from '../motor/src/motor.js';

registrar('guarida_cable', {
  mundo: 'comun',
  desc: 'Cable negro grueso por una lista de puntos [x,y,z], con cintas de color y clavijas.',
  op: { puntos: [[0, 0.04, 0], [1, 0.04, 0.5], [2, 0.04, 0]], radio: 0.04, cintas: 6, color: '#15151c', cinta: '#ffd23f' },
}, (o) => {
  const p = new Pieza('guarida_cable');
  p.tubo({ puntos: o.puntos, radio: o.radio, lados: 8, color: o.color });
  const curva = new THREE.CatmullRomCurve3(o.puntos.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'catmullrom', 0.4);
  for (let i = 0; i < o.cintas; i++) {
    const k = (i + 0.7) / (o.cintas + 0.4) * 0.92;
    const a = curva.getPoint(k), b = curva.getPoint(Math.min(1, k + 0.012));
    p.tubo({ puntos: [[a.x, a.y, a.z], [b.x, b.y, b.z]], radio: o.radio * 1.3, lados: 8, curva: false, color: i % 2 ? '#ff4fd8' : o.cinta, tapas: false });
  }
  // clavija beige en la punta final
  const f = curva.getPoint(1), f2 = curva.getPoint(0.97);
  const d = new THREE.Vector3().subVectors(f, f2).normalize();
  p.tubo({ puntos: [[f.x, f.y, f.z], [f.x + d.x * 0.05, f.y + d.y * 0.05, f.z + d.z * 0.05]], radio: o.radio * 1.5, lados: 6, curva: false, color: '#e4dac0' });
  return p.fin();
});
