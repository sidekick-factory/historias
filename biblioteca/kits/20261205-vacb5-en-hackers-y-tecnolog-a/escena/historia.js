// La historia del corto: el descuadre de 75 centavos que destapó a un espía (Berkeley, 1986). Ver ../planos.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import lab from './platos/lab.js';
import fbi from './platos/fbi.js';
import guarida from './platos/guarida.js';
import sdinet from './platos/sdinet.js';
import casa from './platos/casa.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 56.87,
  palabras: './palabras.json',
  platos: { lab, fbi, guarida, sdinet, casa },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
