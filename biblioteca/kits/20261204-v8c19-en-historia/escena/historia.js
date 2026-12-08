// La historia: Tudor y el hielo al trópico. Referencia: motor/API.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import caribe from './platos/caribe.js';
import muelle from './platos/muelle.js';
import finca from './platos/finca.js';
import carcel from './platos/carcel.js';
import taberna from './platos/taberna.js';
import calcuta from './platos/calcuta.js';
import bodega from './platos/bodega.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 60.23,                   // la misma que data-duration
  palabras: './palabras.json',
  platos: { caribe, muelle, finca, carcel, taberna, calcuta, bodega },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
