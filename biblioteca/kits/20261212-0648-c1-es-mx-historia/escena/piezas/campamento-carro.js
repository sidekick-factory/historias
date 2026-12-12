// campamento_carro — el carro de Knox: carro de dos ruedas con un cañón atado encima y sacos de pólvora detrás
// (campamento, Cambridge, 1775). Avanza hacia +X; partes.rueda_izq / rueda_der giran en rotation.z (−distancia / 0,55).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('campamento_carro', { mundo: 'medieval', desc: 'Carro con un cañón encima y sacos detrás; avanza hacia +X; partes.rueda_izq / rueda_der (heredadas del carro).', op: { color: '#8f5f33', cano: '#b98a3a' } }, (o) => {
  const p = new Pieza('campamento_carro');
  const carro = hacer('carro', { color: o.color, carga: null });
  const canon = hacer('canon', { color: o.cano, balas: false });
  p.pon(carro, {});
  // el cañón va atado a la caja (suelo del carro a ≈ 0,8 m), con la boca hacia delante
  p.pon(canon, { en: [-0.1, 0.8, 0], escala: 0.86 });
  p.pon(hacer('fardo', { n: 3, semilla: 4 }), { en: [-0.9, 0.8, 0.1], escala: 0.62 });
  // cuerdas
  for (const x of [-0.5, 0.15]) p.caja({ tam: [0.05, 0.62, 1.12], en: [x - 0.1, 0.8, 0], color: '#5b4126', sombra: false });
  const g = p.fin();
  Object.assign(g.userData.partes, carro.userData.partes);
  return g;
});
