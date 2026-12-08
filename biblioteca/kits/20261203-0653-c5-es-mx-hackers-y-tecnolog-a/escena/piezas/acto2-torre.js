// Torre de terminales (plano 8): cuatro monitores viejos apilados con teclados entre medias y un portátil arriba. Origen: centro de la base. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('acto2_torre', { mundo: 'comun', desc: 'Torre de 4 terminales apiladas con teclados y portátil (alto ~2,3 m).', op: {} }, () => {
  const p = new Pieza('acto2_torre');
  const cols = ['#e3dcc8', '#b7c7e0', '#e8c9a0', '#c9d8c2'];
  for (let i = 0; i < 4; i++) {
    const y = i * 0.56;
    p.caja({ tam: [0.62, 0.46, 0.5], en: [(i % 2 ? 0.03 : -0.03), y, 0], gira: [0, i % 2 ? 6 : -5, 0], color: cols[i] });
    p.pantalla({ tam: [0.46, 0.3], en: [(i % 2 ? 0.03 : -0.03), y + 0.24, 0.255], gira: [0, i % 2 ? 6 : -5, 0], tipo: 'terminal', acento: i % 2 ? '#ffd23f' : '#5cf2c2', fondo: '#06241a', semilla: 21 + i });
    p.caja({ tam: [0.5, 0.05, 0.2], en: [0, y + 0.46, 0.1], gira: [0, i % 2 ? -4 : 5, 0], color: '#2f3340' });
  }
  p.caja({ tam: [0.44, 0.04, 0.3], en: [0, 2.28, 0], gira: [0, 12, 0], color: '#8fb4e6' });
  p.tubo({ puntos: [[0.3, 0.2, 0.25], [0.55, 0.05, 0.4], [0.8, 0.02, 0.3]], radio: 0.015, color: '#2f3340', tapas: false });
  return p.fin();
});
