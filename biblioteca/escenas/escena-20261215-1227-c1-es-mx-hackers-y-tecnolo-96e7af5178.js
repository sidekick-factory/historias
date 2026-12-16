import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import sotano from './platos/sotano.js';
import banco from './platos/banco.js';
import correos from './platos/correos.js';
import calle from './platos/calle.js';
import prensa from './platos/prensa.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 63.03,
  palabras: './palabras.json',
  platos: { sotano, banco, correos, calle, prensa },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
