// Ponzi prometió ganancias con cupones postales y pagó con dinero nuevo. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import calle from './platos/calle.js';
import oficina from './platos/oficina.js';
import mansion from './platos/mansion.js';
import redaccion from './platos/redaccion.js';
import auditoria from './platos/auditoria.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 63.97,
  calidad: 'alta',
  palabras: './palabras.json',
  platos: { calle, oficina, mansion, redaccion, auditoria },
  reparto,
  planos: [...acto1],
});
