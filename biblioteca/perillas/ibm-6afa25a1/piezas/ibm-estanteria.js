// Pieza del plató ibm: estantería metálica de almacén (postes azules, largueros naranjas) con cajas de PC.
import { Pieza, registrar } from '../motor/src/motor.js';

const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

registrar('ibm_estanteria', {
  mundo: 'actual',
  desc: 'Estantería de palés de almacén (4 × 0,9 m en planta por defecto): postes azules, largueros naranjas, cajas de cartón en los niveles. Frente a +Z.',
  op: { ancho: 3.6, fondo: 0.9, niveles: 3, alto: 4.2, semilla: 1, poste: '#1f57c9', larguero: '#f08a1c' },
}, (o) => {
  const p = new Pieza('ibm_estanteria');
  const r = azar(Math.round(o.semilla * 733) + 5);
  const W = o.ancho, D = o.fondo, H = o.alto;
  for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) p.caja({ tam: [0.1, H, 0.08], en: [x, 0, z], color: o.poste });
  for (let n = 0; n < o.niveles; n++) {
    const y = 0.35 + n * ((H - 0.6) / o.niveles);
    for (const z of [-D / 2, D / 2]) p.caja({ tam: [W, 0.12, 0.06], en: [0, y, z], color: o.larguero });
    p.caja({ tam: [W - 0.1, 0.03, D - 0.1], en: [0, y + 0.12, 0], color: '#8e5d2e', sombra: false });
    const alto = (H - 0.6) / o.niveles - 0.25;
    let x = -W / 2 + 0.12;
    while (x < W / 2 - 0.4) {
      const w = 0.55 + r() * 0.3;
      if (x + w > W / 2 - 0.1) break;
      if (r() > 0.18) {
        const h = Math.min(alto, 0.4 + r() * 0.35);
        p.caja({ tam: [w - 0.03, h, D - 0.2], en: [x + w / 2, y + 0.15, 0], color: r() > 0.5 ? '#e6a85a' : '#f0b366' });
        p.cartel({ texto: 'PC', tam: [0.26, 0.16], en: [x + w / 2 + 0.05, y + 0.15 + h * 0.55, (D - 0.2) / 2 + 0.006], fondo: '#fff6dc', colorTexto: '#1f4fbf', borde: '#1f4fbf' });
      }
      x += w + 0.04;
    }
  }
  // arriostrado
  for (const z of [-D / 2, D / 2]) p.caja({ tam: [0.05, H, 0.04], en: [-W / 2 + 0.07, 0, z], color: o.poste, sombra: false });
  return p.fin();
});
