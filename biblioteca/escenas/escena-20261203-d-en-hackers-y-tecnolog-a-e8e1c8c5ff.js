// La historia: el astrónomo de los 75 centavos. Referencia: motor/API.md. Plan: ../planos.md.
// OJO: la duración la manda `data-duration` de index.html (57.78 = fin de la última palabra + 0,1).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import laboratorio from './platos/laboratorio.js';
import fbi from './platos/fbi.js';
import mapa from './platos/mapa.js';
import casa from './platos/casa.js';
import centralita from './platos/centralita.js';
import hannover from './platos/hannover.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 57.78,
  palabras: './palabras.json',
  platos: { laboratorio, fbi, mapa, casa, centralita, hannover },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
