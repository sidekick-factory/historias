// La historia: «setenta y cinco centavos». Referencia: motor/API.md. Plan: ../planos.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import laboratorio from './platos/laboratorio.js';
import cafeteria from './platos/cafeteria.js';
import fbi from './platos/fbi.js';
import guarida from './platos/guarida.js';
import mapa from './platos/mapa.js';
import bano from './platos/bano.js';
import oficina from './platos/oficina.js';
import calle from './platos/calle.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 56.74,
  palabras: './palabras.json',
  platos: { laboratorio, cafeteria, fbi, guarida, mapa, bano, oficina, calle },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
