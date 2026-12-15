// La palabra «JAVASCRIPT» como cartel gigante (pieza compartida de cuarto, oficina y discoteca). De pie en un pie corto, mira a +Z; `en` = centro de la base.
// Dos mitades (partes `java` y `script`): `partida` 0..1 las separa en dos líneas (el salto de línea) y las aleja un poco; `cruz: true` la tacha en rojo (parte `cruz`).
// Las partes se pueden mover desde un plano: g.userData.partes.script.position / .java.position (cada una con su pivote en su centro).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('palabra-javascript', { mundo: 'comun', desc: 'Cartel gigante «JAVASCRIPT» en dos mitades (java / script), partible en dos líneas y tachable.',
  op: { escala1: 1, partida: 0, cruz: false, fondo: '#fff6dc', color: '#2a1a2e', borde: '#2a1a2e', alza: 0.55 } }, (o) => {
  const p = new Pieza('palabra-javascript');
  const k = Math.max(0, Math.min(1, o.partida));
  const H = 0.42, WJ = 0.86, WS = 1.28;
  const y0 = o.alza + H / 2;
  // pie
  p.caja({ tam: [0.1, o.alza, 0.08], en: [-0.5, 0, -0.02], color: '#6b4a2d' });
  p.caja({ tam: [0.1, o.alza, 0.08], en: [0.5, 0, -0.02], color: '#6b4a2d' });
  const java = p.parte('java', { en: [(-0.65) * (1 - k), y0 + 0.24 * k, 0] });
  java.cartel({ texto: 'JAVA', tam: [WJ, H], en: [0, 0, 0.03], fondo: o.fondo, colorTexto: o.color, borde: o.borde, dobleCara: true });
  const script = p.parte('script', { en: [0.45 * (1 - k) + 0.12 * k, y0 - 0.24 * k - 0.04 * k, 0.04 * k] });
  script.cartel({ texto: 'SCRIPT', tam: [WS, H], en: [0, 0, 0.03], fondo: o.fondo, colorTexto: o.color, borde: o.borde, dobleCara: true });
  if (o.cruz) {
    const cruz = p.parte('cruz', { en: [0, y0, 0.12] });
    cruz.caja({ tam: [2.3, 0.1, 0.03], centro: true, gira: [0, 0, 14], color: '#e0262a', emite: '#e0262a', fuerza: 0.6, tinta: false });
    cruz.caja({ tam: [2.3, 0.1, 0.03], centro: true, gira: [0, 0, -14], color: '#e0262a', emite: '#e0262a', fuerza: 0.6, tinta: false });
  }
  const g = p.fin();
  if (o.escala1 && o.escala1 !== 1) g.scale.multiplyScalar(o.escala1);
  return g;
});
