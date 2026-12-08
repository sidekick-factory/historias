// Plató «laboratorio»: papel continuo pijama (bandas verdes y agujeros de arrastre) que sale de una impresora, cruza la
// mesa, cuelga por el canto y se amontona en el suelo en pliegues, con unos cuantos derramados hacia delante.
// ORIGEN: en el suelo, justo debajo del canto delantero de la mesa (x = centro de la impresora). La hoja va hacia +Z.
// partes.colgante (la tira que cuelga; su textura corre sola con `velocidad`), partes.pila (pivote en el suelo: escálala
// en Y para que crezca el montón) y partes.derrame (los pliegues sueltos del suelo).
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

const PAG = 0.28;   // alto de una hoja plegada (m)

function texPapel(ancho, clave) {
  return texturaPropia(`laboratorio-papel:${ancho}:${clave}`, [ancho, PAG], [256, 192], (g, w, h) => {
    g.fillStyle = '#fbfbf3'; g.fillRect(0, 0, w, h);
    const m = 20;
    for (let i = 0; i < 6; i += 2) { g.fillStyle = '#9fe3ae'; g.fillRect(m, (i * h) / 6, w - m * 2, h / 6); }
    g.fillStyle = '#ecece2'; g.fillRect(0, 0, m, h); g.fillRect(w - m, 0, m, h);
    g.fillStyle = '#8d8f9c';
    for (let y = 8; y < h; y += 16) { for (const x of [m / 2, w - m / 2]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }
    g.strokeStyle = '#9a9a92'; g.lineWidth = 2; g.setLineDash([6, 5]);
    for (const x of [m, w - m]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.beginPath(); g.moveTo(0, 1); g.lineTo(w, 1); g.stroke(); g.setLineDash([]);
    // renglones impresos
    g.fillStyle = '#4a5068';
    for (let y = 10; y < h - 6; y += 11) { let x = m + 8; const fin = m + 8 + ((y * 37) % 150) + 40; while (x < Math.min(fin, w - m - 8)) { const l = 6 + ((x * 13 + y * 7) % 22); g.fillRect(x, y, l, 4); x += l + 5; } }
  });
}

registrar('laboratorio_papel', {
  mundo: 'actual',
  desc: 'Papel continuo pijama que sale de una impresora sobre una mesa, cuelga por el canto y se amontona en el suelo (origen: suelo bajo el canto delantero de la mesa; la hoja va hacia +Z). partes.colgante, partes.pila (escala Y = montón que crece), partes.derrame.',
  op: { alto: 0.78, entra: 0.2, salida: 0.12, ancho: 0.36, pliegues: 16, derrame: 4, velocidad: 0.05, semilla: 1 },
}, (o) => {
  const p = new Pieza('laboratorio_papel');
  const W = o.ancho, H = o.alto, z0 = 0.022;
  let s = o.semilla * 9301 + 49297; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const mueve = texPapel(W, 'mueve'), quieto = texPapel(W, 'quieto');

  // sobre la mesa: de la boca de la impresora al canto
  const caida = o.salida - 0.012, largoA = Math.hypot(o.entra, caida), angA = Math.atan2(caida, o.entra) * 180 / Math.PI;
  p.plano({ tam: [W, largoA], en: [0, H + 0.012 + caida / 2, -o.entra / 2], suelo: true, gira: [angA, 0, 0], textura: mueve, dobleCara: true });
  // la curva del canto
  p.cilindro({ radio: z0, alto: W, centro: true, gira: [0, 0, 90], en: [0, H - 0.005, z0 * 0.2], lados: 10, color: '#f2f2ea', sombra: false });

  // el montón en el suelo
  const n = o.pliegues, gr = 0.012, hp = n * gr;
  const pila = p.parte('pila', { en: [0, 0, z0 + PAG / 2] });
  for (let i = 0; i < n; i++) {
    pila.caja({ tam: [W, gr * 0.9, PAG], en: [(r() - 0.5) * 0.03, i * gr, (i % 2 ? 0.018 : -0.008)], gira: [0, (r() - 0.5) * 6, 0], color: i % 2 ? '#f7f7ee' : '#d8f2dc', funde: i > 0 });
  }

  // la tira que cuelga del canto hasta lo alto del montón
  const col = p.parte('colgante', { en: [0, 0, z0] });
  col.plano({ tam: [W, H - hp], en: [0, hp + (H - hp) / 2, 0], textura: mueve, dobleCara: true });

  // pliegues derramados hacia delante, en zigzag
  const der = p.parte('derrame', { en: [0, 0, z0 + PAG + 0.03] });
  let z = 0, y = 0.012, x = 0;
  for (let i = 0; i < o.derrame; i++) {
    const alto = i % 2 === 0 ? 0.11 * (1 - i / (o.derrame + 1)) : 0.0;
    const y2 = 0.012 + alto, dy = y2 - y, dz = Math.sqrt(Math.max(0.01, PAG * PAG - dy * dy));
    const giroY = (r() - 0.5) * 14, x2 = x + (r() - 0.5) * 0.06;
    der.plano({ tam: [W, PAG], en: [(x + x2) / 2, (y + y2) / 2, z + dz / 2], suelo: true, gira: [Math.atan2(-dy, dz) * 180 / Math.PI, giroY, 0], textura: quieto, dobleCara: true, funde: i > 0 });
    z += dz; y = y2; x = x2;
  }

  if (o.velocidad) p.anima((t) => { mueve.offset.y = ((t * o.velocidad) / PAG) % 1; });
  return p.fin();
});
