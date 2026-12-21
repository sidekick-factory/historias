// Equipo de radioaficionado de 1981 para poner SOBRE el banco (y = tablero): receptor con dial y medidor, amplificador
// encima, altavoz, micrófono de pie, manipulador morse y auriculares. Mira a +Z. 1,0 m de ancho · 0,55 de alto.
// partes.dial gira en Z (sintonía), partes.aguja oscila (medidor). Cable de antena que sube hacia el techo.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const FUENTE = 'Nunito';

function frente() {
  return texturaPropia('garaje-radio-frente', null, [512, 256], (g, w, h) => {
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h);                       // panel crema
    g.fillStyle = '#2a1608'; g.fillRect(14, 14, 330, 100); g.fillStyle = '#ffb347'; g.fillRect(20, 20, 318, 88); // ventana del dial
    g.fillStyle = '#3a1c06';
    for (let i = 0; i < 28; i++) { const x = 30 + i * 10.4; g.fillRect(x, 74, 2.5, i % 4 === 0 ? 28 : 14); }
    g.font = `900 22px ${FUENTE}, sans-serif`; g.textAlign = 'center';
    ['14', '14.2', '14.4', '14.6'].forEach((t, i) => g.fillText(t, 54 + i * 90, 62));
    g.fillStyle = '#d62f2f'; g.fillRect(172, 22, 4, 84);                    // aguja del dial
    // altavoz
    g.fillStyle = '#4a2a14'; g.fillRect(364, 14, 134, 100);
    g.strokeStyle = '#c9a56a'; g.lineWidth = 4;
    for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(374, 28 + i * 12); g.lineTo(488, 28 + i * 12); g.stroke(); }
    // franja de rótulos
    g.fillStyle = '#2a1608'; g.font = `900 30px ${FUENTE}, sans-serif`; g.textAlign = 'left';
    g.fillText('HF  TRANSCEIVER', 22, 168);
    g.fillStyle = '#d62f2f'; g.fillRect(22, 184, 150, 10); g.fillStyle = '#2a8f6f'; g.fillRect(182, 184, 150, 10);
  });
}

registrar('garaje_radio', {
  mundo: 'actual',
  desc: 'Equipo de radioaficionado (receptor + amplificador + micro + morse) para sobre el banco; partes.dial, partes.aguja.',
  op: { luz: true, fuerza: 1.1 },
}, (o) => {
  const p = new Pieza('garaje_radio');
  // receptor
  const W = 0.62, H = 0.23, D = 0.34;
  p.caja({ tam: [W, H, D], en: [-0.12, 0, 0], color: '#2d3f55' });
  p.plano({ tam: [W - 0.03, H - 0.03], en: [-0.12, H / 2, D / 2 + 0.006], textura: frente(), funde: true, sombra: false });
  p.caja({ tam: [W + 0.02, 0.025, D + 0.02], en: [-0.12, H, 0], color: '#243448', funde: true });
  // pies
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, 0.02, 0.05], en: [-0.12 + sx * 0.25, -0.0, 0.1], color: '#111' });
  // perillas del panel: dial grande + 3 pequeñas
  const dial = p.parte('dial', { en: [0.18, H * 0.38, D / 2 + 0.03] });
  dial.cilindro({ radio: 0.075, alto: 0.04, lados: 16, gira: [90, 0, 0], centro: true, color: '#c8402f' });
  dial.cilindro({ radio: 0.055, alto: 0.045, lados: 16, gira: [90, 0, 0], centro: true, color: '#f1e1bf', funde: true });
  dial.caja({ tam: [0.012, 0.05, 0.05], en: [0, 0.035, 0.02], centro: true, color: '#2a1608' });
  [[-0.32, 0.04], [-0.24, 0.04], [-0.28, 0.14]].forEach(([x, y], i) => p.cilindro({ radio: 0.025, alto: 0.03, lados: 12, gira: [90, 0, 0], centro: true, en: [x + 0.02, H * 0.2 + y * 0.2, D / 2 + 0.02], color: i === 2 ? '#d62f2f' : '#1a1a22' }));
  // medidor con aguja
  p.cilindro({ radio: 0.045, alto: 0.02, lados: 16, gira: [90, 0, 0], centro: true, en: [-0.37, H * 0.42, D / 2 + 0.012], color: '#fff6dc' });
  const aguja = p.parte('aguja', { en: [-0.37, H * 0.34, D / 2 + 0.024] });
  aguja.caja({ tam: [0.006, 0.05, 0.004], color: '#d62f2f' });
  // amplificador encima (más estrecho, verde botella)
  p.caja({ tam: [0.44, 0.17, 0.3], en: [-0.2, H + 0.025, -0.01], color: '#2a8f6f' });
  p.caja({ tam: [0.36, 0.1, 0.01], en: [-0.2, H + 0.06, 0.15], color: '#143f30', funde: true });
  for (let i = 0; i < 5; i++) p.caja({ tam: [0.3, 0.008, 0.012], en: [-0.2, H + 0.075 + i * 0.016 - 0.02, 0.155], color: '#f1e1bf', funde: true });
  p.esfera({ radio: 0.016, lados: 8, en: [-0.0, H + 0.17, 0.155], color: '#ff4d4d', emite: '#ff4d4d', fuerza: 1.6, sombra: false, tinta: false });
  // micrófono de sobremesa
  p.cilindro({ radio: 0.07, alto: 0.025, lados: 14, en: [0.38, 0, 0.1], color: '#1d1f2a' });
  p.cilindro({ radio: 0.012, alto: 0.2, lados: 6, en: [0.38, 0.02, 0.1], color: '#aab4c8' });
  p.esfera({ radio: 0.052, lados: 10, en: [0.38, 0.27, 0.1], achata: 1.35, color: '#4a4f66' });
  p.esfera({ radio: 0.046, lados: 10, en: [0.38, 0.27, 0.115], achata: 1.2, color: '#c8cdd8', funde: true });
  // manipulador morse
  p.caja({ tam: [0.14, 0.03, 0.08], en: [0.2, 0, 0.17], color: '#b8863a' });
  p.caja({ tam: [0.1, 0.012, 0.016], en: [0.2, 0.05, 0.17], gira: [0, 0, 6], color: '#f6c32c' });
  p.esfera({ radio: 0.022, lados: 8, en: [0.26, 0.065, 0.17], color: '#1a1a22' });
  // auriculares sobre el receptor (diadema + dos almohadillas)
  p.tubo({ puntos: [[0.2, 0.01, -0.05], [0.2, 0.15, -0.05], [0.07, 0.22, -0.05]], radio: 0.012, lados: 5, color: '#1a1a22' });
  p.esfera({ radio: 0.05, lados: 8, en: [0.2, 0.02, -0.05], achata: 0.6, color: '#d62f2f' });
  // cable de antena: sube desde detrás hacia el techo
  p.tubo({ puntos: [[-0.36, 0.2, -0.17], [-0.36, 0.6, -0.3], [-0.2, 1.4, -0.6], [0.4, 2.0, -0.55]], radio: 0.011, lados: 5, color: '#14141c' });
  if (o.luz) p.luz({ en: [-0.12, 0.35, 0.5], color: '#ffb347', fuerza: o.fuerza, alcance: 2.6 });
  p.anima((t, g) => {
    const pt = g.userData.partes;
    if (pt.dial) pt.dial.rotation.z = Math.sin(t * 0.6) * 0.5;
    if (pt.aguja) pt.aguja.rotation.z = 0.2 + Math.sin(t * 2.3) * 0.5 + Math.sin(t * 5.1) * 0.12;
  });
  return p.fin();
});
