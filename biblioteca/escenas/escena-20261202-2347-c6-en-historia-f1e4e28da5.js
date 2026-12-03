// El camino a través del mar · la historia (planos.md). La duración manda en index.html (data-duration = 58.3).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import costa from './platos/costa.js';
import tiro from './platos/tiro.js';
import dique from './platos/dique.js';
import mapa from './platos/mapa.js';
import rio from './platos/rio.js';
import corte from './platos/corte.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 58.3,
  palabras: './palabras.json',
  platos: { costa, tiro, dique, mapa, rio, corte },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
