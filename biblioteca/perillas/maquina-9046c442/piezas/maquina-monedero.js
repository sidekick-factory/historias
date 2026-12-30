// Monedero y bandeja que se añaden al frente de la máquina de refrescos del kit (`maquina_vending`), con las mismas
// medidas locales (1 × 0,8 × 1,9 antes de escalar). Se pone en el mismo sitio y con la misma escala que la máquina.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('maquina_monedero', {
  mundo: 'comun',
  desc: 'Placa de monedas con ranura luminosa, luces que parpadean (partes l1, l2, l3) y bandeja de salida para la `maquina_vending`.',
  op: { color: '#ffb02e' },
}, (o) => {
  const p = new Pieza('maquina_monedero');
  const zf = 0.4;
  // placa de monedas
  p.caja({ tam: [0.25, 0.28, 0.03], en: [0.33, 0.58, zf], color: '#2b2f3e' });
  p.caja({ tam: [0.215, 0.24, 0.012], en: [0.33, 0.6, zf + 0.03], color: '#b9c2d6', funde: true });
  p.caja({ tam: [0.15, 0.1, 0.014], en: [0.33, 0.715, zf + 0.04], color: '#2a1a0a' });                      // marco de la ranura
  p.caja({ tam: [0.04, 0.085, 0.016], en: [0.33, 0.722, zf + 0.047], color: '#07070c', funde: true });    // ranura
  p.caja({ tam: [0.016, 0.07, 0.017], en: [0.33, 0.73, zf + 0.054], emite: o.color, fuerza: 3.2, tinta: false, sombra: false });
  p.cartel({ texto: 'MONEDAS', tam: [0.19, 0.04], en: [0.33, 0.66, zf + 0.04], fondo: '#2a1a0a', colorTexto: '#ffd23f', borde: '#2a1a0a' });
  p.caja({ tam: [0.1, 0.06, 0.03], en: [0.33, 0.52, zf + 0.04], color: '#171923' });                         // cazoleta de devolución
  p.caja({ tam: [0.09, 0.012, 0.012], en: [0.33, 0.56, zf + 0.058], color: '#9aa3b5', funde: true });
  // lamparitas que parpadean
  const cols = ['#ff3a3a', '#ffd23f', '#49ffa1'];
  cols.forEach((c, i) => {
    const l = p.parte('l' + (i + 1), { en: [0.275 + i * 0.055, 0.85, zf + 0.04] });
    l.cilindro({ radio: 0.016, alto: 0.012, gira: [90, 0, 0], centro: true, lados: 8, emite: c, fuerza: 3, tinta: false, sombra: false });
  });
  // bandeja de salida
  p.caja({ tam: [0.62, 0.12, 0.05], en: [-0.11, 0.17, zf + 0.025], color: '#0d0e15' });
  p.caja({ tam: [0.6, 0.11, 0.012], en: [-0.11, 0.175, zf + 0.056], color: '#9aa3b5', gira: [-8, 0, 0] });  // trampilla
  p.caja({ tam: [0.66, 0.03, 0.14], en: [-0.11, 0.115, zf + 0.07], color: '#c4ccdc' });                   // repisa
  p.caja({ tam: [0.62, 0.012, 0.1], en: [-0.11, 0.145, zf + 0.075], color: '#12131a', funde: true });
  p.luz({ en: [0.33, 0.9, zf + 0.5], color: '#ffd9a0', fuerza: 0.9, alcance: 3 });
  p.anima((t, g) => {
    const k = Math.floor(t * 3.2);
    g.userData.partes.l1.visible = k % 3 === 0 || k % 3 === 2 ? k % 2 === 0 : true;
    g.userData.partes.l2.visible = k % 3 !== 1;
    g.userData.partes.l3.visible = (k + 1) % 2 === 0 || k % 3 === 0;
  });
  return p.fin();
});
