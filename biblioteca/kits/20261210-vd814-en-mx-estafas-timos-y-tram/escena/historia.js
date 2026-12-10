// Vendió un país inexistente, Poyais, a colonos e inversionistas británicos. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import londres from './platos/londres.js';
import banco from './platos/banco.js';
import muelle from './platos/muelle.js';
import costa from './platos/costa.js';
import mente from './platos/mente.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 62.69,
  palabras: './palabras.json',
  platos: { londres, banco, muelle, costa, mente },
  reparto,
  planos: [...acto1],
});
