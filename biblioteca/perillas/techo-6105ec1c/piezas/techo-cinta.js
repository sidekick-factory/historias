// Plató «techo»: el carrete en la mano del obrero y la cinta amarilla que baja por la escotilla.
import { Pieza, registrar, THREE } from '../motor/src/motor.js';

registrar('techo_cinta', {
  mundo: 'comun',
  desc: 'Cinta métrica: carrete en `carrete` [x,y,z] (en la mano), un tramo de cinta del carrete a la `boca` de la escotilla y la cinta que baja `baja` m por dentro. Ponla con en: [0,0,0] (las coordenadas son las del plató). partes.carrete (rotation.z gira), partes.tramo (largo 1 en +X: se tiende con tiende(partes.tramo, a, b)), partes.cinta (pivote en la boca: scale.y la desenrolla).',
  op: { carrete: [-0.55, 10.7, 2.1], boca: [0, 10.15, 1.8], baja: 2.6, ancho: 0.07, color: '#ffd21a', carcasa: '#e0362c' },
}, (o) => {
  const p = new Pieza('techo_cinta');
  const rc = 0.16, [cx, cy, cz] = o.carrete, [bx, by, bz] = o.boca;
  const car = p.parte('carrete', { en: [cx, cy, cz] });
  car.cilindro({ radio: rc, alto: 0.09, lados: 20, gira: [90, 0, 0], centro: true, color: o.carcasa });
  car.cilindro({ radio: rc * 0.75, alto: 0.02, lados: 20, en: [0, 0, 0.05], gira: [90, 0, 0], centro: true, color: o.color, funde: true });
  car.cilindro({ radio: rc * 0.3, alto: 0.03, lados: 12, en: [0, 0, 0.06], gira: [90, 0, 0], centro: true, color: '#2b2d38' });
  car.caja({ tam: [0.035, rc * 0.8, 0.03], en: [0, 0, 0.075], centro: true, color: '#2b2d38', funde: true });
  car.cilindro({ radio: 0.025, alto: 0.08, lados: 8, en: [0, rc * 0.75, 0.11], gira: [90, 0, 0], centro: true, color: '#f6f3ea' });
  // tramo del carrete a la boca: geometría de 1 m a lo largo de +X (se orienta y estira al final)
  const a = [cx, cy - rc, cz + 0.02];
  const tr = p.parte('tramo', { en: a });
  tr.caja({ tam: [1, o.ancho, 0.012], en: [0.5, -o.ancho / 2, 0], color: o.color, emite: o.color, fuerza: 0.15 });
  // cinta que baja por la escotilla
  const c = p.parte('cinta', { en: [bx, by, bz] });
  c.caja({ tam: [o.ancho, o.baja, 0.012], en: [0, -o.baja, 0], color: o.color, emite: o.color, fuerza: 0.15 });
  for (let y = 0.2; y < o.baja; y += 0.2) c.caja({ tam: [o.ancho * 0.5, 0.015, 0.006], en: [-o.ancho * 0.2, -y, 0.008], color: '#1d1b26', tinta: false, sombra: false });
  const g = p.fin();
  const v = new THREE.Vector3(bx - a[0], by - a[1], bz - a[2]);
  const t = g.userData.partes.tramo;
  t.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), v.clone().normalize());
  t.scale.set(Math.max(0.05, v.length()), 1, 1);
  return g;
});
