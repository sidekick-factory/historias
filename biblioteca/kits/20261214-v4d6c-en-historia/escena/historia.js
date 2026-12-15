import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import ladera from './platos/ladera.js';
import valle from './platos/valle.js';
import colina from './platos/colina.js';
import campamento from './platos/campamento.js';
import paso from './platos/paso.js';
import carretera from './platos/carretera.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 58.20,
  palabras: './palabras.json',
  platos: { ladera, valle, colina, campamento, paso, carretera },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
