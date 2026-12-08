// Perfiles y capas de sedimento del plató «arena» (el corte del fondo). Ayudas compartidas, sin `registrar`.
// Las alturas son «sobre el lecho» (el lecho del mar está en y = −5,5 del mundo; el agua en y = 0).
export const LECHO_Y = -5.5;
export const COL_CAPAS = ['#f7c948', '#f2a93c', '#e68a30', '#cf6a2c', '#a8482c'];

const claves = (ks) => (x) => {
  if (x <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (x <= ks[i][0]) {
      const [x0, y0] = ks[i - 1], [x1, y1] = ks[i];
      const u = (x - x0) / (x1 - x0);
      return y0 + (y1 - y0) * ((1 - Math.cos(Math.PI * u)) / 2);
    }
  }
  return ks[ks.length - 1][1];
};

/** La barra: cresta a 1,3 m bajo el agua (4,2 sobre el lecho), plana hasta x = 2,8 y cayendo hasta el lecho en x = 5,2 (la punta). */
export const hBarra = claves([[-9, 4.2], [-6, 4.3], [-3, 4.2], [0, 4.25], [2.8, 4.2], [3.8, 3.1], [4.5, 1.7], [5.2, 0]]);
/** La tierra firme: playa que sube desde la cresta (x = −9) hasta +1,2 m sobre el agua. */
export const hTierra = claves([[-45, 6.7], [-18, 6.6], [-15, 6.0], [-12.5, 5.2], [-10.5, 4.6], [-9, 4.2]]);

/** Capas paralelas a la superficie: devuelve [{ forma, color }] (de arriba abajo; la última llega al lecho). */
export function capas(f, xs, d, colores = COL_CAPAS) {
  const n = colores.length, out = [];
  for (let k = 0; k < n; k++) {
    const top = xs.map((x) => [x, Math.max(f(x) - k * d, 0)]);
    const bot = xs.map((x) => [x, k === n - 1 ? 0 : Math.max(f(x) - (k + 1) * d, 0)]);
    if (top.every((p, i) => Math.abs(p[1] - bot[i][1]) < 1e-4)) continue;
    const forma = [];
    for (const p of [...top, ...bot.reverse()]) {
      const q = forma[forma.length - 1];
      if (!q || Math.abs(q[0] - p[0]) > 1e-4 || Math.abs(q[1] - p[1]) > 1e-4) forma.push(p);
    }
    out.push({ forma, color: colores[k] });
  }
  return out;
}

export const rango = (a, b, paso) => { const r = []; for (let x = a; x < b - 1e-6; x += paso) r.push(Math.round(x * 1000) / 1000); r.push(b); return r; };
