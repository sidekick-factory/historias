// La historia: AMPRNet, las direcciones que nadie usaba (plan en ../planos.md)
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import garaje from './platos/garaje.js';
import oficina from './platos/oficina.js';
import calle from './platos/calle.js';
import estacionamiento from './platos/estacionamiento.js';
import nube from './platos/nube.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 59.22,
  palabras: './palabras.json',
  platos: { garaje, oficina, calle, estacionamiento, nube },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
