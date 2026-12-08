// Monitor grande de la guarida (pantalla_hess). `variante: 'acceso'` = panel militar «ACCESS GRANTED · U.S. ARMY»;
// `variante: 'sdinet'` = papeleo «SDInet · ARCHIVO 1 / 4000 · TOP SECRET». `solo: true` deja solo la pantalla
// (para ponerla 1 cm por delante de otro monitor del mismo tamaño y que un plano la saque).
// `en` = centro de la base; la pantalla queda con su centro a 0,51 m sobre `en`.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const F = 'Nunito';

function estrella(g, cx, cy, R, r) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}
function ajusta(g, texto, ancho, tam, peso = 900) {
  g.font = `${peso} ${tam}px ${F}, sans-serif`;
  while (g.measureText(texto).width > ancho && tam > 8) { tam -= 1; g.font = `${peso} ${tam}px ${F}, sans-serif`; }
}

function texAcceso(o) {
  return texturaPropia(`guarida_acceso:${o.ejercito}:${o.sub}`, null, [1024, 640], (g) => {
    g.scale(2, 2);
    const w = 512, h = 320;
    g.fillStyle = '#031a14'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(80,255,160,0.10)'; g.lineWidth = 1;
    for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 52); g.lineTo(x, h); g.stroke(); }
    for (let y = 52; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // cabecera del ejército
    g.fillStyle = '#35561d'; g.fillRect(0, 0, w, 54);
    g.fillStyle = '#ffd23f'; g.fillRect(0, 54, w, 4);
    estrella(g, 34, 28, 19, 8);
    g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff2b0';
    ajusta(g, o.ejercito, 250, 38); g.fillText(o.ejercito, 64, 29);
    g.fillStyle = '#b9f2c4'; g.font = `900 14px ${F}, sans-serif`; g.textAlign = 'right';
    g.fillText('SECURE NETWORK', w - 16, 20); g.fillText('NODE 07 · PENTAGON', w - 16, 40);
    // candado abierto
    g.fillStyle = '#39ff88'; g.strokeStyle = '#39ff88'; g.lineWidth = 12; g.lineCap = 'round';
    g.beginPath(); g.moveTo(112, 128); g.lineTo(112, 108); g.arc(88, 108, 24, 0, Math.PI, true); g.lineTo(64, 120); g.stroke();
    g.fillRect(50, 128, 78, 62);
    g.fillStyle = '#031a14'; g.beginPath(); g.arc(89, 153, 9, 0, 7); g.fill(); g.fillRect(85, 156, 8, 20);
    // texto
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const palabras = o.sub.split(' ');
    g.fillStyle = '#5dff9a';
    g.shadowColor = '#39ff88'; g.shadowBlur = 14;
    palabras.slice(0, 2).forEach((pa, i) => { ajusta(g, pa, 350, 64); g.fillText(pa, 150, 140 + i * 58); });
    g.shadowBlur = 0;
    g.fillStyle = '#ffe27a'; g.font = `900 17px ${F}, sans-serif`;
    g.fillText('CLEARANCE LEVEL 5 · ROOT', 52, 226);
    g.fillStyle = 'rgba(93,255,154,0.25)'; g.fillRect(52, 242, 408, 18);
    g.fillStyle = '#39ff88'; g.fillRect(52, 242, 408, 18);
    g.fillStyle = '#031a14'; for (let x = 70; x < 460; x += 26) g.fillRect(x, 242, 3, 18);
    g.fillStyle = '#b9f2c4'; g.font = `900 13px ${F}, sans-serif`;
    g.fillText('USER: HESS  ·  SESSION OPEN  ·  FILES: 4,096', 52, 288);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  });
}

function texSdinet() {
  return texturaPropia('guarida_sdinet', null, [1024, 640], (g, w0, h0, r) => {
    g.scale(2, 2);
    const w = 512, h = 320;
    g.fillStyle = '#0f2f66'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#071a3a'; g.fillRect(0, 0, w, 56);
    g.fillStyle = '#4fd8ff'; g.fillRect(0, 56, w, 4);
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillStyle = '#7fe8ff'; g.font = `900 36px ${F}, sans-serif`; g.fillText('SDInet', 16, 30);
    g.fillStyle = '#ffe27a'; g.font = `900 21px ${F}, sans-serif`; g.fillText('ARCHIVO 1 / 4000', 150, 31);
    // sello rojo
    g.save(); g.translate(430, 30); g.rotate(-0.12);
    g.strokeStyle = '#ff4b5c'; g.lineWidth = 4; g.strokeRect(-70, -19, 140, 38);
    g.fillStyle = '#ff4b5c'; g.textAlign = 'center'; g.font = `900 24px ${F}, sans-serif`; g.fillText('TOP SECRET', 0, 2);
    g.restore();
    // papeleo
    const titulos = ['MEMORÁNDUM CONFIDENCIAL No. 0417', 'ASUNTO: PRESUPUESTO · DEFENSA ESTRATÉGICA', 'REF: SDI-0001/4000 · NO COPIAR'];
    g.textAlign = 'left'; g.fillStyle = '#ffffff';
    titulos.forEach((t, i) => { g.font = `900 ${i ? 15 : 19}px ${F}, sans-serif`; g.fillStyle = i ? '#cfe6ff' : '#ffffff'; g.fillText(t, 18, 82 + i * 22); });
    let y = 154;
    const pal = ['informe', 'anexo', 'partida', 'comité', 'sección', 'trámite', 'oficio', 'folio', 'archivo', 'cuenta', 'revisión', 'norma'];
    for (let i = 0; i < 9; i++) {
      let x = 18;
      while (x < 480) {
        if (r() < 0.16) { const l = r.entre(40, 90); g.fillStyle = '#05122b'; g.fillRect(x, y - 7, l, 13); x += l + 8; continue; }
        const t = pal[Math.floor(r() * pal.length)] + (r() < 0.2 ? ' §' + Math.floor(r() * 90) : '');
        g.font = `800 13px ${F}, sans-serif`; g.fillStyle = r() < 0.12 ? '#ffe27a' : '#bfdcff';
        const wd = g.measureText(t).width; if (x + wd > 494) break;
        g.fillText(t, x, y); x += wd + 7;
      }
      y += 19;
    }
    g.fillStyle = '#4fd8ff'; g.fillRect(18, 306, 476, 3);
    g.fillStyle = 'rgba(255,255,255,0.06)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.5, 0); g.lineTo(w * 0.2, h); g.lineTo(0, h); g.fill();
  }, 7);
}

registrar('guarida_monitor', {
  mundo: 'comun',
  desc: 'Monitor de la guarida: pantalla grande de 0,85 m con carcasa de tubo; variante acceso (U.S. ARMY / ACCESS GRANTED) o sdinet (papeleo TOP SECRET). `solo` deja solo la pantalla.',
  op: { ancho: 0.95, ejercito: 'U.S. ARMY', sub: 'ACCESS GRANTED', variante: 'acceso', solo: false, luz: true, colorLuz: '#6fffb0', fuerza: 1.5, color: '#d9d0b4' },
}, (o) => {
  const p = new Pieza('guarida_monitor');
  const sw = o.ancho - 0.1, sh = sw * 0.6, cy = 0.51;
  const tx = o.variante === 'sdinet' ? texSdinet() : texAcceso(o);
  if (!o.solo) {
    p.caja({ tam: [o.ancho, sh + 0.1, 0.09], en: [0, cy, 0], centro: true, color: o.color });
    p.caja({ tam: [o.ancho * 0.78, sh * 0.86, 0.2], en: [0, cy, -0.14], centro: true, color: '#c4bb9d' });
    p.caja({ tam: [0.12, cy - (sh + 0.1) / 2 + 0.02, 0.08], en: [0, 0.025, -0.02], color: '#a69f86' });
    p.caja({ tam: [0.46, 0.04, 0.3], en: [0, 0, 0], color: o.color });
    p.caja({ tam: [0.05, 0.012, 0.012], en: [o.ancho / 2 - 0.1, cy - (sh + 0.1) / 2 + 0.025, 0.047], centro: true, color: '#39ff88', emite: '#39ff88', fuerza: 2, tinta: false });
  }
  p.plano({ tam: [sw, sh], en: [0, cy, 0.047], textura: tx, emite: true, fuerza: 1.7, sombra: false });
  if (o.luz && !o.solo) p.luz({ en: [0, cy, 0.8], color: o.colorLuz, fuerza: o.fuerza, alcance: 4.2 });
  return p.fin();
});
