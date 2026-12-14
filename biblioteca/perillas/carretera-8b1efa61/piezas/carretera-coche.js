// carretera_coche: un coche de noche que mira a +Z (hacia la cámara) con los dos faros encendidos y bien grandes.
// El grupo se mueve entero con alFotograma (id 'coche'). partes: faro_i, faro_d (halos; `visible` los apaga), haz.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('carretera_coche', { mundo: 'comun', desc: 'Coche con faros muy visibles, de frente a +Z.', op: { color: '#e8452c', halo: 1, luz: true } }, (o) => {
  const p = new Pieza('carretera_coche');
  p.pon(hacer('coche', { color: o.color, faros: true, luz: false }), { gira: 90 });
  for (const [n, s] of [['faro_i', -1], ['faro_d', 1]]) {
    const f = p.parte(n, { en: [s * 0.56, 0.62, 2.06] });
    f.esfera({ radio: 0.2 * o.halo, emite: '#fff2b0', fuerza: 7, tinta: false, sombra: false, lados: 10 });
    f.esfera({ radio: 0.45 * o.halo, emite: '#ffe9a0', fuerza: 2.2, tinta: false, sombra: false, lados: 10 });
  }
  if (o.luz) p.luz({ en: [0, 0.8, 4.5], color: '#fff0c0', fuerza: 3.2, alcance: 16 });
  return p.fin();
});
