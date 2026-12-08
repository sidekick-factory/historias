// La historia: el vendedor de la Torre Eiffel (planos.md). Los planos están en actos/; los platós, en platos/.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import torre from './platos/torre.js';
import taller from './platos/taller.js';
import hotel from './platos/hotel.js';
import chatarreria from './platos/chatarreria.js';
import mecanico from './platos/mecanico.js';
import calle from './platos/calle.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 57.64,
  palabras: './palabras.json',
  platos: { torre, taller, hotel, chatarreria, mecanico, calle },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
