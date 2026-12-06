// La historia: la subasta del billete de veinte dólares. Referencia del motor: motor/API.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import aula from './platos/aula.js';
import gradas from './platos/gradas.js';
import campus from './platos/campus.js';
import ring from './platos/ring.js';
import mente from './platos/mente.js';
import parada from './platos/parada.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 58.18,
  palabras: './palabras.json',
  platos: { aula, gradas, campus, ring, mente, parada },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
