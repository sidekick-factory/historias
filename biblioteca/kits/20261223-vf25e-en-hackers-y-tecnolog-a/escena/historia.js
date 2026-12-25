import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import cuarto from './platos/cuarto.js';
import oficina from './platos/oficina.js';
import hospital from './platos/hospital.js';
import calle from './platos/calle.js';
import laboratorio from './platos/laboratorio.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 57.84,
  palabras: './palabras.json',
  platos: { cuarto, oficina, hospital, calle, laboratorio },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
