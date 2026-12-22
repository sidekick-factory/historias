// «Forty chairs»: el juzgado de Tweed y las cuarenta sillas (Nueva York, 1871).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import obra from './platos/obra.js';
import junta from './platos/junta.js';
import redaccion from './platos/redaccion.js';
import restaurante from './platos/restaurante.js';
import muelle from './platos/muelle.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 60.29,
  palabras: './palabras.json',
  platos: { obra, junta, redaccion, restaurante, muelle },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
