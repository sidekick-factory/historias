// La historia: Jesús no nació el 25 de diciembre. Reparto, platós y actos; los tiempos van atados a palabras (planos.md).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import fiesta from './platos/fiesta.js';
import escritorio from './platos/escritorio.js';
import roma from './platos/roma.js';
import calculo from './platos/calculo.js';
import monasterio from './platos/monasterio.js';
import palacio from './platos/palacio.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 61.25,
  palabras: './palabras.json',
  platos: { fiesta, escritorio, roma, calculo, monasterio, palacio },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
