// Piezas compartidas del vídeo (las usan varios platós). Se importan con `import '../piezas/hielo.js';` y NO se vuelven
// a registrar en ningún otro fichero.
//   hielo        bloque de hielo (0,6 m), azul celeste, brilla un poco
//   pila_hielo   montón de bloques en pirámide (n bloques)
//   barco_hielo  el bergantín del kit (barco) cargado de bloques de hielo hasta arriba
//   aserrin      montón de aserrín (cono dorado moteado), con bloques asomando si `hielo` > 0
//   cobija       cobija de retazos de colores en forma de bulto (envuelve algo o a alguien; mide `alto`)
//   calor        tres ondas de calor rojas/naranjas que emiten (partes.onda0..2), para moverlas en alFotograma
import { Pieza, tex, texturaPropia, registrar, hacer, util } from '../motor/src/motor.js';
const { tono, azar } = util;

const HIELO = '#9fe0ff';

function bloque(p, en, s, gira = 0, color = HIELO) {
  p.caja({ tam: [s, s * 0.82, s * 0.9], en, gira, color, emite: '#cfefff', fuerza: 0.32, plana: true });
  // brillo: una franja clara en la cara de delante
  p.caja({ tam: [s * 0.14, s * 0.55, 0.01], en: [en[0] - s * 0.25, en[1] + s * 0.14, en[2] + s * 0.455], gira, color: '#ffffff', emite: '#ffffff', fuerza: 0.6, tinta: false, sombra: false });
}

registrar('hielo', { mundo: 'comun', desc: 'Bloque de hielo de 0,6 m (azul celeste, brilla un poco). `tam` lo escala.', op: { tam: 0.6, color: HIELO } }, (o) => {
  const p = new Pieza('hielo');
  bloque(p, [0, 0, 0], o.tam, 0, o.color);
  return p.fin();
});

registrar('pila_hielo', { mundo: 'comun', desc: 'Pila de bloques de hielo en pirámide (`n` bloques de `tam` m).', op: { n: 10, tam: 0.6, color: HIELO, semilla: 1 } }, (o) => {
  const p = new Pieza('pila_hielo');
  const r = azar(o.semilla), s = o.tam;
  let base = 1; while ((base * (base + 1)) / 2 < o.n) base++;
  let quedan = o.n;
  for (let f = 0; f < base && quedan > 0; f++) {
    const enFila = Math.min(base - f, quedan);
    for (let i = 0; i < enFila; i++) {
      const c = tono(o.color, r.entre(0.92, 1.08));
      bloque(p, [(i - (enFila - 1) / 2) * s * 1.04, f * s * 0.84, r.entre(-0.06, 0.06)], s, r.entre(-6, 6), c);
    }
    quedan -= enFila;
  }
  return p.fin();
});

registrar('barco_hielo', { mundo: 'comun', desc: 'Bergantín de madera (el «barco» del kit, 9 m, proa a +X) cargado hasta arriba de bloques de hielo. Se ve de costado desde +Z; se hunde `calado` bajo y = 0.', op: { largo: 9, color: '#9a6535', vela: '#f6eedb', color2: '#1f8fd0', calado: 0.35, filas: 3 } }, (o) => {
  const p = new Pieza('barco_hielo');
  p.pon(hacer('barco', { largo: o.largo, manga: 2.6, color: o.color, vela: o.vela, color2: o.color2, calado: o.calado, escudos: false }), { en: [0, 0, 0] });
  const yc = -o.calado + 1.37, s = 0.62, L = o.largo;
  const r = azar(7);
  for (let f = 0; f < o.filas; f++) {
    const n = 7 - f * 2;
    for (let i = 0; i < n; i++) for (const z of [-0.5, 0.18]) {
      const x = -L * 0.2 + (i + f) * s * 1.02 + 0.2;
      if (x > L * 0.36) continue;
      if (Math.abs(x - L * 0.04) < 0.35) continue;   // el mástil
      bloque(p, [x, yc + f * s * 0.84, z + r.entre(-0.05, 0.05)], s, r.entre(-5, 5), tono(HIELO, r.entre(0.92, 1.08)));
    }
  }
  return p.fin();
});

const texAserrin = () => texturaPropia('aserrin-motas', 1.2, 256, (g, w, h, r) => {
  g.fillStyle = '#e8b862'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = ['#c98f3c', '#f6d58f', '#b97a2e', '#fbe3a8'][i % 4];
    g.fillRect(r() * w, r() * h, 2 + r() * 5, 1 + r() * 2.5);
  }
});

registrar('aserrin', { mundo: 'comun', desc: 'Montón de aserrín (cono dorado moteado, `radio` 1,4 · `alto` 1,1). `hielo` = bloques que asoman.', op: { radio: 1.4, alto: 1.1, hielo: 0, semilla: 2 } }, (o) => {
  const p = new Pieza('aserrin');
  const R = o.radio, H = o.alto;
  p.torno({ perfil: [[R, 0], [R * 0.86, H * 0.28], [R * 0.6, H * 0.66], [R * 0.3, H * 0.92], [0.001, H]], lados: 22, textura: texAserrin() });
  const r = azar(o.semilla);
  for (let i = 0; i < o.hielo; i++) {
    const a = -0.8 + (i / Math.max(1, o.hielo - 1)) * 1.6, d = R * 0.42;
    bloque(p, [Math.sin(a) * d, H * 0.5, Math.cos(a) * d], 0.55, r.entre(-15, 15));
  }
  return p.fin();
});

const texCobija = () => texturaPropia('cobija-retazos', 0.9, 256, (g, w, h, r) => {
  const cols = ['#e2453c', '#f2b630', '#3d8fe0', '#4fb35a', '#e77fb3', '#f6eedb'];
  const n = 4, c = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = cols[(i * 3 + j * 2 + Math.floor(r() * 2)) % cols.length]; g.fillRect(i * c, j * c, c, c);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    for (let k = 0; k < 6; k++) g.fillRect(i * c + 6 + k * c / 7, j * c + c / 2 - 2, c / 14, 3);
  }
  g.strokeStyle = '#5a2d1e'; g.lineWidth = 3; g.setLineDash([7, 5]);
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * c, 0); g.lineTo(i * c, h); g.stroke(); g.beginPath(); g.moveTo(0, i * c); g.lineTo(w, i * c); g.stroke(); }
});

registrar('cobija', { mundo: 'comun', desc: 'Cobija de retazos de colores en forma de bulto (campana de `alto` m y `radio`): envuelve un bloque de hielo o a un personaje que se pone detrás y asoma la cabeza.', op: { alto: 1.2, radio: 0.62 } }, (o) => {
  const p = new Pieza('cobija');
  const R = o.radio, H = o.alto;
  p.torno({ perfil: [[R * 1.08, 0], [R, H * 0.1], [R * 0.92, H * 0.55], [R * 0.74, H * 0.86], [R * 0.42, H * 0.98], [0.001, H]], lados: 20, textura: texCobija() });
  return p.fin();
});

registrar('calor', { mundo: 'comun', desc: 'Tres ondas de calor (rayas onduladas rojas y naranjas que emiten) de `largo` m, apuntando a +X. partes.onda0..2 para moverlas en alFotograma.', op: { largo: 1.4 } }, (o) => {
  const p = new Pieza('calor');
  const cols = ['#ff3b2f', '#ff8a1f', '#ffc21f'];
  for (let k = 0; k < 3; k++) {
    const q = p.parte('onda' + k, { en: [0, (k - 1) * 0.42, 0] });
    const pts = []; for (let i = 0; i <= 16; i++) { const x = (i / 16) * o.largo; pts.push([x, Math.sin(i * 1.15 + k) * 0.09, 0]); }
    q.tubo({ puntos: pts, radio: 0.045, lados: 6, emite: cols[k], fuerza: 1.7, sombra: false });
    q.cilindro({ radio: 0.12, radio2: 0, alto: 0.24, en: [o.largo + 0.1, pts[16][1], 0], gira: [0, 0, -90], centro: true, lados: 8, emite: cols[k], fuerza: 1.7, sombra: false });
  }
  return p.fin();
});

registrar('corona_hielo', { mundo: 'comun', desc: 'Corona de hielo de 0,36 m (aro con cinco puntas de cristal azul que emiten). Se pone sobre la cabeza con lleva().', op: { tam: 0.36 } }, (o) => {
  const p = new Pieza('corona_hielo');
  const R = o.tam * 0.5;
  p.cilindro({ radio: R, alto: o.tam * 0.28, lados: 14, color: '#bfeaff', emite: '#cfefff', fuerza: 0.5 });
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    p.cilindro({ radio: o.tam * 0.12, radio2: 0, alto: o.tam * 0.5, lados: 5, en: [Math.sin(a) * R * 0.85, o.tam * 0.2, Math.cos(a) * R * 0.85], color: '#9fe0ff', emite: '#cfefff', fuerza: 0.7 });
  }
  return p.fin();
});
