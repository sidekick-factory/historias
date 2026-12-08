// La historia: 75 cents. El plan entero, en ../planos.md. La duración manda en index.html (data-duration).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import laboratorio from './platos/laboratorio.js';
import base from './platos/base.js';
import fbi from './platos/fbi.js';
import guarida from './platos/guarida.js';
import centralita from './platos/centralita.js';
import cocina from './platos/cocina.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 58.67,
  palabras: './palabras.json',
  platos: { laboratorio, base, fbi, guarida, centralita, cocina },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
