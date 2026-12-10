// Falsificador confesó su fraude para librarse de la acusación de traición. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import juzgado from './platos/juzgado.js';
import despacho from './platos/despacho.js';
import salon from './platos/salon.js';
import museo from './platos/museo.js';
import estudio from './platos/estudio.js';
import mente from './platos/mente.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 60.24,
  palabras: './palabras.json',
  platos: { juzgado, despacho, salon, museo, estudio, mente },
  reparto,
  planos: [...acto1],
});
