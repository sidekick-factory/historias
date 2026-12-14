import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import oficina from './platos/oficina.js';
import soporte from './platos/soporte.js';
import intel from './platos/intel.js';
import noticias from './platos/noticias.js';
import ibm from './platos/ibm.js';
import aula from './platos/aula.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 62.95,
  palabras: './palabras.json',
  platos: { oficina, soporte, intel, noticias, ibm, aula },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
