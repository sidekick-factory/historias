// Guarida: pilas de papeles con el sello rojo «ULTRASECRETO» (el cebo del proyecto militar falso).
//   ['guarida_papeles', { tipo: 'pila' }]     montón de hojas (0,34 × 0,26 m, `alto` 0,25) con la hoja de arriba sellada y
//                                             una etiqueta sellada en el canto de delante (se lee de frente).
//   ['guarida_papeles', { tipo: 'carpeta' }]  carpeta de cartón de pie, apoyada hacia atrás, con el sello grande (0,5 m).
// Mira a +Z. `semilla` tuerce las hojas.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const ROJO = '#e3141f';

function sello(g, cx, cy, ancho, giro) {
  g.save(); g.translate(cx, cy); g.rotate(giro);
  let tam = 80; g.font = `900 ${tam}px Nunito, sans-serif`;
  while (g.measureText('ULTRASECRETO').width > ancho - 40 && tam > 12) { tam -= 2; g.font = `900 ${tam}px Nunito, sans-serif`; }
  const alto = tam * 1.5;
  g.strokeStyle = ROJO; g.lineWidth = Math.max(6, tam * 0.16);
  g.strokeRect(-ancho / 2, -alto / 2, ancho, alto);
  g.fillStyle = ROJO; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('ULTRASECRETO', 0, tam * 0.06);
  g.restore();
}

// hoja con renglones y el sello cruzado
const texHoja = () => texturaPropia('guarida-papeles-hoja', null, [512, 384], (g, w, h, r) => {
  g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2b3150'; g.fillRect(34, 26, 190, 16);
  g.fillStyle = '#8f96ad';
  for (let i = 0; i < 10; i++) g.fillRect(34, 62 + i * 31, r.entre(200, 440), 7);
  sello(g, w / 2, h * 0.52, 440, -0.2);
});
// cartón de carpeta con el sello grande
const texCarpeta = () => texturaPropia('guarida-papeles-carpeta', null, [384, 512], (g, w, h) => {
  g.fillStyle = '#f0cf7a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#dcb75e'; g.fillRect(0, 0, w, 26);
  g.fillStyle = '#fbf7ec'; g.fillRect(60, 60, 264, 70);
  g.fillStyle = '#2b3150'; g.fillRect(80, 84, 200, 20);
  sello(g, w / 2, h * 0.58, 356, -0.22);
});
// etiqueta del canto (apaisada)
const texEtiqueta = () => texturaPropia('guarida-papeles-etiqueta', null, [512, 128], (g, w, h) => {
  g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, w, h);
  sello(g, w / 2, h / 2, w - 24, 0);
});

registrar('guarida_papeles', {
  mundo: 'comun',
  desc: 'Papeles «ULTRASECRETO» con sello rojo. tipo "pila": montón de hojas (0,34 × 0,26 m, `alto` 0,25 m) con la hoja de arriba sellada y etiqueta sellada en el canto delantero. tipo "carpeta": carpeta de cartón de pie, apoyada atrás (0,38 × 0,5 m). Mira a +Z.',
  op: { tipo: 'pila', alto: 0.25, ancho: 0.34, fondo: 0.26, semilla: 1, etiqueta: true },
}, (o) => {
  const p = new Pieza('guarida_papeles');
  let s = o.semilla * 9301 + 49297;
  const azar = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  if (o.tipo === 'carpeta') {
    const W = 0.38, H = 0.5;
    const c = p.parte('carpeta', { en: [0, 0, 0], gira: [-14, 0, 0] });
    c.caja({ tam: [W, H, 0.035], en: [0, 0, 0], color: '#d9b45a' });
    c.caja({ tam: [W - 0.03, 0.03, 0.03], en: [0, H, 0], color: '#fbf7ec', funde: true });   // hojas que asoman
    c.plano({ tam: [W - 0.02, H - 0.02], en: [0, H / 2, 0.019], textura: texCarpeta(), funde: true });
    return p.fin();
  }
  const { ancho: W, fondo: D, alto: A } = o;
  // el taco en bloques un poco torcidos (cada uno ~4 cm)
  const n = Math.max(2, Math.round(A / 0.045));
  const capa = A / n;
  for (let i = 0; i < n; i++) {
    const dx = (azar() - 0.5) * 0.02, dz = (azar() - 0.5) * 0.02, g = (azar() - 0.5) * 6;
    p.caja({ tam: [W, capa * 0.96, D], en: [dx, i * capa, dz], gira: g, color: i % 2 ? '#f4efe2' : '#e9e2d0', funde: i > 0 });
  }
  // hoja de arriba con su sello
  const gTop = (azar() - 0.5) * 16;
  const arriba = p.parte('hoja', { en: [0, A + 0.004, 0], gira: gTop });
  arriba.plano({ tam: [W * 0.98, D * 0.98], suelo: true, en: [0, 0, 0], textura: texHoja(), funde: true });
  // etiqueta sellada en el canto de delante: se lee desde la cámara
  if (o.etiqueta) p.plano({ tam: [W * 0.9, Math.min(A * 0.7, W * 0.22)], en: [0, A * 0.5, D / 2 + 0.024], textura: texEtiqueta(), funde: true });
  return p.fin();
});
