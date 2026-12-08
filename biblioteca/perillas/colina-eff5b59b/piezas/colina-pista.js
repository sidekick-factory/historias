// Plató «colina»: la pista de troncos engrasados sobre el perfil de la loma (en z = 0, de x = -24 a 15; ponla en [0, 0, 0]).
// Cada tronco va a lo ancho (eje Z), uno cada 0,8 m, tumbado sobre el terreno. Encima, una veta de grasa amarilla que brilla.
// Partes: t0…t13 = los troncos de la ladera izquierda (x -14,4 … -4,0), de abajo arriba, con su grasa aparte en g0…g13;
//         grasa = la grasa del resto de troncos. Para que aparezcan de uno en uno: partes['t' + i].visible = false / true.
import { Pieza, registrar, tex, THREE } from '../motor/src/motor.js';
import { alto, angulo } from './colina-loma.js';

registrar('colina-pista', { mundo: 'naturaleza', desc: 'Pista de troncos engrasados sobre la colina (x -24..15, z = 0). partes t0..t13 (ladera izquierda, de abajo arriba), g0..g13 (su grasa) y grasa (la del resto).', op: { desde: -24, hasta: 15, cada: 0.8, ancho: 3.2, radio: 0.13, color: '#9a6236', grasa: '#ffc93a', barro: '#6e4a2e' } }, (o) => {
  const p = new Pieza('colina-pista');
  const madera = tex.madera({ color: o.color, metros: 1.4, semilla: 4 });
  // la franja de barro bajo los troncos
  const xs = []; for (let x = o.desde - 0.6; x <= o.hasta + 0.6; x += 0.4) xs.push(x);
  const zs = [-o.ancho / 2 - 0.35, -o.ancho / 4, 0, o.ancho / 4, o.ancho / 2 + 0.35];
  const pos = [], uv = [], idx = [];
  for (let j = 0; j < zs.length; j++) for (let i = 0; i < xs.length; i++) { pos.push(xs[i], alto(xs[i], zs[j]) + 0.02, zs[j]); uv.push(xs[i], -zs[j]); }
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) { const a = j * xs.length + i; idx.push(a, a + xs.length, a + 1, a + 1, a + xs.length, a + xs.length + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  p._mete(g, { textura: tex.tierra({ color: o.barro, metros: 2.5, piedras: 20, semilla: 8 }), tinta: false, sombra: false }, false);

  const grasa = p.parte('grasa');
  let n = 0;
  const N = Math.round((o.hasta - o.desde) / o.cada);
  for (let k = 0; k <= N; k++) {
    const x = o.desde + k * o.cada;
    const r = o.radio * (0.9 + 0.2 * ((k * 37) % 7) / 6), a = angulo(x), giro = ((k * 53) % 9) - 4;
    const y = alto(x, 0) + r / Math.cos((a * Math.PI) / 180);
    const ladera = x > -15 + 1e-3 && x < -4 + 1e-3;
    const dest = ladera ? p.parte('t' + n, { en: [x, y, 0] }) : p;
    const c = ladera ? [0, 0, 0] : [x, y, 0];
    dest.cilindro({ radio: r, alto: o.ancho, centro: true, en: c, gira: [90, giro, 0], lados: 9, textura: madera });
    const gr = (giro * Math.PI) / 180, L = o.ancho / 2 + 0.005;
    for (const s of [-1, 1]) dest.cilindro({ radio: r * 0.72, alto: 0.02, centro: true, en: [c[0] + s * L * Math.sin(gr), c[1], c[2] + s * L * Math.cos(gr)], gira: [90, giro, 0], lados: 9, color: '#e8c48a', funde: true });
    const gp = ladera ? p.parte('g' + n, { en: [x, y, 0] }) : grasa;
    const cg = ladera ? [0, 0, 0] : [x, y, 0];
    gp.caja({ tam: [0.13, 0.035, o.ancho * 0.86], centro: true, en: [cg[0], cg[1] + r * 0.9, cg[2]], gira: [0, giro, 0], color: o.grasa, emite: o.grasa, fuerza: 0.6, tinta: false });
    if (ladera) n++;
  }
  return p.fin();
});
