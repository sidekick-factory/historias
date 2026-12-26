// La historia: Parker y el Puente de Brooklyn. Referencia: motor/API.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import puente from './platos/puente.js';
import muelle from './platos/muelle.js';
import oficina from './platos/oficina.js';
import departamento from './platos/departamento.js';
import juzgado from './platos/juzgado.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 62.93,
  palabras: './palabras.json',
  platos: { puente, muelle, oficina, departamento, juzgado },
  reparto,
  subtitulos: { maxPalabras: 1 },
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
