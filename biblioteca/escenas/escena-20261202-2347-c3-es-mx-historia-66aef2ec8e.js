// La historia: la flota que cruzó una colina (Constantinopla, 1453). El plan, en ../planos.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import colina from './platos/colina.js';
import campamento from './platos/campamento.js';
import cadena from './platos/cadena.js';
import muralla_mar from './platos/muralla_mar.js';
import cocina from './platos/cocina.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 58.69,                   // la misma que data-duration de index.html
  palabras: './palabras.json',
  platos: { colina, campamento, cadena, muralla_mar, cocina },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
