// La Torre Eiffel que se ve por la ventana de la suite: de día, sin bombillas; de noche, con sus luces doradas.
// Lleva dentro dos copias de la pieza compartida `torre-eiffel` (partes.dia y partes.noche) y enseña una u otra según la
// luz del plano (mira el color de la niebla de la escena: oscuro = noche). Así el mismo plató sirve para los dos momentos.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';
import './torre-eiffel.js';

const esNoche = (g) => {
  let s = g; while (s.parent) s = s.parent;
  const c = s.fog && s.fog.color;
  return c ? (c.r + c.g + c.b) / 3 < 0.2 : false;
};

registrar('hotel_vista', {
  mundo: 'comun',
  desc: 'Torre Eiffel para ver de lejos por una ventana: sin luces de día y con bombillas de noche (cambia sola con la luz del plano). partes.dia, partes.noche.',
  op: { alto: 24, color: '#c0703c' },
}, (o) => {
  const p = new Pieza('hotel_vista', { tinta: 'edificio' });
  p.parte('dia').pon(hacer('torre-eiffel', { alto: o.alto, color: o.color, luces: false }));
  p.parte('noche').pon(hacer('torre-eiffel', { alto: o.alto, color: o.color, luces: true }));
  p.anima((t, g) => {
    const n = esNoche(g), pa = g.userData.partes;
    if (pa.dia) pa.dia.visible = !n;
    if (pa.noche) pa.noche.visible = n;
  });
  return p.fin();
});
