// Mesa larga con diez terminales en fila (partes `t1..t10`, de izquierda a derecha) y su cable cada uno hasta una canaleta de suelo.
// Origen = centro de la mesa en el suelo. Mira a +Z. Cada terminal es un `ordenador` del kit de `ancho` m; para enseñar «LOGIN» o
// «DESCONECTADO» hay dos gemelos en el plató (`terminal_login`, `terminal_off`), ocultos: se muestran y se esconde la parte que tapan.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

const ACENTOS = ['#5cf2c2', '#ffd166', '#5cf2c2', '#9ecbff', '#5cf2c2', '#ffd166', '#5cf2c2', '#9ecbff', '#5cf2c2', '#ffd166'];

registrar('lab_terminales', { mundo: 'comun', desc: 'Mesa de 3,4 m con diez terminales en fila (partes t1..t10) y cables a una canaleta; origen en el centro de la mesa, en el suelo.', op: { n: 10, paso: 0.32, ancho: 0.3, alto: 0.75, largo: 3.4, fondo: 0.7 } }, (o) => {
  const p = new Pieza('lab_terminales');
  const { largo: L, fondo: D, alto: H } = o;
  p.caja({ tam: [L, 0.05, D], en: [0, H - 0.05, 0], color: '#e8eef2' });
  p.caja({ tam: [L - 0.08, 0.5, 0.03], en: [0, 0.2, -D / 2 + 0.06], color: '#3f6ea8' });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, H - 0.05, D - 0.1], en: [sx * (L / 2 - 0.05), 0, 0], color: '#3a3d4a' });
  const cols = ['#ffd23f', '#ff6f91', '#4db8ff', '#5fe0a0', '#c0c4cc'];
  for (let i = 0; i < o.n; i++) {
    const x = (i - (o.n - 1) / 2) * o.paso;
    const t = p.parte('t' + (i + 1), { en: [x, H, -0.08] });
    t.pon(hacer('ordenador', { ancho: o.ancho, torre: false, teclado: false, pantalla: i % 3 === 1 ? 'terminal' : 'codigo', acento: ACENTOS[i], fondo: i % 2 ? '#0a1a2e' : '#0f1b3d', semilla: i + 3 }));
    p.tubo({ puntos: [[x + 0.02, H + 0.02, -0.1], [x + 0.03, H + 0.005, -0.3], [x + 0.04, 0.55, -0.42], [x + 0.05, 0.12, -0.5], [x * 0.9 + 0.05, 0.02, -0.8], [x * 0.9 + 0.05, 0.02, -1.0]], radio: 0.013, lados: 6, color: cols[i % cols.length], tapas: false });
  }
  p.caja({ tam: [L + 0.3, 0.07, 0.14], en: [0, 0, -1.08], color: '#9aa7b8' });
  return p.fin();
});
