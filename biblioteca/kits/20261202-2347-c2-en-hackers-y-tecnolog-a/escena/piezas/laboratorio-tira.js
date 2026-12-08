// Tira de papel continuo (papel pijama de impresora de 1986, con agujeros de arrastre y franjas verdes) que sale de una
// impresora puesta encima de una mesa, cae por el canto y se amontona en el suelo.
import { Pieza, texturaPropia, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

const RENGLONES = ['login: hunter', 'Password:', 'su root', 'cd /usr/spool', 'grep nuclear *', 'ls -l sdi', 'find norad',
  'telnet milnet', 'Login incorrect', 'ACCESS DENIED', 'who', 'cat secret', 'grep sdi', 'logout', 'ps -ax', 'rlogin army'];

function texPapel(semilla) {
  return texturaPropia('lab-papel:' + semilla, null, [256, 160], (g, w, h) => {
    const r = azar(semilla);
    g.fillStyle = '#fdfdf8'; g.fillRect(0, 0, w, h);
    const m = 28;
    for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#fdfdf8' : '#cdeccf'; g.fillRect(m, i * h / 4, w - 2 * m, h / 4); }
    g.fillStyle = '#c9ccd6';
    for (let y = 10; y < h; y += 20) for (const x of [m / 2, w - m / 2]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    g.strokeStyle = '#d7d9e0'; g.lineWidth = 2; g.setLineDash([4, 4]);
    for (const x of [m, w - m]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.setLineDash([]);
    g.font = '900 19px Nunito, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left';
    for (let i = 0; i < 5; i++) { const t = r.elige(RENGLONES); g.fillStyle = /DENIED|nuclear|sdi|norad/.test(t) ? '#c4161c' : '#23324f'; g.fillText(t, m + 8, 18 + i * 31); }
  }, semilla);
}

registrar('laboratorio_tira', {
  mundo: 'actual',
  desc: 'Tira de papel continuo con renglones que sale de una `impresora` del kit (ponla en el MISMO `en` y `gira` que la impresora, sobre el tablero). Avanza `borde` m hacia +Z hasta el canto de la mesa, cuelga `alto` m hasta el suelo y se amontona delante. partes.colgante (pivote arriba, en el canto: scale.y la estira) con sus tramos h0..h5 y partes.pila (el montón del suelo). `g.userData.crece(k)` (0..1) enseña los tramos de arriba abajo y el montón al llegar a 1.',
  op: { borde: 0.55, alto: 0.75, ancho: 0.24, largo: 1, semilla: 1 },
}, (o) => {
  const p = new Pieza('laboratorio_tira');
  const w = o.ancho, N = 6, b = o.borde, H = o.alto - 0.012, s = o.semilla;
  // sobre la bandeja y sobre el tablero
  p.plano({ suelo: true, tam: [w, 0.2], en: [0, 0.088, 0.26], textura: texPapel(s * 7 + 1), dobleCara: true });
  const z0 = 0.36, y0 = 0.088, z1 = b + 0.005, y1 = 0.006, L = Math.hypot(z1 - z0, y1 - y0), ang = Math.atan2(y0 - y1, z1 - z0) * 180 / Math.PI;
  p.plano({ suelo: true, tam: [w, L], en: [0, (y0 + y1) / 2, (z0 + z1) / 2], gira: [ang, 0, 0], textura: texPapel(s * 7 + 2), dobleCara: true, funde: true });
  // lo que cuelga, en tramos (las líneas entre tramos son los pliegues del papel continuo)
  const col = p.parte('colgante', { en: [0, 0, b + 0.014] });
  for (let i = 0; i < N; i++) {
    const t = col.parte('h' + i, { en: [0, -(i + 0.5) * H / N, 0] });
    t.plano({ tam: [w, H / N], en: [0, 0, 0], gira: [0, (i % 2 ? 1.5 : -1.5), 0], textura: texPapel(s * 7 + 3 + (i % 3)), dobleCara: true });
  }
  // el montón del suelo: pliegues en zigzag
  const pila = p.parte('pila', { en: [0, -o.alto + 0.006, b + 0.2] });
  for (let i = 0; i < 6; i++) pila.caja({ tam: [w, 0.012, 0.3], en: [(i % 2 ? 0.012 : -0.01), i * 0.014, (i % 2 ? 0.02 : -0.01)], gira: [0, (i % 3 - 1) * 4, 0], color: i % 2 ? '#fdfdf8' : '#e3f3e4' });
  pila.plano({ suelo: true, tam: [w, 0.3], en: [0.012, 6 * 0.014 + 0.002, 0.02], textura: texPapel(s * 7 + 5), funde: true });
  const g = p.fin();
  g.userData.crece = (k) => {
    const pa = g.userData.partes, n = Math.ceil(Math.max(0, Math.min(1, k)) * N - 1e-6);
    for (let i = 0; i < N; i++) pa['h' + i].visible = i < n;
    pa.pila.visible = k >= 1;
  };
  if (o.largo < 1) g.userData.crece(o.largo);
  return g;
});
