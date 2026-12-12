// Monitor grande de pared con dos caras: «ALL SYSTEMS OK» (partes.ok, visible) y «GROUP CALLS: UNAVAILABLE» (partes.alarma, oculta).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const F = 'Nunito, sans-serif';

function cara(clave, alarma) {
  return texturaPropia(clave, null, [1024, 576], (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (alarma) { gr.addColorStop(0, '#4a0b16'); gr.addColorStop(1, '#22040b'); } else { gr.addColorStop(0, '#0e2a5c'); gr.addColorStop(1, '#071636'); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // barra superior
    g.fillStyle = alarma ? '#c4172b' : '#1d4fa8'; g.fillRect(0, 0, w, 74);
    g.fillStyle = '#ffffff'; g.font = `900 40px ${F}`; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText(alarma ? 'SYSTEM ALERT' : 'SYSTEM STATUS', 36, 40);
    g.textAlign = 'right'; g.fillStyle = alarma ? '#ffd0d4' : '#9ff0c4'; g.fillText(alarma ? '! 1 ISSUE' : 'ALL GOOD', w - 36, 40);
    g.textAlign = 'center';
    const ajusta = (t, tam, max) => { g.font = `900 ${tam}px ${F}`; while (g.measureText(t).width > max && tam > 20) { tam -= 4; g.font = `900 ${tam}px ${F}`; } };
    if (alarma) {
      g.fillStyle = '#ffffff'; ajusta('GROUP CALLS:', 120, w - 80); g.fillText('GROUP CALLS:', w / 2, 190);
      g.fillStyle = '#ffd23f'; ajusta('UNAVAILABLE', 170, w - 60); g.fillText('UNAVAILABLE', w / 2, 340);
    } else {
      g.fillStyle = '#5cf2a0'; ajusta('ALL SYSTEMS OK', 150, w - 70); g.fillText('ALL SYSTEMS OK', w / 2, 270);
    }
    // fichas de servicios
    const sv = ['CALLS', 'MAIL', 'CLOUD', 'MSGS', 'STORE'];
    sv.forEach((s, i) => {
      const x = 62 + i * 190, y = 450, rojo = alarma && i === 0;
      g.fillStyle = rojo ? '#7a1020' : 'rgba(255,255,255,0.10)'; g.beginPath(); g.roundRect(x, y, 170, 78, 18); g.fill();
      g.fillStyle = rojo ? '#ff4455' : '#37e08a'; g.beginPath(); g.arc(x + 34, y + 39, 14, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.font = `900 32px ${F}`; g.textAlign = 'left'; g.fillText(s, x + 60, y + 41);
    });
  });
}

registrar('apple_estado', {
  mundo: 'actual',
  desc: 'Monitor de pared 2,6×1,46 m (espalda en z = 0, base en y = 0; súbelo con `en`) con dos caras: partes.ok «ALL SYSTEMS OK» (visible) y partes.alarma «GROUP CALLS: UNAVAILABLE» (oculta). Para el aviso: partes.ok.visible = false; partes.alarma.visible = true.',
  op: { ancho: 2.6, color: '#1c1e27', luz: true },
}, (o) => {
  const p = new Pieza('apple_estado');
  const w = o.ancho, h = w * 576 / 1024 + 0.08;
  p.caja({ tam: [w, h, 0.06], en: [0, 0, 0.03], color: o.color });
  const ok = p.parte('ok');
  ok.plano({ tam: [w - 0.08, h - 0.08], en: [0, h / 2, 0.064], textura: cara('apple_estado_ok', false), emite: true, fuerza: 1.45 });
  if (o.luz) ok.luz({ en: [0, h / 2, 1.3], color: '#8fc2ff', fuerza: 1.6, alcance: 7 });
  const al = p.parte('alarma');
  al.plano({ tam: [w - 0.08, h - 0.08], en: [0, h / 2, 0.066], textura: cara('apple_estado_alarma', true), emite: true, fuerza: 1.6 });
  if (o.luz) al.luz({ en: [0, h / 2, 1.3], color: '#ff4a55', fuerza: 1.0, alcance: 7 });
  const g = p.fin();
  g.userData.partes.alarma.visible = false;
  return g;
});
