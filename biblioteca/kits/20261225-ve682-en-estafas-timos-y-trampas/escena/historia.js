// La historia: Cassie y el pagaré de Carnegie. Referencia del motor: motor/API.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import calle from './platos/calle.js';
import bancoCleveland from './platos/banco-cleveland.js';
import bancoPueblo from './platos/banco-pueblo.js';
import oficinaNewton from './platos/oficina-newton.js';
import restaurante from './platos/restaurante.js';
import despachoCarnegie from './platos/despacho-carnegie.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 56.12,
  palabras: './palabras.json',
  platos: {
    'calle': calle, 'banco-cleveland': bancoCleveland, 'banco-pueblo': bancoPueblo,
    'oficina-newton': oficinaNewton, 'restaurante': restaurante, 'despacho-carnegie': despachoCarnegie,
  },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
