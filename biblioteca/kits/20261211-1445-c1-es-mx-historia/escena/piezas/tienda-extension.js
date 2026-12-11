import { Pieza, tex, texturaPropia, registrar } from '../motor/src/motor.js';

// La tienda no tiene pared de frente (la cámara mira desde +Z): el techo de pabellón y el suelo siguen hacia la cámara
// para que ningún plano abierto enseñe el borde del decorado.
function texPabellon() {
  return texturaPropia('tienda-pabellon', [10, 10], [512, 512], (g, w, h) => {
    const n = 10, a = w / n;
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#a82a3a' : '#f0e2b8'; g.fillRect(i * a, 0, a, h); }
    g.fillStyle = '#d9a521'; for (let i = 0; i < n; i++) g.fillRect(i * a - 3, 0, 6, h);
    for (let y = 0; y < h; y += 64) { g.fillStyle = 'rgba(80,30,10,0.07)'; g.fillRect(0, y, w, 2); }
  });
}

registrar('tienda_techo', { mundo: 'comun', desc: 'Techo de pabellón a rayas crema y carmesí (x = ±ancho/2, z de -fondo/2 hacia +Z hasta `hasta`), a la altura `alto`.', op: { ancho: 9.5, fondo: 7, hasta: 16, alto: 3.6 } }, (o) => {
  const p = new Pieza('tienda_techo', { tinta: 'suelo' });
  const largo = o.fondo / 2 + o.hasta;
  p.plano({ suelo: true, tam: [o.ancho, largo], en: [0, o.alto, -o.fondo / 2 + largo / 2], gira: [180, 0, 0], textura: texPabellon(), sombra: false });
  // viga dorada central y dos faldones que cierran el borde de delante
  p.caja({ tam: [0.14, 0.1, largo], en: [0, o.alto - 0.1, -o.fondo / 2 + largo / 2], color: '#d9a521', sombra: false });
  return p.fin();
});

registrar('tienda_suelo', { mundo: 'comun', desc: 'Prolongación del suelo de tablones hacia la cámara (desde el borde de la sala z = fondo/2 hasta `hasta`).', op: { ancho: 40, fondo: 7, hasta: 16, color: '#a8693a' } }, (o) => {
  const p = new Pieza('tienda_suelo', { tinta: 'suelo' });
  const largo = o.hasta - o.fondo / 2;
  p.plano({ suelo: true, tam: [o.ancho, largo], en: [0, -0.003, o.fondo / 2 + largo / 2], textura: tex.tablones({ color: o.color }), sombra: false });
  return p.fin();
});

// Lo que se ve por la puerta abierta de la pared izquierda: un atardecer de campamento, para que no sea un cielo vacío.
function texAfuera() {
  return texturaPropia('tienda-afuera', null, [256, 512], (g, w, h) => {
    const c = g.createLinearGradient(0, 0, 0, h);
    c.addColorStop(0, '#3b3f8f'); c.addColorStop(0.45, '#c8648a'); c.addColorStop(0.7, '#f2a65a'); c.addColorStop(1, '#f7d27a');
    g.fillStyle = c; g.fillRect(0, 0, w, h);
    g.fillStyle = '#3a2a4a'; g.fillRect(0, h * 0.78, w, h * 0.22);                       // suelo lejano
    for (const [x, r] of [[40, 44], [128, 60], [214, 40]]) { g.beginPath(); g.moveTo(x - r, h * 0.78); g.lineTo(x, h * 0.78 - r * 1.2); g.lineTo(x + r, h * 0.78); g.fill(); } // tiendas
    g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(190, h * 0.62, 7, 0, 7); g.fill();     // un fuego lejano
  });
}
registrar('tienda_afuera', { mundo: 'comun', desc: 'Telón de atardecer de campamento para detrás de la puerta (mira a +X; ponlo fuera de la pared izquierda).', op: { ancho: 7, alto: 6 } }, (o) => {
  const p = new Pieza('tienda_afuera');
  p.plano({ tam: [o.ancho, o.alto], en: [0, o.alto / 2 - 1.5, 0], gira: [0, 90, 0], textura: texAfuera(), sombra: false, tinta: false });
  return p.fin();
});
