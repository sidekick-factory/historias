// Ponzi prometió 50% con cupones postales que nunca compró. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import calle from './platos/calle.js';
import oficina from './platos/oficina.js';
import redaccion from './platos/redaccion.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 57.9,
  palabras: './palabras.json',
  platos: { calle, oficina, redaccion },
  reparto,
  planos: [...acto1],
});
