// plaza_casa — casa estrecha de canal holandesa: ladrillo, ventanas altas de marco blanco, frontón (escalonado, de campana, de cuello o de punta)
// y viga de polea. Fachada a +Z; origen en el centro de la base. Cambia con `semilla`; `luces: true` enciende las ventanas.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono, mezclaColor, azar } from '../motor/src/util.js';

registrar('plaza_casa', { mundo: 'comun', desc: 'Casa estrecha holandesa de ladrillo con frontón (remate: escalonado | campana | cuello | punta), viga de polea y ventanas altas. 3 m de ancho por defecto.', op: { ancho: 3.2, fondo: 6, pisos: 3, altoPiso: 2.7, color: '#b04a32', piedra: '#efe4cc', marco: '#f7f1e2', remate: 'escalonado', luces: false, puerta: '#2f6a63', semilla: 1 } }, (o) => {
  const p = new Pieza('plaza_casa', { tinta: 'edificio' });
  const r = azar(o.semilla * 13 + 5);
  const W = o.ancho, D = o.fondo, h1 = o.altoPiso, H = h1 * o.pisos;
  const ladrillo = tex.ladrillo({ color: o.color });
  // forma del cuerpo + frontón
  const x = W / 2, G = Math.max(1.6, W * 0.8);
  let forma, gable = G;
  if (o.remate === 'escalonado') {
    const n = 4, paso = G / (n + 0.5);
    forma = [[-x, 0], [x, 0], [x, H]];
    for (let i = 0; i < n; i++) { const xa = x - i * ((x - 0.18) / n), xb = x - (i + 1) * ((x - 0.18) / n), y = H + (i + 1) * paso * 0.8; forma.push([xa, y], [xb, y]); }
    const tope = H + n * paso * 0.8 + 0.12;
    forma.push([0.18, tope], [-0.18, tope]);
    for (let i = n - 1; i >= 0; i--) { const xa = -(x - (i + 1) * ((x - 0.18) / n)), xb = -(x - i * ((x - 0.18) / n)), y = H + (i + 1) * paso * 0.8; forma.push([xa, y], [xb, y]); }
    forma.push([-x, H]);
    gable = tope - H;
  } else if (o.remate === 'campana') {
    forma = [[-x, 0], [x, 0], [x, H], [x, H + 0.35], [x * 0.78, H + 0.55], [x * 0.62, H + 0.9], [x * 0.62, H + 1.1], [x * 0.4, H + 1.4], [x * 0.28, H + 1.8], [x * 0.3, H + 2.25], [0, H + 2.5],
      [-x * 0.3, H + 2.25], [-x * 0.28, H + 1.8], [-x * 0.4, H + 1.4], [-x * 0.62, H + 1.1], [-x * 0.62, H + 0.9], [-x * 0.78, H + 0.55], [-x, H + 0.35], [-x, H]];
    gable = 2.5;
  } else if (o.remate === 'cuello') {
    forma = [[-x, 0], [x, 0], [x, H], [x, H + 0.3], [x * 0.55, H + 0.5], [x * 0.55, H + 1.9], [x * 0.7, H + 2.1], [0, H + 2.5], [-x * 0.7, H + 2.1], [-x * 0.55, H + 1.9], [-x * 0.55, H + 0.5], [-x, H + 0.3], [-x, H]];
    gable = 2.5;
  } else {
    gable = Math.max(2, W * 0.75);
    forma = [[-x, 0], [x, 0], [x, H], [0, H + gable], [-x, H]];
  }
  p.extrusion({ forma, fondo: D, textura: ladrillo });
  // tejado visible por detrás del frontón (solo se ve desde arriba o de lado): dos faldones
  // cornisas de piedra por piso
  for (let i = 1; i <= o.pisos; i++) p.caja({ tam: [W + 0.18, 0.12, 0.2], en: [0, i * h1 - 0.1, D / 2 + 0.05], color: o.piedra, funde: false });
  // zócalo
  p.caja({ tam: [W + 0.1, 0.5, 0.1], en: [0, 0, D / 2 + 0.02], color: tono(o.color, 0.55) });
  // remate: piedra y bola en la cumbre
  p.caja({ tam: [0.5, 0.12, 0.3], centro: true, en: [0, H + gable + 0.06, 0], color: o.piedra });
  p.esfera({ radio: 0.14, en: [0, H + gable + 0.25, 0], color: o.piedra });
  const z = D / 2 + 0.03;
  const vent = (cx, y, a, alto) => {
    p.caja({ tam: [a + 0.24, alto + 0.24, 0.06], en: [cx, y - 0.12, z], color: o.marco });
    p.caja({ tam: [a, alto, 0.06], en: [cx, y, z + 0.02], ...(o.luces ? { color: '#ffd98a', emite: '#ffb450', fuerza: 1.5 } : { color: '#3e5f8f' }) });
    p.caja({ tam: [0.05, alto, 0.05], en: [cx, y, z + 0.06], color: o.marco }); p.caja({ tam: [a, 0.05, 0.05], en: [cx, y + alto * 0.62, z + 0.06], color: o.marco });
    p.caja({ tam: [a + 0.4, 0.1, 0.12], en: [cx, y + alto + 0.1, z + 0.02], color: o.piedra });   // dintel
  };
  const nv = W > 2.8 ? 2 : 1;
  for (let f = 0; f < o.pisos; f++) {
    const y0 = f * h1 + 0.6, alto = h1 - 1.2 - (f === 0 ? 0.0 : 0), a = Math.min(0.85, W / (nv + 1) - 0.45);
    for (let k = 0; k < nv; k++) {
      if (f === 0 && k === (nv > 1 ? 0 : 0) && nv > 1) {   // puerta en el primer hueco
        const pw = 0.95, px = -W / 4 * 1.0;
        p.caja({ tam: [pw + 0.3, 2.35, 0.08], en: [px, 0.25, z], color: o.piedra });
        p.caja({ tam: [pw, 2.1, 0.08], en: [px, 0.25, z + 0.03], textura: tex.tablones({ color: o.puerta, tablas: 3, metros: 1 }) });
        p.caja({ tam: [pw + 0.5, 0.25, 0.7], en: [px, 0, z + 0.3], color: tono(o.piedra, 0.85) });
        p.caja({ tam: [pw + 0.2, 0.25, 0.5], en: [px, 0.25, z + 0.25], color: tono(o.piedra, 0.9) });
        p.esfera({ radio: 0.05, en: [px + pw * 0.3, 1.2, z + 0.1], lados: 8, color: '#f6c32c' });
        p.caja({ tam: [pw, 0.4, 0.05], en: [px, 2.1, z + 0.045], color: o.luces ? '#ffd98a' : '#3e5f8f', ...(o.luces ? { emite: '#ffb450', fuerza: 1.3 } : {}) });
      } else if (f === 0 && nv === 1) {
        const pw = 0.95;
        p.caja({ tam: [pw + 0.3, 2.35, 0.08], en: [0, 0.25, z], color: o.piedra });
        p.caja({ tam: [pw, 2.1, 0.08], en: [0, 0.25, z + 0.03], textura: tex.tablones({ color: o.puerta, tablas: 3, metros: 1 }) });
        p.caja({ tam: [pw + 0.5, 0.25, 0.7], en: [0, 0, z + 0.3], color: tono(o.piedra, 0.85) });
        p.esfera({ radio: 0.05, en: [pw * 0.3, 1.2, z + 0.1], lados: 8, color: '#f6c32c' });
      } else {
        const x1 = nv > 1 ? (k - 0.5) * (W / 2) : 0;
        vent(x1, y0 + (f === 0 ? 0.3 : 0), a, alto - (f === 0 ? 0.3 : 0));
      }
    }
  }
  // viga de polea y gancho bajo la cumbre
  const yv = H + Math.min(gable * 0.55, 1.4);
  p.caja({ tam: [0.14, 0.14, 0.9], en: [0, yv, D / 2 + 0.3 - 0.45 + 0.45], color: '#4a3020', centro: false, gira: [0, 0, 0] });
  p.tubo({ puntos: [[0, yv, D / 2 + 0.7], [0, yv - 0.7, D / 2 + 0.7]], radio: 0.012, lados: 4, color: '#2a2030', tinta: false });
  // ventana pequeña del desván bajo el frontón
  if (o.remate !== 'punta') { p.caja({ tam: [0.5, 0.7, 0.05], en: [0, H + 0.45, z], color: o.luces ? '#ffd98a' : '#3e5f8f', ...(o.luces ? { emite: '#ffb450', fuerza: 1.3 } : {}) }); }
  return p.fin();
});
