import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import muro from './platos/muro.js';
import cuarto from './platos/cuarto.js';
import oficina from './platos/oficina.js';
import porteria from './platos/porteria.js';
import plaza from './platos/plaza.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 55.91,                    // la misma que data-duration
  palabras: './palabras.json',
  platos: { muro, cuarto, oficina, porteria, plaza },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
