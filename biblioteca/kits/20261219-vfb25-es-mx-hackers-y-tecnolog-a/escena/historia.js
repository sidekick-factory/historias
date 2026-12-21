import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import circo from './platos/circo.js';
import foro from './platos/foro.js';
import calle from './platos/calle.js';
import scriptorio from './platos/scriptorio.js';
import prado from './platos/prado.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 64.72,
  palabras: './palabras.json',
  platos: { circo, foro, calle, scriptorio, prado },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
