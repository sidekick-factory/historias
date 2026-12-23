// Escritorio de trabajo con dos cajoneras y panel trasero (tapa las piernas de quien se sienta detrás). Frente a +Z.
// Origen: centro, en el suelo. Tablero a y = 0,75.
import { Pieza, util, registrar } from '../motor/src/motor.js';

registrar('cuarto_escritorio', {
  mundo: 'actual',
  desc: 'Escritorio de 1,9 × 0,75 m (alto 0,75): tablero claro, dos cajoneras índigo con tiradores y panel trasero oscuro. Frente a +Z.',
  op: { ancho: 1.9, fondo: 0.75, alto: 0.75, tablero: '#cfa468', cuerpo: '#3d4287', cajon: '#5560c4', tirador: '#ffd54a' },
}, (o) => {
  const p = new Pieza('cuarto_escritorio');
  const { ancho: W, fondo: D, alto: H } = o;
  const grosor = 0.045, alt = H - grosor, cw = 0.5;
  p.caja({ tam: [W, grosor, D], en: [0, alt, 0], color: o.tablero });
  p.caja({ tam: [W + 0.03, 0.012, D + 0.03], en: [0, alt + grosor - 0.004, 0], color: util.tono(o.tablero, 1.08), funde: true });
  for (const s of [-1, 1]) {
    const x = s * (W / 2 - cw / 2 - 0.02);
    p.caja({ tam: [cw, alt, D - 0.06], en: [x, 0, 0], color: o.cuerpo });
    for (let i = 0; i < 3; i++) {
      const y = 0.06 + i * 0.205;
      p.caja({ tam: [cw - 0.05, 0.18, 0.014], en: [x, y, (D - 0.06) / 2 + 0.006], color: o.cajon, funde: true });
      p.caja({ tam: [0.12, 0.02, 0.02], en: [x, y + 0.14, (D - 0.06) / 2 + 0.02], color: o.tirador, funde: true });
    }
    p.caja({ tam: [cw + 0.02, 0.03, D - 0.04], en: [x, 0, 0], color: '#22244d', funde: true });
  }
  p.caja({ tam: [W - cw * 2 - 0.08, alt - 0.12, 0.03], en: [0, 0.1, -D / 2 + 0.07], color: '#23264f' });
  p.caja({ tam: [W - cw * 2 - 0.08, 0.04, D - 0.2], en: [0, alt - 0.04, -0.04], color: '#2c3068', funde: true });
  return p.fin();
});
