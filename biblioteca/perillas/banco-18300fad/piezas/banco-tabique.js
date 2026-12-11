// Tramo de tabique de ventanillas (sin hueco): mismo enlucido, zócalo de tablones y remate que la ventanilla del kit.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('banco_tabique', {
  mundo: 'comun',
  desc: 'Tramo liso del tabique de las ventanillas (ancho x 2,8 m, 0,22 de grueso), con zócalo de tablones y moldura dorada.',
  op: { ancho: 0.8, alto: 2.8, color: '#d9c7a6' },
}, (o) => {
  const p = new Pieza('banco_tabique', { tinta: 'edificio' });
  p.caja({ tam: [o.ancho, o.alto, 0.22], en: [0, 0, 0], textura: tex.enlucido({ color: o.color }) });
  p.caja({ tam: [o.ancho, 1.0, 0.04], en: [0, 0, 0.11], textura: tex.tablones({ color: '#8a5a34', tablas: 6, metros: 1.4 }) });
  p.caja({ tam: [o.ancho + 0.04, 0.08, 0.28], en: [0, o.alto - 0.08, 0], color: '#c9962f' });
  return p.fin();
});
