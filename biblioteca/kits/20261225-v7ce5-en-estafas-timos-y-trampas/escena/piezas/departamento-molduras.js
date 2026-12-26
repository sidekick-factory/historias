// Pieza: molduras de una sala: cornisa de techo en tres paredes, friso (rail) a media altura y cenefa. Origen en el centro de la sala.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('departamento_molduras', {
  mundo: 'comun',
  desc: 'Cornisa de techo y friso de madera en las paredes fondo, izquierda y derecha de una sala. Con `hueco: [z0, z1]` parte el friso de la derecha en el balcón.',
  op: { ancho: 6, fondo: 5.5, alto: 3.2, cornisa: '#f7efd8', friso: '#7a3f22', frisoY: 0.98, hueco: [-2.55, -1.05] },
}, (o) => {
  const p = new Pieza('departamento_molduras', { tinta: 'edificio' });
  const W = o.ancho / 2, D = o.fondo / 2, H = o.alto, e = 0.015;
  const c = (tam, en) => p.caja({ tam, en, color: o.cornisa, sombra: false });
  // el suelo sigue hacia la cámara (el plató no tiene pared de frente): mismas tablas, mismas juntas
  p.plano({ suelo: true, tam: [o.ancho + 0.5, 8], en: [0, 0, o.fondo / 2 + 0.25 + 4], textura: tex.tablones({ color: '#b9733a', tablas: 7, vertical: false, metros: 2, semilla: 4 }), sombra: false });
  // cornisa doble (escalonada)
  c([o.ancho, 0.14, 0.1], [0, H - 0.14, -D + e + 0.05]);
  c([o.ancho, 0.07, 0.17], [0, H - 0.2, -D + e + 0.085]);
  c([0.1, 0.14, o.fondo], [-W + e + 0.05, H - 0.14, 0]);
  c([0.17, 0.07, o.fondo], [-W + e + 0.085, H - 0.2, 0]);
  c([0.1, 0.14, o.fondo], [W - e - 0.05, H - 0.14, 0]);
  c([0.17, 0.07, o.fondo], [W - e - 0.085, H - 0.2, 0]);
  // friso de madera con filete
  const y = o.frisoY;
  p.caja({ tam: [o.ancho, 0.08, 0.09], en: [0, y, -D + e + 0.045], color: o.friso, sombra: false });
  p.caja({ tam: [0.09, 0.08, o.fondo], en: [-W + e + 0.045, y, 0], color: o.friso, sombra: false });
  const [a, b] = o.hueco;
  p.caja({ tam: [0.09, 0.08, a + D], en: [W - e - 0.045, y, (-D + a) / 2], color: o.friso, sombra: false });
  p.caja({ tam: [0.09, 0.08, D - b], en: [W - e - 0.045, y, (D + b) / 2], color: o.friso, sombra: false });
  return p.fin();
});
