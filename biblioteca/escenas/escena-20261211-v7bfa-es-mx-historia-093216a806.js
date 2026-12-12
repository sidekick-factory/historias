// Mincemeat — historia.js
import { crearCorto } from './motor/src/motor.js';
import './piezas/tanque.js';
import reparto from './reparto.js';
import morgue from './platos/morgue.js';
import salaGuerra from './platos/sala-guerra.js';
import costaHuelva from './platos/costa-huelva.js';
import despacho from './platos/despacho.js';
import grecia from './platos/grecia.js';
import sicilia from './platos/sicilia.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 64.39,
  palabras: './palabras.json',
  platos: { morgue, 'sala-guerra': salaGuerra, 'costa-huelva': costaHuelva, despacho, grecia, sicilia },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
