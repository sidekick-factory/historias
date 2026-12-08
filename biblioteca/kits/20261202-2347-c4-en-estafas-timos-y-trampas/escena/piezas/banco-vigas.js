// banco · artesonado del techo: vigas de madera y moldura alrededor (para que el techo no sea un plano liso).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('banco-vigas', {
  mundo: 'comun',
  desc: 'Vigas de madera bajo el techo: `n` vigas a lo largo de X (`ancho` m) repartidas en `fondo` m, y moldura en el perímetro. `en` = el centro del techo (y = alto de la sala). `libre`: lista de z donde no poner viga.',
  op: { ancho: 9, fondo: 7, n: 4, canto: 0.2, color: '#8c4a22', libre: [] },
}, (o) => {
  const p = new Pieza('banco-vigas', { tinta: 'edificio' });
  const mad = tex.madera({ color: o.color });
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + ((i + 0.5) * o.fondo) / o.n;
    if (o.libre.some((l) => Math.abs(l - z) < 0.4)) continue;
    p.caja({ tam: [o.ancho, o.canto, 0.22], en: [0, -o.canto, z], textura: mad, sombra: false });
  }
  for (const s of [-1, 1]) {
    p.caja({ tam: [o.ancho, 0.12, 0.12], en: [0, -0.12, s * (o.fondo / 2 - 0.06)], textura: mad, sombra: false });
    p.caja({ tam: [0.12, 0.12, o.fondo], en: [s * (o.ancho / 2 - 0.06), -0.12, 0], textura: mad, sombra: false });
  }
  return p.fin();
});
