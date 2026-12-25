// El gran fraude de los diamantes (1872) · es-MX
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import cerro from './platos/cerro.js';
import banco from './platos/banco.js';
import joyeria from './platos/joyeria.js';
import londres from './platos/londres.js';
import campamento from './platos/campamento.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 62.14,                     // la misma que data-duration
  palabras: './palabras.json',
  platos: { cerro, banco, joyeria, londres, campamento },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
