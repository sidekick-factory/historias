// Hanoi 1902: la ciudad pagaba por cola de rata y la gente criaba ratas. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import calle from './platos/calle.js';
import alcantarilla from './platos/alcantarilla.js';
import ayuntamiento from './platos/ayuntamiento.js';
import aldea from './platos/aldea.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 56.95,
  palabras: './palabras.json',
  platos: { calle, alcantarilla, ayuntamiento, aldea },
  reparto,
  planos: [...acto1],
});
