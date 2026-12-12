import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import tienda from './platos/tienda.js';
import licoreria from './platos/licoreria.js';
import sala from './platos/sala.js';
import calle from './platos/calle.js';
import pizarra from './platos/pizarra.js';
import loteria from './platos/loteria.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 59.10,                   // la misma que data-duration
  palabras: './palabras.json',
  platos: { tienda, licoreria, sala, calle, pizarra, loteria },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
