// Pieza del plató oficina: la escritura (contrato) del Puente de Brooklyn, pergamino legible con lacre rojo y firma.
// Se apoya sobre una mesa (origen = centro de su base), inclinada `inclina` grados hacia la cámara. Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texEscritura(titulo, dueno) {
  return texturaPropia(`oficina-escritura:${titulo}:${dueno}`, null, [1024, 704], (g, w, h, r) => {
    g.fillStyle = '#f2e2b4'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7); gr.addColorStop(0, 'rgba(255,245,210,0.5)'); gr.addColorStop(1, 'rgba(150,100,40,0.35)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#7a1f1f'; g.lineWidth = 10; g.strokeRect(22, 22, w - 44, h - 44);
    g.strokeStyle = '#c9962f'; g.lineWidth = 4; g.strokeRect(40, 40, w - 80, h - 80);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#3a1a1a'; g.font = '900 64px Nunito, sans-serif';
    g.fillText('ESCRITURA DEL', w / 2, 100); g.fillText('PUENTE DE BROOKLYN', w / 2, 170);
    g.fillStyle = '#8a6a3a'; for (let i = 0; i < 4; i++) g.fillRect(100, 235 + i * 34, (w - 200) * (i === 3 ? 0.6 : r.entre(0.88, 1)), 9);
    g.fillStyle = '#5a1010'; g.font = '900 54px Nunito, sans-serif';
    g.fillText('PROPIETARIO:', w / 2, 400);
    g.fillStyle = '#1f2f7a'; g.font = '900 76px Nunito, sans-serif';
    g.fillText(dueno, w / 2, 480);
    g.strokeStyle = '#1f2f7a'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(130, 620); g.bezierCurveTo(190, 540, 220, 680, 280, 600); g.bezierCurveTo(320, 550, 360, 650, 440, 595); g.stroke();
    g.strokeStyle = '#5a4a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(110, 640); g.lineTo(470, 640); g.stroke();
  });
}

registrar('oficina_escritura', {
  mundo: 'comun',
  desc: 'Escritura legible del Puente de Brooklyn (1 × 0,7 m) con lacre rojo y firma; apoyada en la mesa, inclinada. Mira a +Z.',
  op: { ancho: 1.0, inclina: 25, dueno: 'G. C. PARKER', titulo: 'BRIDGE' },
}, (o) => {
  const p = new Pieza('oficina_escritura');
  const W = o.ancho, H = W * 0.6875;
  const h = p.parte('hoja', { en: [0, 0.012 + (H / 2) * Math.sin((o.inclina * Math.PI) / 180), 0], gira: [-(90 - o.inclina), 0, 0] });
  h.plano({ tam: [W, H], en: [0, 0, 0], textura: texEscritura(o.titulo, o.dueno), dobleCara: true, sombra: false });
  // lacre rojo con cinta
  h.cilindro({ radio: W * 0.07, alto: 0.02, lados: 14, en: [W * 0.36, -H * 0.36, 0.004], gira: [90, 0, 0], color: '#c0261f' });
  h.cilindro({ radio: W * 0.04, alto: 0.01, lados: 12, en: [W * 0.36, -H * 0.36, 0.02], gira: [90, 0, 0], color: '#e0503f', funde: true });
  h.caja({ tam: [0.06, 0.14, 0.006], en: [W * 0.33, -H * 0.5, 0.004], gira: [0, 0, 12], color: '#d62f2f', centro: true });
  return p.fin();
});
