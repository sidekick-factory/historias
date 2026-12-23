// Ambulancia: furgoneta blanca con franja y cruz roja, barra de luces con sirena que alterna y luz roja que parpadea.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('hospital_ambulancia', {
  mundo: 'actual',
  desc: 'Ambulancia de 5 × 1,9 m y 2,6 de alto a lo largo de X, morro hacia +X (se ve de costado). Rotula AMBULANCIA, franja y cruz roja; barra de sirena en el techo (partes.sirena_a roja / sirena_b azul, alternan solas). Ruedas en partes (rueda_di, rueda_dd, rueda_ti, rueda_td: rotation.z).',
  op: { texto: 'AMBULANCIA', luz: true, faros: false },
}, (o) => {
  const p = new Pieza('hospital_ambulancia');
  const W = 1.9;
  const f = hacer('furgoneta', { color: '#ffffff', rotulo: o.texto, colorRotulo: '#d62f2f', faros: o.faros });
  p.pon(f);
  for (const s of [-1, 1]) {
    // franja roja continua en los dos costados, por encima de las ruedas
    p.caja({ tam: [4.9, 0.16, 0.02], en: [0, 0.84, s * (W / 2 + 0.014)], color: '#d62f2f', funde: true });
    // cruz roja sobre disco blanco
    p.cilindro({ radio: 0.3, alto: 0.02, lados: 18, gira: [90, 0, 0], en: [0.66, 1.52, s * (W / 2 + 0.014)], color: '#ffffff', funde: true });
    p.caja({ tam: [0.36, 0.11, 0.02], centro: true, en: [0.66, 1.52, s * (W / 2 + 0.028)], color: '#d62f2f', funde: true });
    p.caja({ tam: [0.11, 0.36, 0.02], centro: true, en: [0.66, 1.52, s * (W / 2 + 0.028)], color: '#d62f2f', funde: true });
  }
  // barra de luces
  p.caja({ tam: [0.34, 0.07, 1.5], en: [0.2, 2.2, 0], color: '#2b303c' });
  p.caja({ tam: [0.3, 0.09, 1.46], en: [0.2, 2.27, 0], color: '#ffffff', funde: true });
  const a = p.parte('sirena_a', { en: [0.2, 2.34, 0.4] }), b = p.parte('sirena_b', { en: [0.2, 2.34, -0.4] });
  a.caja({ tam: [0.28, 0.16, 0.56], emite: '#ff2d2d', fuerza: 3.6, sombra: false });
  b.caja({ tam: [0.28, 0.16, 0.56], emite: '#3d7bff', fuerza: 3.6, sombra: false });
  p.caja({ tam: [0.06, 0.1, 0.2], en: [0.2, 2.34, 0], color: '#ffffff', funde: true });
  // puertas traseras y matrícula
  p.caja({ tam: [0.04, 1.3, 0.02], en: [-2.5, 0.75, 0], color: '#9aa3b0', sombra: false });
  if (o.luz) p.luz({ en: [0.4, 2.8, 0.2], color: '#ff4a4a', fuerza: 2.2, alcance: 11, parpadea: 0.5 });
  p.anima((t, g) => {
    const k = Math.floor(t * 6) % 2 === 0, pa = g.userData.partes;
    if (pa.sirena_a) { pa.sirena_a.visible = k; pa.sirena_b.visible = !k; }
  });
  const g = p.fin();
  g.userData.partes = { ...f.userData.partes, ...g.userData.partes };
  return g;
});
