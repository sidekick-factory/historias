// La historia: el error del Group FaceTime (2019). Ver ../planos.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import habitacion from './platos/habitacion.js';
import nathan from './platos/nathan.js';
import valla from './platos/valla.js';
import cocina from './platos/cocina.js';
import apple from './platos/apple.js';
import club from './platos/club.js';
import redaccion from './platos/redaccion.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 61.43,
  palabras: './palabras.json',
  platos: { habitacion, nathan, valla, cocina, apple, club, redaccion },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
