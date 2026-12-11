// La colina que Napoleón regaló (Austerlitz). Referencia del motor: motor/API.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import colina from './platos/colina.js';
import campo from './platos/campo.js';
import tienda from './platos/tienda.js';
import valle from './platos/valle.js';
import poker from './platos/poker.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 59.66,
  palabras: './palabras.json',
  platos: { colina, campo, tienda, valle, poker },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
