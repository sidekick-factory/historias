// Enterró un gigante de yeso en una granja y la gente pagó por verlo. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import taberna from './platos/taberna.js';
import taller from './platos/taller.js';
import granja from './platos/granja.js';
import carpa from './platos/carpa.js';
import mente from './platos/mente.js';
import restaurante from './platos/restaurante.js';
import juzgado from './platos/juzgado.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 62.50,
  palabras: './palabras.json',
  platos: { taberna, taller, granja, carpa, mente, restaurante, juzgado },
  reparto,
  planos: [...acto1],
});
