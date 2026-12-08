// Pieza del plató campamento: las franjas de ladrillo rojo de las murallas de Teodosio, para pegar a la cara de un muro.
// `en` es el centro de la base de la cara (espalda en z = 0; se pega 1 cm por delante). Bandas a lo largo de X de `largo` m,
// a las alturas `alturas`, con un hueco centrado de `hueco` m de ancho hasta `altoHueco` m (la puerta).
//   ['campamento-franjas', { en: [0, 0, -12.49], largo: 120, alturas: [2.2, 5.6, 9], hueco: 5.4, altoHueco: 7.4 }]
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('campamento-franjas', {
  mundo: 'medieval',
  desc: 'Franjas de ladrillo rojo para la cara de una muralla (espalda en z = 0). Hueco opcional para la puerta.',
  op: { largo: 12, alturas: [2.2, 5.6, 9], grueso: 0.5, hueco: 0, altoHueco: 0, color: '#c8573a' },
}, (o) => {
  const p = new Pieza('campamento-franjas', { tinta: 'edificio' });
  const t = tex.ladrillo({ color: o.color, filas: 3, columnas: 6, metros: 1.2 });
  for (const y of o.alturas) {
    const tramos = o.hueco > 0 && y < o.altoHueco
      ? [[-o.largo / 2, -o.hueco / 2], [o.hueco / 2, o.largo / 2]]
      : [[-o.largo / 2, o.largo / 2]];
    for (const [a, b] of tramos) p.caja({ tam: [b - a, o.grueso, 0.06], en: [(a + b) / 2, y, 0.04], textura: t });
  }
  return p.fin();
});
