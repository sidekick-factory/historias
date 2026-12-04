import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import lab from './platos/lab.js';
import fbi from './platos/fbi.js';
import guarida from './platos/guarida.js';
import centralita from './platos/centralita.js';
import cometa from './platos/cometa.js';
import oficina from './platos/oficina.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 58.45,                   // la misma que data-duration
  palabras: './palabras.json',
  platos: { lab, fbi, guarida, centralita, cometa, oficina },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
