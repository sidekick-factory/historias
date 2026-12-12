import { crearCorto } from './motor/src/motor.js';
import './piezas/marco-heno.js';
import reparto from './reparto.js';
import loma from './platos/loma.js';
import puerto from './platos/puerto.js';
import campamento from './platos/campamento.js';
import taller from './platos/taller.js';
import camino from './platos/camino.js';
import vecino from './platos/vecino.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 62.86,
  palabras: './palabras.json',
  platos: { loma, puerto, campamento, taller, camino, vecino },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
