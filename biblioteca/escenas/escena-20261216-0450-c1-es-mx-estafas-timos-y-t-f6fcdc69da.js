// La historia: el triple seis de la lotería de Pensilvania (1980). Referencia: motor/API.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import estudio from './platos/estudio.js';
import taller from './platos/taller.js';
import tienda from './platos/tienda.js';
import noche from './platos/noche.js';
import aula from './platos/aula.js';
import tribunal from './platos/tribunal.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 62.34,                   // la misma que data-duration
  palabras: './palabras.json',
  platos: { estudio, taller, tienda, noche, aula, tribunal },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
