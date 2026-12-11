// Fila de puestos de redacción: mesa corrida con n ordenadores encendidos (pantallas a +Z), sillas de espaldas, tazas y papeles.
import { Pieza, registrar, hacer, tex } from '../motor/src/motor.js';

registrar('redaccion_fila', {
  mundo: 'comun',
  desc: 'Mesa corrida de redacción (n puestos de 1,3 m a lo largo de X, centrada en x=0, fondo 0,8). Pantallas que emiten hacia +Z, sillas en el lado +Z mirando a -Z, tazas y papeles. Cambia con `semilla`.',
  op: { n: 3, semilla: 1, tablero: '#d9d2c3', sillas: true, acento: '#5cf2c2' },
}, (o) => {
  const p = new Pieza('redaccion_fila');
  let s = o.semilla * 7919 + 13;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const W = o.n * 1.3, D = 0.8, H = 0.75;
  p.caja({ tam: [W, 0.05, D], en: [0, H - 0.05, 0], textura: tex.madera({ color: o.tablero }) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, H - 0.05, 0.05], en: [sx * (W / 2 - 0.06), 0, sz * (D / 2 - 0.06)], color: '#2f3340' });
  p.caja({ tam: [W - 0.2, 0.3, 0.02], en: [0, H - 0.4, -D / 2 + 0.05], color: '#4a4f5f' }); // faldón trasero
  const tipos = ['codigo', 'grafica', 'escritorio', 'terminal', 'tabla', 'codigo'];
  const acentos = [o.acento, '#ffd166', '#7ab8ff', '#ff7eb6', '#9dff7a'];
  const tazas = ['#e2434b', '#f6c32c', '#fbf7ee', '#3d7fd9', '#2fa7a0'];
  for (let i = 0; i < o.n; i++) {
    const x = -W / 2 + 0.65 + i * 1.3;
    p.pon(hacer('ordenador', { pantalla: tipos[Math.floor(r() * tipos.length)], acento: acentos[Math.floor(r() * acentos.length)], semilla: 1 + Math.floor(r() * 9), torre: r() < 0.6 }), { en: [x, H, -0.05] });
    const k = r();
    if (k < 0.7) p.pon(hacer('redaccion_taza', { color: tazas[Math.floor(r() * tazas.length)] }), { en: [x - 0.42 + r() * 0.1, H, 0.12] });
    else p.pon(hacer('libros', { n: 3, semilla: i + o.semilla }), { en: [x - 0.4, H, 0.05], escala: 0.8 });
    if (r() < 0.5) p.plano({ tam: [0.2, 0.28], en: [x + 0.4, H + 0.005, 0.15], gira: [-90, (r() - 0.5) * 60, 0], color: '#f6f3ea', tinta: false });
    if (o.sillas) p.pon(hacer('silla_oficina', { color: ['#3a6fd8', '#2fa7a0', '#e2434b', '#f6c32c', '#7b4ccf'][Math.floor(r() * 5)] }), { en: [x + (r() - 0.5) * 0.3, 0, D / 2 + 0.35 + r() * 0.2], gira: 180 + (r() - 0.5) * 50 });
  }
  return p.fin();
});
