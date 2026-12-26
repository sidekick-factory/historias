// «El banco falso de Muncie»: la historia. Referencia: motor/API.md.
import { crearCorto } from './motor/src/motor.js';
import banco from './platos/banco.js';
import calle from './platos/calle.js';
import trastienda from './platos/trastienda.js';
import mente from './platos/mente.js';
import taqueria from './platos/taqueria.js';
import reparto from './reparto.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 60.95,
  palabras: './palabras.json',
  platos: { banco, calle, trastienda, mente, taqueria },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
