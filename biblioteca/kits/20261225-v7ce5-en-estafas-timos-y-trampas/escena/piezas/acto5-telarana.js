// Pieza del acto5 (plano 23): telaraña de esquina para la caseta abandonada. Hilos blancos sobre fondo transparente
// (recorte por alfa), con la esquina en el origen (arriba a la izquierda) y abierta hacia +X y −Y. Mira a +Z.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function textura() {
  return texturaPropia('acto5-telarana', null, [512, 512], (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#f4f2ff'; g.lineCap = 'round';
    const R = w * 0.98;
    g.lineWidth = 7;
    for (const a of [0.0, 0.26, 0.52, 0.79, 1.05, 1.31, 1.55]) {
      g.beginPath(); g.moveTo(6, 6); g.lineTo(6 + Math.cos(a) * R, 6 + Math.sin(a) * R); g.stroke();
    }
    g.lineWidth = 5;
    for (const r of [0.2, 0.34, 0.5, 0.68, 0.86]) {   // hilos transversales, ligeramente caídos entre radios
      const A = [0.0, 0.26, 0.52, 0.79, 1.05, 1.31, 1.55];
      g.beginPath();
      for (let i = 0; i < A.length; i++) {
        const x = 6 + Math.cos(A[i]) * R * r, y = 6 + Math.sin(A[i]) * R * r;
        if (i === 0) g.moveTo(x, y);
        else {
          const m = (A[i] + A[i - 1]) / 2, k = r * 0.82;
          g.quadraticCurveTo(6 + Math.cos(m) * R * k, 6 + Math.sin(m) * R * k, x, y);
        }
      }
      g.stroke();
    }
  });
}

registrar('acto5_telarana', {
  mundo: 'comun',
  desc: 'Telaraña de esquina (0,9 m) sobre fondo transparente, esquina arriba a la izquierda (con escala.x = -1, a la derecha). Mira a +Z.',
  op: { tam: 0.9 },
}, (o) => {
  const p = new Pieza('acto5_telarana');
  p.plano({ tam: [o.tam, o.tam], en: [o.tam / 2, -o.tam / 2, 0], textura: textura(), alfa: 0.35, dobleCara: true, tinta: false, sombra: false });
  return p.fin();
});
