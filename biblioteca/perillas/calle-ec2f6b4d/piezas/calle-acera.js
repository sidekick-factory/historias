// Acera de losas (a ras de suelo, 1-2 cm por encima) con bordillo de piedra opcional. `largo` a lo largo de X, `ancho` en Z.
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('calle_acera', {
  mundo: 'comun',
  desc: 'Acera de losas a ras de suelo con bordillo. largo (X), ancho (Z); bordillo: "delante" | "detras" | null.',
  op: { largo: 40, ancho: 2.4, color: '#d49a6a', bordillo: 'delante', colorBordillo: '#a39786' },
}, (o) => {
  const p = new Pieza('calle_acera', { tinta: 'edificio' });
  p.plano({ suelo: true, tam: [o.largo, o.ancho], en: [0, 0.016, 0], textura: tex.sillares({ color: o.color, filas: 2, columnas: 3, metros: 1.1, junta: '#7a4a2c' }), sombra: false, tinta: false });
  if (o.bordillo) {
    const z = (o.bordillo === 'delante' ? 1 : -1) * (o.ancho / 2 - 0.1);
    p.caja({ tam: [o.largo, 0.13, 0.26], en: [0, 0, z], textura: tex.sillares({ color: o.colorBordillo, filas: 1, columnas: 6, metros: 3 }) });
  }
  return p.fin();
});

registrar('calle_tapa', {
  mundo: 'comun',
  desc: 'Tapa de alcantarilla de hierro (disco de 0,8 m con aspa), a ras de suelo.',
  op: { radio: 0.42, color: '#3a3a46' },
}, (o) => {
  const p = new Pieza('calle_tapa', { tinta: 'edificio' });
  p.cilindro({ radio: o.radio, alto: 0.016, en: [0, 0.016, 0], lados: 18, color: o.color });
  p.cilindro({ radio: o.radio * 0.8, alto: 0.006, en: [0, 0.034, 0], lados: 18, color: tono(o.color, 1.5), tinta: false });
  for (const a of [0, 60, 120]) p.caja({ tam: [o.radio * 1.6, 0.008, 0.05], centro: true, en: [0, 0.040, 0], gira: [0, a, 0], color: tono(o.color, 0.6), tinta: false });
  return p.fin();
});

registrar('calle_frutas', {
  mundo: 'comun',
  desc: 'Fruta caída en el suelo (manzanas y naranjas de 14 cm) esparcida en un óvalo de `ancho` × `fondo` m.',
  op: { n: 7, ancho: 1.6, fondo: 0.8, semilla: 1 },
}, (o) => {
  const p = new Pieza('calle_frutas');
  let a = o.semilla * 9301 + 49297;
  const r = () => { a = (a * 9301 + 49297) % 233280; return a / 233280; };
  const cols = ['#d62f2f', '#f08a1c', '#d62f2f', '#f2c230'];
  for (let i = 0; i < o.n; i++) p.esfera({ radio: 0.07, en: [(r() - 0.5) * o.ancho, 0.075, (r() - 0.5) * o.fondo], lados: 8, color: cols[i % cols.length] });
  return p.fin();
});
