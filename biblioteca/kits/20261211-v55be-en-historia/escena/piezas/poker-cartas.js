// Abanico de cinco cartas de póker (~0,6 m de alto): cuatro ases (picas, corazones, tréboles, diamantes) y un rey de picas.
// De pie y de cara a cámara (mira a +Z) o, con `tumbada: true`, sobre la mesa (la cabeza de las cartas hacia −Z).
// Opciones: alto (0,6), abre (grados entre cartas, 17), inclina (grados hacia atrás de pie, −8), dx (desplaza el abanico en X sin mover el origen).
// El origen es el centro de la base del abanico (el pivote donde se juntan las cartas).
import { Pieza, registrar } from '../motor/src/motor.js';
import { texturaPropia } from '../motor/src/pintura.js';

const ROJO = '#d02424', NEGRO = '#17131f';

function pip(g, palo, cx, cy, s, color) {
  g.save(); g.translate(cx, cy); g.fillStyle = color; g.beginPath();
  if (palo === 'corazones') {
    g.moveTo(0, s * 0.95); g.bezierCurveTo(-s * 1.35, s * 0.1, -s * 0.95, -s * 0.95, 0, -s * 0.38);
    g.bezierCurveTo(s * 0.95, -s * 0.95, s * 1.35, s * 0.1, 0, s * 0.95); g.fill();
  } else if (palo === 'diamantes') {
    g.moveTo(0, -s * 1.05); g.lineTo(s * 0.78, 0); g.lineTo(0, s * 1.05); g.lineTo(-s * 0.78, 0); g.closePath(); g.fill();
  } else if (palo === 'picas') {
    g.moveTo(0, -s * 1.0); g.bezierCurveTo(-s * 1.4, -s * 0.05, -s * 0.95, s * 0.95, 0, s * 0.42);
    g.bezierCurveTo(s * 0.95, s * 0.95, s * 1.4, -s * 0.05, 0, -s * 1.0); g.fill();
    g.beginPath(); g.moveTo(-s * 0.1, s * 0.3); g.lineTo(-s * 0.38, s * 1.12); g.lineTo(s * 0.38, s * 1.12); g.lineTo(s * 0.1, s * 0.3); g.closePath(); g.fill();
  } else { // treboles
    for (const [x, y] of [[0, -s * 0.52], [-s * 0.56, s * 0.22], [s * 0.56, s * 0.22]]) { g.beginPath(); g.arc(x, y, s * 0.46, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(-s * 0.12, 0); g.lineTo(-s * 0.4, s * 1.12); g.lineTo(s * 0.4, s * 1.12); g.lineTo(s * 0.12, 0); g.closePath(); g.fill();
  }
  g.restore();
}

function texCarta(letra, palo) {
  return texturaPropia(`poker_carta:${letra}:${palo}`, null, [256, 384], (g, w, h) => {
    const color = palo === 'corazones' || palo === 'diamantes' ? ROJO : NEGRO;
    g.fillStyle = '#c9bd9c'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fbf5e4'; g.beginPath(); g.roundRect(7, 7, w - 14, h - 14, 22); g.fill();
    g.strokeStyle = color; g.globalAlpha = 0.35; g.lineWidth = 3; g.beginPath(); g.roundRect(20, 20, w - 40, h - 40, 14); g.stroke(); g.globalAlpha = 1;
    // índice grande arriba a la izquierda (es lo que se ve cuando se abren en abanico)
    g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.font = '900 92px Nunito, Arial, sans-serif'; g.fillText(letra, 46, 100);
    pip(g, palo, 46, 162, 31, color);
    // palo grande en el centro (se ve entera la carta de delante)
    pip(g, palo, w * 0.62, h * 0.6, letra === 'A' ? 78 : 56, color);
    // índice invertido abajo a la derecha
    g.save(); g.translate(w - 50, h - 40); g.rotate(Math.PI); g.font = '900 54px Nunito, Arial, sans-serif'; g.fillText(letra, 0, 0); g.restore();
  });
}

registrar('poker_cartas', {
  mundo: 'comun',
  desc: 'Abanico de 5 cartas de póker de 0,6 m con cuatro ases legibles (picas, corazones, tréboles, diamantes) y un rey de picas al fondo. De pie y de cara a cámara; `tumbada: true` las deja sobre la mesa.',
  op: { alto: 0.6, tumbada: false, abre: 20, inclina: -8, dx: 0 },
}, (o) => {
  const p = new Pieza('poker_cartas');
  const H = o.alto, W = H * 0.7;
  const cartas = [['K', 'picas'], ['A', 'picas'], ['A', 'corazones'], ['A', 'treboles'], ['A', 'diamantes']];
  const tilt = o.tumbada ? -90 : o.inclina;
  cartas.forEach(([letra, palo], i) => {
    const ang = (2 - i) * o.abre;           // la primera, a la izquierda; la última (delante) se ve entera
    const dz = 0.006 * i + (o.tumbada ? 0.012 : 0);
    const c = p.parte(`carta${i}`, { en: o.tumbada ? [o.dx, dz, 0] : [o.dx, 0.012, dz], gira: [tilt, 0, ang] });
    c.plano({ tam: [W, H], en: [0, H / 2, 0], textura: texCarta(letra, palo), letrero: true });
  });
  return p.fin();
});
