import { crearCorto } from './motor/src/motor.js';
import './piezas/palabra-javascript.js';
import reparto from './reparto.js';
import cuarto from './platos/cuarto.js';
import oficina from './platos/oficina.js';
import salon from './platos/salon.js';
import discoteca from './platos/discoteca.js';
import calle from './platos/calle.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 63.09,
  palabras: './palabras.json',
  platos: { cuarto, oficina, salon, discoteca, calle },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
