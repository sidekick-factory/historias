// La caja fuerte de los cien millones. Plan: ../planos.md. Referencia del motor: motor/API.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import salon from './platos/salon.js';
import juzgado from './platos/juzgado.js';
import calle from './platos/calle.js';
import opera from './platos/opera.js';
import tribunales from './platos/tribunales.js';
import patio from './platos/patio.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 57.05,                   // la misma que data-duration de index.html
  palabras: './palabras.json',
  platos: { salon, juzgado, calle, opera, tribunales, patio },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
