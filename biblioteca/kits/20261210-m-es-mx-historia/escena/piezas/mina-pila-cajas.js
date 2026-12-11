// mina_pila_cajas — pila de cajas de madera de embalaje, con cuadros enmarcados apoyados y rótulos estarcidos.
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';

registrar('mina_pila_cajas', { mundo: 'comun', desc: 'Pila de cajas de embalaje (hasta ~1,7 m) con lienzos apoyados. `ancho` 2 m, `niveles` 1-3, `semilla`.', op: { ancho: 2.0, niveles: 3, semilla: 1, lienzos: true } }, (o) => {
  const p = new Pieza('mina_pila_cajas');
  const r = util.azar(o.semilla);
  const cols = ['#c98a45', '#b9733a', '#d9a05a', '#a9632e'];
  let y = 0;
  for (let n = 0; n < o.niveles; n++) {
    const h = 0.5 + r() * 0.15;
    const k = Math.max(1, Math.round(o.ancho / (0.85)) - n);
    const w = (o.ancho - 0.1) / k;
    const x0 = -o.ancho / 2 + w / 2 + (n % 2) * 0.12;
    for (let i = 0; i < k; i++) {
      const d = 0.7 + r() * 0.15;
      p.pon(hacer('caja', { tam: [w - 0.02, h, d], color: cols[(i + n * 2 + o.semilla) % cols.length] }), { en: [x0 + i * w, y, (r() - 0.5) * 0.08], gira: (r() - 0.5) * 8 });
      if (r() < 0.55) p.cartel({ texto: ['KUNST', 'A-' + (10 + Math.floor(r() * 80)), 'VORSICHT', 'N°' + Math.floor(r() * 900 + 100)][Math.floor(r() * 4)], tam: [w * 0.55, 0.14], en: [x0 + i * w, y + h * 0.5, d / 2 + 0.03], fondo: '#f4ecd0', colorTexto: '#b3202c', borde: '#4a2a14' });
    }
    y += h;
  }
  if (o.lienzos) {
    p.pon(hacer('mina_lienzo', { ancho: 0.7, alto: 0.9, semilla: o.semilla }), { en: [-o.ancho / 2 + 0.55, 0.52, 0.52], gira: [-9, 8, 0] });
    p.pon(hacer('mina_lienzo', { ancho: 0.55, alto: 0.7, semilla: o.semilla + 2, marco: '#f2c230' }), { en: [o.ancho / 2 - 0.25, 0.42, 0.62], gira: [-12, -14, 0] });
  }
  return p.fin();
});
