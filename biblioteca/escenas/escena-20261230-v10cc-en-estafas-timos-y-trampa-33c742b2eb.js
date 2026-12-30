// La herencia de Drake (Oscar Hartzell). 23 planos en 4 actos; las palabras de la voz mandan.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import campo from './platos/campo.js';
import londres from './platos/londres.js';
import despacho from './platos/despacho.js';
import secreta from './platos/secreta.js';
import maquina from './platos/maquina.js';
import tribunal from './platos/tribunal.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 61.33,
  palabras: './palabras.json',
  platos: { campo, londres, despacho, secreta, maquina, tribunal },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
