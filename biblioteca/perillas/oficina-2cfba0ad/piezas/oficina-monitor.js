// Monitor de pared de «Seguridad»: tres pantallas apiladas en partes sueltas (v_x, v_privado, v_datos).
// En reposo se ve v_x (la X roja); el plano 16 enciende v_privado y apaga v_x con
//   partes.v_privado.visible = true; partes.v_x.visible = false;
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 1024, H = 576;

const texX = () => texturaPropia('oficina_mon_x', null, [W, H], (g, w, h) => {
  g.fillStyle = '#1a0d14'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a1520'; g.fillRect(0, 0, w, 56);
  for (let i = 0; i < 3; i++) { g.fillStyle = ['#ff5f57', '#febc2e', '#28c840'][i]; g.beginPath(); g.arc(34 + i * 36, 28, 11, 0, 7); g.fill(); }
  g.fillStyle = '#e8e8f0'; g.font = '900 34px sans-serif'; g.textBaseline = 'middle'; g.fillText('REPORTE DE FALLO · ESTADO', 170, 30);
  g.strokeStyle = '#ff2d3d'; g.lineWidth = 26; g.beginPath(); g.arc(w / 2, 280, 150, 0, 7); g.stroke();
  g.lineCap = 'round'; g.lineWidth = 44;
  g.beginPath(); g.moveTo(w / 2 - 82, 198); g.lineTo(w / 2 + 82, 362); g.moveTo(w / 2 + 82, 198); g.lineTo(w / 2 - 82, 362); g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = '900 56px sans-serif'; g.fillText('NO ES UN ERROR', w / 2, 508);
});

const texPrivado = () => texturaPropia('oficina_mon_privado', null, [W, H], (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#12285e'); gr.addColorStop(1, '#0a1230'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1b3a86'; g.fillRect(0, 0, w, 56);
  g.fillStyle = '#e8eefc'; g.font = '900 34px sans-serif'; g.textBaseline = 'middle'; g.fillText('PERFIL · ACCESO', 24, 30);
  const cx = w / 2;
  g.strokeStyle = '#c9d2e6'; g.lineWidth = 30; g.lineCap = 'butt';
  g.beginPath(); g.moveTo(cx - 74, 250); g.lineTo(cx - 74, 190); g.arc(cx, 190, 74, Math.PI, 0); g.lineTo(cx + 74, 250); g.stroke();
  g.fillStyle = '#f2c230'; g.beginPath(); g.roundRect(cx - 135, 240, 270, 190, 26); g.fill();
  g.strokeStyle = '#a97d0e'; g.lineWidth = 8; g.stroke();
  g.fillStyle = '#4a3206'; g.beginPath(); g.arc(cx, 308, 28, 0, 7); g.fill(); g.fillRect(cx - 12, 316, 24, 62);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = '900 88px sans-serif'; g.fillText('PRIVADO', cx, 500);
});

registrar('oficina_monitor', {
  mundo: 'comun',
  desc: 'Monitor de pared de oficina con tres pantallas en partes: v_x (X roja, en reposo), v_privado (candado y PRIVADO) y v_datos (tabla). Espalda en z = 0, base en y = 0.',
  op: { ancho: 2.0, alto: 1.12, color: '#1c1e27', luz: true },
}, (o) => {
  const p = new Pieza('oficina_monitor');
  p.caja({ tam: [o.ancho * 0.22, o.alto * 0.2, 0.05], en: [0, o.alto * 0.72, 0.025], color: '#3a3d4a' });
  p.caja({ tam: [o.ancho, o.alto, 0.06], en: [0, 0, 0.08], color: o.color });
  const sw = o.ancho - 0.08, sh = o.alto - 0.08;
  const y = o.alto / 2, z = 0.115;
  const px = p.parte('v_x', { en: [0, 0, 0] });
  px.plano({ tam: [sw, sh], en: [0, y, z], textura: texX(), emite: true, fuerza: 1.5 });
  const pv = p.parte('v_privado', { en: [0, 0, 0] });
  pv.plano({ tam: [sw, sh], en: [0, y, z + 0.002], textura: texPrivado(), emite: true, fuerza: 1.5 });
  const pd = p.parte('v_datos', { en: [0, 0, 0] });
  pd.pantalla({ tam: [sw, sh], en: [0, y, z + 0.004], tipo: 'tabla', fondo: '#0c1638', acento: '#5cf2c2' });
  if (o.luz) p.luz({ en: [0, y, 1.1], color: '#9cc4ff', fuerza: 1.2, alcance: 4.5 });
  return p.fin();
});
