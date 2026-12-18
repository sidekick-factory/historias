// The Confidence Man (Nueva York, 1849): historia del timador que pedía confianza.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import './piezas/reloj_oro.js';
import calle from './platos/calle.js';
import avenida from './platos/avenida.js';
import mente from './platos/mente.js';
import cafe from './platos/cafe.js';
import redaccion from './platos/redaccion.js';
import plaza from './platos/plaza.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 63.99,
  palabras: './palabras.json',
  platos: { calle, avenida, mente, cafe, redaccion, plaza },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
