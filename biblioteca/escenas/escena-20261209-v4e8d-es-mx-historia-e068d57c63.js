// La historia: «AF is short of water» (Midway). Ver planos.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import midway from './platos/midway.js';
import sotano from './platos/sotano.js';
import washington from './platos/washington.js';
import buque from './platos/buque.js';
import parque from './platos/parque.js';
import mar from './platos/mar.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 63.99,
  palabras: './palabras.json',
  platos: { midway, sotano, washington, buque, parque, mar },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
