// Pizarra de apuestas de tiza: diez barras (dígitos 0-9), el 4 y el 6 altísimas y rojas, el resto enanas y azules.
// Centrada en su origen, espalda en z = 0 (como tienda_premio). 2,4 × 1,5 m.
// partes: b0..b9 (cada barra, con el pivote en su base: scale.y para que crezca; en reposo, a su altura final).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tienda_tablero', {
  mundo: 'actual',
  desc: 'Pizarra de apuestas de tiza (2,4 × 1,5 m, centrada, espalda en z = 0): marco de madera, título «DAILY NUMBER BETS», diez barras con su dígito debajo; las del 4 y el 6 altísimas y rojas, las demás enanas y azules. partes.b0..b9 (scale.y).',
  op: { ancho: 2.4, alto: 1.5, marco: '#a8652b', fondo: '#1f3a33', altas: [4, 6], titulo: 'DAILY NUMBER BETS' },
}, (o) => {
  const p = new Pieza('tienda_tablero');
  const W = o.ancho, H = o.alto;
  p.caja({ tam: [W, H, 0.08], en: [0, 0, 0.04], centro: true, color: o.marco });
  p.caja({ tam: [W - 0.14, H - 0.14, 0.03], en: [0, 0, 0.085], centro: true, color: o.fondo });
  const zc = 0.105;
  // título a tiza y raya de base
  p.cartel({ tam: [1.9, 0.2], texto: o.titulo, fondo: o.fondo, colorTexto: '#fff6dc', borde: o.fondo, en: [0, H / 2 - 0.2, zc] });
  p.caja({ tam: [W - 0.4, 0.014, 0.01], en: [0, -H / 2 + 0.3, zc], centro: true, color: '#f1ead8', tinta: false });
  // barras
  const x0 = -(W - 0.5) / 2, paso = (W - 0.5) / 9, base = -H / 2 + 0.3 + 0.007;
  const hmax = H - 0.38 - 0.3 - 0.2;           // hasta justo bajo el título
  const enanas = [0.13, 0.09, 0.16, 0.11, 0.1, 0.14, 0.12, 0.08, 0.15, 0.1];
  for (let d = 0; d < 10; d++) {
    const alta = o.altas.includes(d);
    const h = alta ? hmax * (d === o.altas[0] ? 1 : 0.94) : enanas[d];
    const x = x0 + d * paso;
    const b = p.parte('b' + d, { en: [x, base, zc + 0.012] });
    b.caja({ tam: [0.15, h, 0.03], en: [0, 0, 0], color: alta ? '#e8262a' : '#3a86ff', emite: alta ? '#ff3b2a' : undefined, fuerza: alta ? 0.25 : undefined });
    // dígito a tiza bajo la barra
    p.cartel({ tam: [0.17, 0.17], texto: String(d), fondo: o.fondo, colorTexto: alta ? '#ffd23a' : '#fff6dc', borde: o.fondo, en: [x, base - 0.17, zc] });
  }
  // repisa con tizas y borrador
  p.caja({ tam: [W - 0.1, 0.05, 0.1], en: [0, -H / 2 - 0.02, 0.06], centro: true, color: o.marco });
  p.caja({ tam: [0.14, 0.025, 0.04], en: [-0.5, -H / 2 + 0.005, 0.12], centro: true, color: '#e9d9a8' });
  p.caja({ tam: [0.1, 0.012, 0.012], en: [0.2, -H / 2 + 0.0, 0.12], centro: true, color: '#ffffff' });
  p.caja({ tam: [0.09, 0.012, 0.012], en: [0.38, -H / 2 + 0.0, 0.12], centro: true, color: '#ff7a8a' });
  return p.fin();
});
