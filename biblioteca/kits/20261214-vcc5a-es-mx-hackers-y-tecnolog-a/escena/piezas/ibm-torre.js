// Piezas del plató ibm: torre de cajas de cartón con rótulo «PC» y palé de madera.
import { Pieza, registrar } from '../motor/src/motor.js';

const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

function pale(p, w, d, x = 0, z = 0) {
  const madera = '#c58a4a', oscura = '#8e5d2e';
  for (const dx of [-1, 0, 1]) p.caja({ tam: [0.12, 0.11, d], en: [x + dx * (w / 2 - 0.06), 0.0, z], color: oscura });
  for (let i = 0; i < 5; i++) p.caja({ tam: [w, 0.025, 0.14], en: [x, 0.11, z - d / 2 + 0.07 + i * ((d - 0.14) / 4)], color: madera });
}

registrar('ibm_pale', { mundo: 'actual', desc: 'Palé de madera de 1,2 × 0,9 m (alto 0,14).', op: { ancho: 1.2, fondo: 0.9 } }, (o) => {
  const p = new Pieza('ibm_pale');
  pale(p, o.ancho, o.fondo);
  return p.fin();
});

registrar('ibm_torre', {
  mundo: 'actual',
  desc: 'Torre de cajas de cartón de PC (cada una 0,7 × 0,5 × 0,55 m) sobre palé, con cinta y rótulo «PC» en la cara +Z. Cambia con semilla.',
  op: { cols: 2, filas: 4, prof: 1, texto: 'PC', semilla: 1, pale: true, color: '#e6a85a', rotulo: '#1f4fbf' },
}, (o) => {
  const p = new Pieza('ibm_torre');
  const r = azar(Math.round(o.semilla * 977) + 13);
  const bw = 0.7, bh = 0.5, bd = 0.55;
  const base = o.pale ? 0.14 : 0;
  if (o.pale) pale(p, bw * o.cols + 0.1, bd * o.prof + 0.1, 0, 0);
  const x0 = -(o.cols - 1) * bw / 2;
  const z0 = -(o.prof - 1) * bd / 2;
  const tonos = [o.color, '#f0b366', '#d89a4a', '#e6a85a'];
  for (let f = 0; f < o.filas; f++) {
    for (let k = 0; k < o.prof; k++) {
      for (let c = 0; c < o.cols; c++) {
        const jx = (r() - 0.5) * 0.04, jz = (r() - 0.5) * 0.04;
        const x = x0 + c * bw + jx, z = z0 + k * bd + jz, y = base + f * bh;
        const col = tonos[Math.floor(r() * tonos.length)];
        p.caja({ tam: [bw - 0.02, bh - 0.015, bd - 0.02], en: [x, y, z], color: col });
        p.caja({ tam: [0.1, 0.012, bd - 0.02], en: [x, y + bh - 0.012, z], color: '#e6d3a8', sombra: false });   // cinta
        if (k === o.prof - 1) {
          p.cartel({ texto: o.texto, tam: [0.32, 0.2], en: [x + 0.12, y + bh * 0.55, z + bd / 2 - 0.007], fondo: '#fff6dc', colorTexto: o.rotulo, borde: o.rotulo });
          p.caja({ tam: [0.05, bh - 0.02, 0.012], en: [x - 0.18, y + 0.005, z + bd / 2 - 0.016], color: '#e6d3a8', sombra: false });
        }
      }
    }
  }
  return p.fin();
});
