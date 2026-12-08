// La historia: Tiro, 332 a. C. Platos y actos los rellenan constructores y montadores.
import { crearCorto } from './motor/src/motor.js';
import './piezas/tiro-piezas.js';
import reparto from './reparto.js';
import costa from './platos/costa.js';
import espigon from './platos/espigon.js';
import ciudad from './platos/ciudad.js';
import arena from './platos/arena.js';
import nieve from './platos/nieve.js';
import hoy from './platos/hoy.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 63.72,
  palabras: './palabras.json',
  platos: { costa, espigon, ciudad, arena, nieve, hoy },
  reparto,
  subtitulos: { maxLetras: 10 },
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
