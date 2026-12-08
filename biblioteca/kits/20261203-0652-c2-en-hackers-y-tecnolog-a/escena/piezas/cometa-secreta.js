// Cometa gigante de papel de oficina con el sello «TOP SECRET» y tachones negros de documento censurado. Origen = amarre de la
// cuerda (el cruce de las varillas); mira a +Z. partes.cola (pivote en la punta de abajo). `anima` la mece sola.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cometa_secreta', { mundo: 'comun', desc: 'Cometa gigante de papel con sello TOP SECRET y cola de tachones (≈3,7 m con tam 1,5); origen en el amarre. partes.cola.', op: { tam: 1.5, papel: '#fff1c4', sello: '#d4202a', texto: 'TOP SECRET', mece: 1 } }, (o) => {
  const s = o.tam, p = new Pieza('cometa_secreta');
  const T = [0, 1.15], L = [-1.0, 0.1], R = [1.0, 0.1], B = [0, -1.35];
  const k = (v) => [v[0] * s, v[1] * s];
  // hoja de papel (rombo) y doblez de la esquina
  p.extrusion({ forma: [k(T), k(R), k(B), k(L)], fondo: 0.03, color: o.papel });
  p.extrusion({ forma: [k([0.55, 0.52]), k([0.78, 0.3]), k([0.35, 0.32])], fondo: 0.02, en: [0, 0, 0.025], color: '#e2c98a' });
  // varillas
  p.caja({ tam: [0.05 * s, 2.45 * s, 0.05 * s], centro: true, en: [0, -0.1 * s, -0.04], color: '#8a5a33' });
  p.caja({ tam: [2 * s, 0.05 * s, 0.05 * s], centro: true, en: [0, 0.1 * s, -0.04], color: '#8a5a33' });
  // líneas de texto tachadas
  for (const [y, w] of [[0.85, 0.34], [0.7, 0.5], [-0.35, 0.58], [-0.55, 0.42], [-0.75, 0.2]]) p.caja({ tam: [w * s * 1.6, 0.075 * s, 0.02], centro: true, en: [0, y * s, 0.03], color: '#1c1c28', tinta: false });
  // sello
  p.cartel({ texto: o.texto, tam: [1.9 * s, 0.56 * s], en: [0, 0.1 * s, 0.07], gira: [0, 0, -16], fondo: '#fff1c4', colorTexto: o.sello, borde: o.sello });
  // lacre
  p.cilindro({ radio: 0.13 * s, alto: 0.04, lados: 14, gira: [90, 0, 0], centro: true, en: [0, -0.2 * s, 0.05], color: '#d4202a' });
  // cola de tachones
  const cola = p.parte('cola', { en: [0, B[1] * s, 0.02] });
  const xs = [0, 0.15, -0.14, 0.17, -0.1, 0.12];
  cola.tubo({ puntos: xs.map((x, i) => [x * s, -i * 0.78 * s, 0]), radio: 0.02 * s, lados: 5, color: '#fff6dc', tinta: false });
  for (let i = 1; i < xs.length; i++) cola.caja({ tam: [0.62 * s, 0.17 * s, 0.03], centro: true, en: [xs[i] * s, -i * 0.78 * s, 0], gira: [0, 0, (i % 2 ? 8 : -8)], color: i % 2 ? '#1c1c28' : '#d4202a' });
  p.anima((t, g) => {
    g.rotation.z = Math.sin(t * 0.9 + 1) * 0.04 * o.mece;
    const c = g.userData.partes?.cola; if (c) c.rotation.z = Math.sin(t * 2.2 + 1) * 0.12 * o.mece;
  });
  return p.fin();
});
