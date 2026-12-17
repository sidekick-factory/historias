// Pieza del plató «monasterio»: vigas de madera para el techo. Origen = centro del techo en planta, y = altura del techo (cuelgan hacia abajo).
// Opciones: ancho 6.6, fondo 5.6, n 4, color '#5a3318'.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('monasterio_vigas', {
  mundo: 'comun',
  desc: 'Vigas de madera cruzando el techo de lado a lado (n vigas repartidas en el fondo) con una viga maestra.',
  op: { ancho: 6.6, fondo: 5.6, n: 4, color: '#5a3318' },
}, (o) => {
  const p = new Pieza('monasterio_vigas');
  const mad = tex.madera({ color: o.color });
  for (let i = 0; i < o.n; i++) {
    const z = -o.fondo / 2 + (o.fondo * (i + 0.5)) / o.n;
    p.caja({ tam: [o.ancho, 0.24, 0.22], en: [0, -0.24, z], textura: mad, funde: i > 0 });
  }
  p.caja({ tam: [0.2, 0.2, o.fondo], en: [0, -0.44, 0], textura: mad });
  return p.fin();
});
