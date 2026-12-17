// Pieza del plató «monasterio»: la estrella grande y brillante de la ventana. Origen = su CENTRO; mira a +Z. Late sola (anima).
// Opciones: radio 0.36, color '#fff3b0', halo '#ffb53a', luz true, fuerza 0.9.
import { Pieza, registrar } from '../motor/src/motor.js';

const forma = (R, n = 8) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 + Math.PI / 2;
    const largo = i % 2 === 0 ? (i % 4 === 0 ? R : R * 0.62) : R * 0.2;
    pts.push([Math.cos(a) * largo, Math.sin(a) * largo]);
  }
  return pts;
};

registrar('monasterio_estrella', {
  mundo: 'comun',
  desc: 'Estrella de ocho puntas que emite con halo y un charco de luz amarillo; late sola. Origen en el centro.',
  op: { radio: 0.36, color: '#fff3b0', halo: '#ffb53a', luz: true, fuerza: 0.9 },
}, (o) => {
  const p = new Pieza('monasterio_estrella');
  const R = o.radio;
  p.extrusion({ forma: forma(R * 1.55), fondo: 0.02, en: [0, 0, -0.04], gira: [0, 0, 22.5], color: o.halo, emite: o.halo, fuerza: 1.1, tinta: false, sombra: false });
  p.extrusion({ forma: forma(R * 1.2), fondo: 0.02, en: [0, 0, -0.02], color: '#ffd35a', emite: '#ffd35a', fuerza: 1.7, tinta: false, sombra: false });
  p.extrusion({ forma: forma(R), fondo: 0.03, en: [0, 0, 0], color: o.color, emite: o.color, fuerza: 2.8, tinta: false, sombra: false });
  p.esfera({ radio: R * 0.2, en: [0, 0, 0.03], lados: 10, color: '#ffffff', emite: '#ffffff', fuerza: 3, tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, 0, 0.5], color: '#ffe9a8', fuerza: o.fuerza, alcance: 3.4 });
  p.anima((t, g) => { const k = 1 + 0.07 * Math.sin(t * 3.1); g.scale.set(k, k, 1); g.rotation.z = 0.05 * Math.sin(t * 1.3); });
  return p.fin();
});
