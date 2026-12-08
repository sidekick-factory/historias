// Pieza compartida (la usan colina, cadena y muralla_mar): galera otomana = el `barco` del kit + una fila de remos en el
// costado que mira a cámara (+Z). Proa a +X. Cada remo es una parte (`remo0`…`remo5`) con su pivote en la borda.
//   ['galera', { en, gira, id, calado: 0.35, rema: false, color2: '#c0392b' }]
//   rema: true → los remos baten solos (función pura de t). `calado: 0` la deja apoyada en tierra (quilla en y ≈ 0,3).
//   La cubierta queda a y ≈ 1,02 - calado + 0,35 (con calado 0,35: y ≈ 1,02). Los marineros se ponen ahí con `en`.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('galera', { mundo: 'medieval', desc: 'Galera otomana: el barco del kit con seis remos por el costado de cámara (partes remo0..remo5). `rema` los hace batir.', op: { largo: 7, calado: 0.35, rema: false, color: '#9a6535', vela: '#f6eedb', color2: '#c0392b', remos: 6, fase: 0 } }, (o) => {
  const p = new Pieza('galera');
  p.pon(hacer('barco', { largo: o.largo, calado: o.calado, color: o.color, vela: o.vela, color2: o.color2, escudos: true }), { en: [0, 0, 0] });
  const L = o.largo, B = 2.3, y0 = -o.calado;
  const yb = y0 + 1.3;                       // la borda
  const remos = [];
  for (let i = 0; i < o.remos; i++) {
    const x = -L * 0.3 + i * (L * 0.62 / Math.max(1, o.remos - 1));
    const zb = B / 2 * (x > L * 0.25 ? 0.8 : 1) + 0.05;
    const r = p.parte('remo' + i, { en: [x, yb, zb] });
    r.tubo({ puntos: [[0, 0.15, -0.2], [0, -0.55, 0.75], [0, -1.15, 1.6]], curva: false, radio: 0.045, lados: 6, color: '#d9a35f' });
    r.caja({ tam: [0.08, 0.55, 0.26], centro: true, en: [0, -1.3, 1.78], gira: [-38, 0, 0], color: '#e8c27a' });
    remos.push('remo' + i);
  }
  if (o.rema) {
    p.anima((t, g) => {
      const w = (t + o.fase) * Math.PI * 2 * 0.9;
      for (const n of remos) {
        const pa = g.userData.partes[n];
        pa.rotation.y = 0.42 * Math.sin(w);          // barrido proa-popa
        pa.rotation.x = -0.22 * Math.cos(w);         // la pala sube y baja
      }
    });
  }
  return p.fin();
});
