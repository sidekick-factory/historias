// La historia: «Left holding the water». La referencia completa está en motor/API.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import corte from './platos/corte.js';
import granja from './platos/granja.js';
import techo from './platos/techo.js';
import banco from './platos/banco.js';
import bolsa from './platos/bolsa.js';
import cocina from './platos/cocina.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 57.46,
  palabras: './palabras.json',
  platos: { corte, granja, techo, banco, bolsa, cocina },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
