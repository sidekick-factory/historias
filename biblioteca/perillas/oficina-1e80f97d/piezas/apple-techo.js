// Techo de oficina con paneles luminosos (partes.paneles) y vigas finas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('apple_techo', {
  mundo: 'actual',
  desc: 'Paneles luminosos de techo (rejilla de `nx`×`nz` paneles) sobre una retícula blanca; origen en el centro de la sala, y = altura del techo (`alto`). partes.paneles: se oculta (visible = false) para la oficina de noche con las luces apagadas.',
  op: { ancho: 12, fondo: 8, alto: 4.4, nx: 4, nz: 4, fuerza: 1.2 },
}, (o) => {
  const p = new Pieza('apple_techo');
  const dx = o.ancho / o.nx, dz = o.fondo / o.nz;
  const y = o.alto - 0.05;
  p.caja({ tam: [o.ancho, 0.04, o.fondo], en: [0, y - 0.01, 0], color: '#e9edf5', sombra: false, tinta: false });
  const pa = p.parte('paneles');
  for (let i = 0; i < o.nx; i++) for (let k = 0; k < o.nz; k++) {
    pa.caja({ tam: [dx - 0.22, 0.02, dz - 0.22], en: [-o.ancho / 2 + dx * (i + 0.5), y - 0.035, -o.fondo / 2 + dz * (k + 0.5)], color: '#ffffff', emite: '#fffaf0', fuerza: o.fuerza, sombra: false, tinta: false });
  }
  return p.fin();
});
