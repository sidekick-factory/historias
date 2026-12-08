// Teclado de sobremesa con cuatro filas de teclas que se pueden hundir (partes `fila0..fila3`).
// `grupo.userData.teclea(t, ritmo = 9)` hunde las filas al azar de forma determinista (función pura de t): llámalo desde alFotograma.
// Origen: centro de la base, sobre la mesa (y = tablero). Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const teclas = texturaPropia('lab_teclas', null, [384, 48], (g, w, h) => {
  g.fillStyle = '#7d8494'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { g.fillStyle = '#f4f5f8'; g.beginPath(); g.roundRect(4 + i * 31.5, 5, 27, h - 10, 5); g.fill(); }
});

registrar('lab_teclado', { mundo: 'comun', desc: 'Teclado con filas que se hunden: partes.fila0..fila3 y userData.teclea(t, ritmo).', op: { ancho: 0.42, color: '#d9dce4' } }, (o) => {
  const p = new Pieza('lab_teclado');
  const w = o.ancho;
  p.caja({ tam: [w, 0.02, 0.17], color: o.color });
  for (let i = 0; i < 4; i++) {
    const f = p.parte('fila' + i, { en: [0, 0.02, -0.06 + i * 0.04] });
    f.caja({ tam: [w - 0.02, 0.008, 0.036], color: '#f4f5f8', tinta: false });
    f.plano({ tam: [w - 0.02, 0.036], en: [0, 0.0085, 0], gira: [-90, 0, 0], textura: teclas, sombra: false });
  }
  const g = p.fin();
  g.userData.teclea = (t, ritmo = 9) => {
    for (let i = 0; i < 4; i++) {
      const k = Math.floor(t * ritmo + i * 1.7), fase = (t * ritmo + i * 1.7) % 1;
      const baja = ((k * 7 + i * 3) % 5) < 2 ? Math.sin(fase * Math.PI) : 0;
      g.userData.partes['fila' + i].position.y = 0.02 - 0.009 * baja;
    }
  };
  return g;
});
