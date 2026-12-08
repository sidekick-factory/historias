// Plató centralita · panel de relés de una central telefónica alemana de 1986 (bastidor gris verdoso con remates amarillos).
import { Pieza, registrar, util } from '../motor/src/motor.js';

const { azar, ruido1, tono } = util;

registrar('centralita_panel', {
  mundo: 'actual',
  desc: 'Bastidor de relés de central telefónica (1,2 m de ancho, 2,6 de alto, 0,5 de fondo): filas de relés, selectores redondos, regleta de conectores con latiguillos, pilotos que parpadean (partes.luces0..2), cabecera con rótulo amarillo y bandeja de cables arriba. El frente mira a +Z.',
  op: { ancho: 1.2, alto: 2.6, fondo: 0.5, color: '#7c958d', remate: '#f2c230', texto: 'GW 1', semilla: 1 },
}, (o) => {
  const p = new Pieza('centralita_panel');
  const W = o.ancho, H = o.alto, D = o.fondo, zf = D / 2, r = azar(o.semilla);
  const zi = zf - 0.07;                       // fondo del nicho donde van montados los relés
  const oscuro = '#2e3835', riel = tono(o.color, 1.12);

  // bastidor: fondo oscuro, postes, zócalo y cabecera
  p.caja({ tam: [W - 0.1, H - 0.2, D - 0.07], en: [0, 0.1, -0.035], color: oscuro });
  for (const sx of [-1, 1]) p.caja({ tam: [0.05, H, D], en: [sx * (W / 2 - 0.025), 0, 0], color: o.color });
  p.caja({ tam: [W, 0.1, D], en: [0, 0, 0], color: o.remate });
  p.caja({ tam: [W, 0.16, D], en: [0, H - 0.16, 0], color: o.color });
  p.caja({ tam: [W + 0.01, 0.03, D + 0.01], en: [0, H - 0.03, 0], color: o.remate, funde: true });
  p.cartel({ texto: o.texto, tam: [0.46, 0.1], en: [0, H - 0.085, zf + 0.008], fondo: o.remate, colorTexto: '#1d1d22', borde: '#1d1d22' });

  // filas de equipos
  const y0 = 0.12, y1 = H - 0.18, filas = 9, fh = (y1 - y0) / filas;
  const tipos = ['reles', 'reles', 'selectores', 'reles', 'conectores', 'reles', 'selectores', 'reles', 'pilotos'];
  if (r() < 0.5) { const t = tipos[2]; tipos[2] = tipos[3]; tipos[3] = t; }
  if (r() < 0.5) { const t = tipos[5]; tipos[5] = tipos[6]; tipos[6] = t; }
  const grupos = [0, 1, 2].map((i) => p.parte('luces' + i, { en: [0, 0, 0] }));
  const ancho = W - 0.16;
  for (let f = 0; f < filas; f++) {
    const y = y0 + f * fh, tipo = tipos[f];
    p.caja({ tam: [W - 0.1, 0.025, 0.06], en: [0, y, zi + 0.03], color: riel });                    // riel de la fila
    if (tipo === 'reles') {
      const n = 12, paso = ancho / n;
      for (let i = 0; i < n; i++) {
        const x = -ancho / 2 + paso * (i + 0.5);
        const tapa = r() < 0.12 ? '#b6c2d6' : r() < 0.15 ? '#e2d8bd' : '#d3d9d1';
        p.caja({ tam: [paso * 0.78, fh * 0.62, 0.08], en: [x, y + 0.035, zi + 0.04], color: tapa });
        p.caja({ tam: [paso * 0.5, 0.018, 0.012], en: [x, y + 0.035 + fh * 0.5, zi + 0.086], color: '#c77b3f', tinta: false, sombra: false });
      }
    } else if (tipo === 'selectores') {
      const n = 6, paso = ancho / n;
      for (let i = 0; i < n; i++) {
        const x = -ancho / 2 + paso * (i + 0.5), yc = y + 0.03 + fh * 0.42;
        p.cilindro({ radio: fh * 0.36, alto: 0.07, lados: 14, centro: true, gira: [90, 0, 0], en: [x, yc, zi + 0.035], color: '#b9784a' });
        p.cilindro({ radio: fh * 0.2, alto: 0.03, lados: 12, centro: true, gira: [90, 0, 0], en: [x, yc, zi + 0.08], color: '#3a3f47', funde: true });
        p.caja({ tam: [fh * 0.06, fh * 0.3, 0.01], en: [x, yc, zi + 0.097], centro: true, gira: [0, 0, r() * 180], color: '#e8e4d6', funde: true, sombra: false });
      }
    } else if (tipo === 'conectores') {
      p.caja({ tam: [ancho, fh * 0.75, 0.04], en: [0, y + 0.03, zi + 0.02], color: '#24272e' });
      const n = 14, paso = ancho / n;
      const tomas = [];
      for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) {
        const x = -ancho / 2 + paso * (i + 0.5), yy = y + 0.03 + fh * (0.24 + k * 0.3);
        p.cilindro({ radio: 0.014, alto: 0.012, lados: 8, centro: true, gira: [90, 0, 0], en: [x, yy, zi + 0.046], color: '#e6dfc8', tinta: false, sombra: false });
        tomas.push([x, yy]);
      }
      const colores = ['#3d7fd9', '#f6f3ea', '#4faa3c', '#3d7fd9', '#ff9a3d'];
      for (let c = 0; c < 3; c++) {                                                                       // latiguillos colgando
        const a = tomas[r.entero(0, n - 1)], b = tomas[r.entero(0, tomas.length - 1)];
        const zc = zi + 0.07, baja = 0.18 + r() * 0.2;
        p.tubo({ puntos: [[a[0], a[1], zc], [a[0], a[1] - 0.06, zc + 0.03], [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - baja, zc + 0.05], [b[0], b[1] - 0.06, zc + 0.03], [b[0], b[1], zc]], radio: 0.009, lados: 5, color: colores[c % colores.length] });
      }
    } else if (tipo === 'pilotos') {
      p.caja({ tam: [ancho, fh * 0.6, 0.04], en: [0, y + 0.04, zi + 0.02], color: '#24272e' });
      const n = 10, paso = ancho / n;
      for (let i = 0; i < n; i++) {
        const x = -ancho / 2 + paso * (i + 0.5), yy = y + 0.04 + fh * 0.3;
        const col = i % 4 === 0 ? '#ff3b30' : i % 3 === 0 ? '#3dff7a' : '#ffb020';
        const g = i % 5 === 2 ? p : grupos[r.entero(0, 2)];                                             // unos fijos, otros parpadean
        g.cilindro({ radio: 0.022, alto: 0.025, lados: 10, centro: true, gira: [90, 0, 0], en: [x, yy, zi + 0.05], emite: col, fuerza: 3.6, sombra: false, tinta: false });
      }
    }
  }
  // pilotos sueltos entre las filas de relés
  for (let i = 0; i < 7; i++) {
    const f = r.entero(0, filas - 1), x = -ancho / 2 + r() * ancho, y = y0 + f * fh + 0.012;
    grupos[i % 3].caja({ tam: [0.03, 0.02, 0.012], en: [x, y, zi + 0.066], emite: r() < 0.5 ? '#ff3b30' : '#ffb020', fuerza: 3.6, sombra: false, tinta: false });
  }
  // lámpara de alarma en la cabecera
  grupos[r.entero(0, 2)].esfera({ radio: 0.05, media: true, en: [W / 2 - 0.14, H, zf - 0.1], emite: '#ff3b30', fuerza: 3.2, sombra: false });

  // bandeja de cables arriba (se junta con la del panel de al lado) y su mazo
  p.caja({ tam: [W + 0.06, 0.09, 0.34], en: [0, H, -0.02], color: '#5d6670' });
  const mazo = ['#e8e0c8', '#9aa0aa', '#d9c79a', '#5a6f9a', '#e8e0c8', '#c9cdd2'];
  for (let i = 0; i < mazo.length; i++) {
    const zz = -0.13 + (i % 3) * 0.08, yy = H + 0.12 + Math.floor(i / 3) * 0.055;
    p.tubo({ puntos: [[-W / 2 - 0.03, yy, zz], [0, yy + 0.012 * ((i % 2) * 2 - 1), zz], [W / 2 + 0.03, yy, zz]], radio: 0.03, lados: 6, color: mazo[i], funde: i > 0, tapas: false });
  }
  // mazo que baja por un lado del frente
  const sx = r() < 0.5 ? -1 : 1, xm = sx * (W / 2 - 0.08);
  p.tubo({ puntos: [[xm, H + 0.05, zf - 0.05], [xm, H - 0.3, zf + 0.02], [xm + sx * 0.005, 0.6, zf + 0.02], [xm, 0.12, zf - 0.02]], radio: 0.022, lados: 6, color: '#cfc7ae', tapas: false });

  const s = o.semilla;
  p.anima((t, g) => {
    const n = Math.floor(t * 6);
    for (let i = 0; i < 3; i++) { const l = g.userData.partes['luces' + i]; if (l) l.visible = ruido1(n + i * 31, s * 7 + i) > 0.4; }
  });
  return p.fin();
});
