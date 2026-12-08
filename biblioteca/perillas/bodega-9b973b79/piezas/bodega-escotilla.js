// bodega-escotilla: tramo de cubierta (el techo de la bodega) con la escotilla abierta: por el hueco entra la luz de luna.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('bodega-escotilla', { mundo: 'comun', desc: 'Tramo de cubierta de `ancho` × `fondo` m (grosor 0,22) con un hueco de escotilla en [hx, hz] que deja pasar luz de luna; `y` = altura de la cara de abajo.', op: { ancho: 10, fondo: 3.4, hueco: 1.5, hx: 2.2, hz: 0, y: 3.2, luna: '#a9c4ff' } }, (o) => {
  const p = new Pieza('bodega-escotilla');
  const W = o.ancho, D = o.fondo, h = o.hueco, e = 0.22, y = o.y;
  const t = tex.tablones({ color: '#5a3322', vertical: false, metros: 1.6, semilla: 4 });
  const x0 = o.hx - h / 2, x1 = o.hx + h / 2, z0 = o.hz - h / 2, z1 = o.hz + h / 2;
  const tira = (xa, xb, za, zb) => p.caja({ tam: [xb - xa, e, zb - za], en: [(xa + xb) / 2, y, (za + zb) / 2], textura: t });
  tira(-W / 2, x0, -D / 2, D / 2);
  tira(x1, W / 2, -D / 2, D / 2);
  tira(x0, x1, -D / 2, z0);
  tira(x0, x1, z1, D / 2);
  // brocal elevado de la escotilla
  const b = 0.22, bh = 0.2;
  const br = (xa, xb, za, zb) => p.caja({ tam: [xb - xa, bh, zb - za], en: [(xa + xb) / 2, y + e, (za + zb) / 2], color: '#7a4a2a' });
  br(x0 - b, x1 + b, z0 - b, z0); br(x0 - b, x1 + b, z1, z1 + b); br(x0 - b, x0, z0, z1); br(x1, x1 + b, z0, z1);
  // el cielo visto por el hueco: un panel de luna que emite (sin tinta) y una luz fría que cae sobre la bodega
  p.caja({ tam: [h, 0.04, h], en: [o.hx, y + 0.5, o.hz], color: o.luna, emite: o.luna, fuerza: 1.6, tinta: false, sombra: false });
  p.luz({ en: [o.hx, y - 0.4, o.hz], color: o.luna, fuerza: 1.7, alcance: 7.5 });
  return p.fin();
});
