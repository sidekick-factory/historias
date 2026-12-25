// Pieza «londres_casa»: casa de ladrillo victoriana de calle de Londres (1871): fachada a +Z en z = 0 (el edificio se
// mete hacia -Z), cornisa, ventanas de guillotina con luz, puerta con escalones, chimeneas con tiestos. Origen: centro del frente, en el suelo.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { azar, tono } = util;

registrar('londres_casa', { mundo: 'comun', desc: 'Casa victoriana de ladrillo (4,6 m de ancho; 3 pisos de 3 m); fachada en z=0, el cuerpo hacia -Z; puerta a la izquierda, derecha o ninguna.', op: { ancho: 4.6, fondo: 6, pisos: 3, altoPiso: 3, color: '#c4452c', piedra: '#efe0bd', marco: '#fff4dc', puerta: 'izq', colorPuerta: '#1d6b8f', luces: 0.55, tejado: '#5b4aa0', reja: true, bajos: '#2b2f6b', semilla: 1 } }, (o) => {
  const p = new Pieza('londres_casa', { tinta: 'edificio' });
  const r = azar(o.semilla * 7 + 3);
  const W = o.ancho, D = o.fondo, h1 = o.altoPiso, H = h1 * o.pisos;
  const lad = tex.ladrillo({ color: o.color, metros: 1.4, semilla: o.semilla });
  p.caja({ tam: [W, H, D], en: [0, 0, -D / 2], textura: lad });
  // zócalo de piedra y bandas entre pisos
  p.caja({ tam: [W + 0.1, 0.7, 0.1], en: [0, 0, 0.03], color: tono(o.piedra, 0.85) });
  for (let f = 1; f < o.pisos; f++) p.caja({ tam: [W + 0.08, 0.16, 0.12], en: [0, f * h1 - 0.08, 0.04], color: o.piedra });
  // cornisa
  p.caja({ tam: [W + 0.4, 0.28, 0.55], en: [0, H - 0.1, 0.12], color: o.piedra });
  p.caja({ tam: [W + 0.5, 0.1, 0.65], en: [0, H + 0.16, 0.14], color: tono(o.piedra, 0.8) });
  // tejado de pizarra (dos aguas con la cumbrera a lo largo de X)
  const hr = Math.min(1.6, D * 0.22), top = H + 0.26;
  p.extrusion({ forma: [[-D / 2, 0], [D / 2, 0], [0, hr]], fondo: W + 0.3, en: [0, top, -D / 2 - 0.05], gira: 90, color: o.tejado });
  // chimeneas con tiestos
  const nch = W > 5.5 ? 3 : 2;
  for (let i = 0; i < nch; i++) {
    const cx = -W / 2 + W * (i + 0.5) / nch + r.entre(-0.2, 0.2), cz = -D * 0.28;
    const alto = r.entre(1.1, 1.7);
    p.caja({ tam: [0.78, alto, 0.7], en: [cx, top - 0.2, cz], textura: lad });
    p.caja({ tam: [0.94, 0.14, 0.86], en: [cx, top - 0.2 + alto, cz], color: o.piedra });
    for (const dx of [-0.2, 0.2]) {
      p.cilindro({ radio: 0.12, radio2: 0.09, alto: 0.5, lados: 8, en: [cx + dx, top - 0.2 + alto + 0.14, cz], color: '#e0793c' });
      p.cilindro({ radio: 0.13, radio2: 0.13, alto: 0.07, lados: 8, en: [cx + dx, top - 0.2 + alto + 0.6, cz], color: '#8a3b22' });
    }
  }
  // ventanas y puerta
  const nv = Math.max(2, Math.round(W / 1.55)), av = W / nv;
  const iP = o.puerta === 'izq' ? 0 : o.puerta === 'der' ? nv - 1 : -1;
  const ventana = (cx, y0, w, h, luz) => {
    p.caja({ tam: [w + 0.46, 0.16, 0.22], en: [cx, y0 + h, 0.05], color: o.piedra });           // dintel
    p.caja({ tam: [w + 0.4, 0.1, 0.3], en: [cx, y0 - 0.1, 0.1], color: o.piedra });            // alféizar
    p.caja({ tam: [w + 0.16, h + 0.08, 0.1], en: [cx, y0 - 0.02, 0.02], color: o.marco });     // marco
    p.caja(luz ? { tam: [w, h, 0.05], en: [cx, y0, 0.08], color: '#ffd98a', emite: '#ffb347', fuerza: 1.6 } : { tam: [w, h, 0.05], en: [cx, y0, 0.08], color: '#3e4b9c' });
    p.caja({ tam: [0.055, h, 0.05], en: [cx, y0, 0.12], color: o.marco });
    for (const k of [0.33, 0.66, 1.0]) p.caja({ tam: [w, 0.05, 0.05], en: [cx, y0 + h * k - 0.025 - (k === 0.66 ? 0 : 0), 0.12], color: o.marco });
  };
  for (let f = 0; f < o.pisos; f++) {
    for (let i = 0; i < nv; i++) {
      const cx = -W / 2 + av * (i + 0.5);
      if (f === 0 && i === iP) {
        const pw = Math.min(1.1, av - 0.3);
        p.caja({ tam: [pw + 0.34, 2.5, 0.2], en: [cx, 0.2, 0.0], color: o.piedra });
        p.caja({ tam: [pw, 2.2, 0.09], en: [cx, 0.2, 0.08], color: o.colorPuerta });
        p.caja({ tam: [pw - 0.3, 0.6, 0.05], en: [cx, 1.55, 0.14], color: '#ffd98a', emite: '#ffb347', fuerza: 1.2 });
        p.caja({ tam: [pw - 0.3, 0.7, 0.04], en: [cx, 0.6, 0.14], color: tono(o.colorPuerta, 0.8) });
        p.esfera({ radio: 0.05, en: [cx + pw * 0.3, 1.1, 0.16], lados: 8, color: '#f2c230' });
        p.caja({ tam: [pw + 0.6, 0.16, 0.6], en: [cx, 0, 0.3], color: '#e6d6b0' });
        p.caja({ tam: [pw + 0.9, 0.16, 0.5], en: [cx, 0, 0.6], color: '#d6c39c' });
      } else if (f === 0) {
        ventana(cx, 1.0, Math.min(0.95, av - 0.6), 1.45, r() < o.luces);
      } else {
        ventana(cx, f * h1 + 0.8, Math.min(0.95, av - 0.6), 1.6, r() < o.luces);
      }
    }
  }
  if (o.reja) {
    const x0 = -W / 2 - 0.1, x1 = W / 2 + 0.1, n = Math.round((x1 - x0) / 0.2);
    for (let i = 0; i <= n; i++) { if (iP >= 0 && Math.abs(x0 + (x1 - x0) * i / n - (-W / 2 + av * (iP + 0.5))) < 0.8) continue; p.cilindro({ radio: 0.018, alto: 0.85, lados: 5, en: [x0 + (x1 - x0) * i / n, 0, 1.05], color: '#1b1d2e', tinta: false }); }
    p.caja({ tam: [x1 - x0, 0.04, 0.04], en: [0, 0.82, 1.05], color: '#1b1d2e', tinta: false });
  }
  return p.fin();
});
