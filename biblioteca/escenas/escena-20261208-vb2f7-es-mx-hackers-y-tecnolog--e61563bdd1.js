// El silbato de la caja de cereales (en). Ver ../planos.md. Los platós y los actos se escriben en platos/ y actos/.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import calle from './platos/calle.js';
import centralita from './platos/centralita.js';
import oficina from './platos/oficina.js';
import cuarto from './platos/cuarto.js';
import tienda from './platos/tienda.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 64.68,
  palabras: './palabras.json',
  platos: { calle, centralita, oficina, cuarto, tienda },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
