// Alambrada de concertina: un rollo de espino en espiral a lo largo de X (centrado), para poner encima de una valla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('base_alambre', {
  mundo: 'actual',
  desc: 'Rollo de alambre de espino (concertina) a lo largo de X, `largo` m, radio 0,28. El origen es el eje del rollo.',
  op: { largo: 6, radio: 0.28, paso: 0.32, color: '#c9ced8' },
}, (o) => {
  const p = new Pieza('base_alambre');
  const pts = [], vueltas = Math.max(2, Math.round(o.largo / o.paso)), porVuelta = 10;
  for (let i = 0; i <= vueltas * porVuelta; i++) {
    const a = (i / porVuelta) * Math.PI * 2, x = -o.largo / 2 + (i / (vueltas * porVuelta)) * o.largo;
    pts.push([x, Math.cos(a) * o.radio, Math.sin(a) * o.radio]);
  }
  p.tubo({ puntos: pts, radio: 0.012, lados: 4, curva: false, color: o.color });
  return p.fin();
});
