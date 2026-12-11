import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import plaza from './platos/plaza.js';
import calle from './platos/calle.js';
import tienda from './platos/tienda.js';
import campo from './platos/campo.js';
import despacho from './platos/despacho.js';
import calle1974 from './platos/calle1974.js';
import comisaria from './platos/comisaria.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 64.74,
  palabras: './palabras.json',
  platos: { plaza, calle, tienda, campo, despacho, calle1974, comisaria },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
