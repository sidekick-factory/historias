// Techo del laboratorio: rejilla de fluorescentes. Con luz de día están encendidos (tubos que emiten y dos charcos de luz fría);
// con la luz de noche (la del preajuste `noche`) se apagan solos y quedan tubos pálidos.
// `en` es la altura del techo. Opciones: nx, nz, dx, dz, luces, fuerza.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('lab_techo', {
  mundo: 'actual',
  desc: 'Rejilla de fluorescentes colgados del techo (y = 0 es el techo). Se encienden de día y se apagan solos con la luz de noche.',
  op: { nx: 3, nz: 2, dx: 3.9, dz: 3.6, luces: 2, fuerza: 1.5 },
}, (o) => {
  const p = new Pieza('lab_techo');
  const on = p.parte('encendidos', { en: [0, 0, 0] }), off = p.parte('apagados', { en: [0, 0, 0] });
  const luces = [];
  // conducto de aire a lo largo del techo y bandeja de cables con cables colgando
  p.cilindro({ radio: 0.2, alto: 11.6, centro: true, gira: [0, 0, 90], lados: 14, en: [0, -0.3, -2.7], color: '#9fb4d6' });
  for (let i = -2; i <= 2; i++) p.cilindro({ radio: 0.215, alto: 0.07, centro: true, gira: [0, 0, 90], lados: 14, en: [i * 2.3, -0.3, -2.7], color: '#5f7bb0', funde: false });
  p.caja({ tam: [11.6, 0.06, 0.5], en: [0, -0.2, 2.3], color: '#3b4260' });
  for (let i = 0; i < 6; i++) p.tubo({ puntos: [[-4.5 + i * 1.9, -0.2, 2.3], [-4.4 + i * 1.9, -0.55, 2.35], [-4.2 + i * 1.9 + (i % 2) * 0.3, -0.75, 2.4]], radio: 0.015, color: ['#e83a8a', '#4db8ff', '#ffd23f', '#49ffa1', '#e83a4a', '#c49bff'][i], tapas: true });

  let n = 0;
  for (let i = 0; i < o.nx; i++) for (let j = 0; j < o.nz; j++) {
    const x = (i - (o.nx - 1) / 2) * o.dx, z = (j - (o.nz - 1) / 2) * o.dz;
    p.caja({ tam: [1.3, 0.07, 0.34], en: [x, -0.1, z], color: '#d9dde6' });
    p.caja({ tam: [0.06, 0.12, 0.06], en: [x - 0.5, -0.04, z], color: '#8d96a6', funde: true });
    p.caja({ tam: [0.06, 0.12, 0.06], en: [x + 0.5, -0.04, z], color: '#8d96a6', funde: true });
    for (const dz of [-0.07, 0.07]) {
      on.cilindro({ radio: 0.022, alto: 1.2, centro: true, gira: [0, 0, 90], lados: 8, en: [x, -0.15, z + dz], emite: '#f4fbff', fuerza: 2.2, sombra: false, tinta: false });
      off.cilindro({ radio: 0.022, alto: 1.2, centro: true, gira: [0, 0, 90], lados: 8, en: [x, -0.15, z + dz], color: '#c5cde0', sombra: false, tinta: false });
    }
    if (n < o.luces) { luces.push(p.luz({ en: [x, -0.5, z], color: '#e3f1ff', fuerza: o.fuerza, alcance: 8 })); n++; }
  }
  p.anima((t, g) => {
    const L = []; g.traverse((x) => { if (x.isLight) L.push(x); });
    // de día las luces puntuales cuentan a 0,55; con la luz de noche, enteras: así se sabe si es de noche
    const noche = L.length && L[0].userData.fuerza > 0 && L[0].intensity / L[0].userData.fuerza > 0.9;
    for (const l of L) if (noche) l.intensity = 0;
    g.userData.partes.encendidos.visible = !noche;
    g.userData.partes.apagados.visible = !!noche;
  });
  return p.fin();
});
