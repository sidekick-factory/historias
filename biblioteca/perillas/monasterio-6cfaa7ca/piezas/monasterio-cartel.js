// Pieza del plató «monasterio»: cartel grande colgado de un clavo. El ORIGEN es el clavo (centro arriba); la trasera en z = 0, mira a +Z.
// Opciones: texto 'AÑO 1', ancho 1.7, alto 0.95, fondo '#f8e9bd', colorTexto '#c4231a', borde '#2a1a2e', cuerda 0.12.
// Para torcerlo con alFotograma: piezas.cartel_ano1.rotation.z = 0.35 (gira alrededor del clavo; positivo = antihorario).
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('monasterio_cartel', {
  mundo: 'comun',
  desc: 'Cartel enorme colgado de un clavo con dos cuerdas (el origen es el clavo): gira con rotation.z.',
  op: { texto: 'YEAR 1', ancho: 1.7, alto: 0.95, fondo: '#f8e9bd', colorTexto: '#c4231a', borde: '#2a1a2e', cuerda: 0.14 },
}, (o) => {
  const p = new Pieza('monasterio_cartel');
  const w = o.ancho, h = o.alto, c = o.cuerda;
  p.caja({ tam: [w + 0.1, h + 0.1, 0.04], en: [0, -c - h - 0.05, 0.0], color: '#6e4a2c' });
  const t = tex.cartel({ texto: o.texto, color: o.colorTexto, fondo: o.fondo, borde: o.borde, ancho: 768, alto: Math.round(768 * h / w), marco: 18 });
  p.plano({ tam: [w, h], en: [0, -c - h / 2, 0.025], textura: t, letrero: true, sombra: false, funde: true });
  // cuerdas del clavo a las esquinas de arriba
  for (const s of [-1, 1]) {
    const L = Math.hypot(w * 0.4, c), ang = Math.atan2(w * 0.4, c) * 180 / Math.PI;
    p.cilindro({ radio: 0.008, alto: L, lados: 5, en: [s * w * 0.2, -c / 2, 0.03], centro: true, gira: [0, 0, s * ang], color: '#d8b36a', sombra: false });
  }
  p.esfera({ radio: 0.03, en: [0, 0, 0.03], lados: 8, color: '#4a4a60' });
  return p.fin();
});
