// Pila de carpetas y resmas «TOP SECRET». Base fija en y = 0: escalarla en Y (piezas.pila1.scale.y = k) la hace crecer desde el suelo.
// En reposo está a su altura completa (`alto`); el plano la muestra pequeña con escala.y < 1.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const COLORES = ['#f2c230', '#e0342f', '#2a6fdb', '#17a398', '#f7f1dc', '#8a3fd0', '#f2c230', '#e0342f'];

registrar('sdinet_pila', {
  mundo: 'comun',
  desc: 'Pila alta de carpetas y resmas con etiquetas TOP SECRET; base fija, para crecer escalando Y.',
  op: { alto: 3.0, ancho: 0.7, fondo: 0.5, semilla: 1, sello: true },
}, (o) => {
  const p = new Pieza('sdinet_pila');
  const r = util.azar(o.semilla);
  let y = 0, i = 0;
  // zócalo de palé para que no parezca flotar
  p.caja({ tam: [o.ancho + 0.1, 0.06, o.fondo + 0.08], en: [0, 0, 0], color: '#8a4a26' });
  y = 0.06;
  while (y < o.alto - 0.02) {
    const e = Math.min(r.entre(0.07, 0.13), o.alto - y);
    const w = o.ancho * r.entre(0.88, 1.04), d = o.fondo * r.entre(0.9, 1.04);
    const dx = r.entre(-0.035, 0.035), dz = r.entre(-0.03, 0.03);
    const c = COLORES[(i + Math.floor(r() * 3)) % COLORES.length];
    const etiqueta = o.sello && i % 3 === 1;
    p.caja({ tam: [w, e, d], en: [dx, y, dz], gira: etiqueta ? 0 : r.entre(-4, 4), color: c });
    if (etiqueta) {
      p.cartel({ texto: 'TOP SECRET', tam: [Math.min(0.34, w * 0.6), Math.min(0.075, e * 0.8)], en: [dx + r.entre(-0.1, 0.1), y + e / 2, dz + d / 2 + 0.004], fondo: '#d11f1f', colorTexto: '#ffffff', borde: '#7a0d0d' });
    } else if (r() < 0.45) {
      // hoja que sobresale por un lado: rompe la línea recta
      p.caja({ tam: [w * 0.5, 0.012, d * 0.7], en: [dx + w * 0.38 * r.signo(), y + e * 0.5, dz + r.entre(-0.05, 0.05)], gira: r.entre(-12, 12), color: '#fffaf0', tinta: false });
    }
    y += e; i++;
  }
  p.caja({ tam: [o.ancho * 0.8, 0.012, o.fondo * 0.7], en: [r.entre(-0.03, 0.03), y, 0], gira: r.entre(-15, 15), color: '#fffaf0' });
  return p.fin();
});
