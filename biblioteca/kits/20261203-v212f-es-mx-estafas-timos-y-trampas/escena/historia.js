// La historia: el príncipe del email, tonto a propósito. Plan en ../planos.md.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import cuarto from './platos/cuarto.js';
import palacio from './platos/palacio.js';
import ciudad from './platos/ciudad.js';
import salon from './platos/salon.js';
import filtro from './platos/filtro.js';
import gimnasio from './platos/gimnasio.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 62.79,
  palabras: './palabras.json',
  platos: { cuarto, palacio, ciudad, salon, filtro, gimnasio },
  reparto,
  subtitulos: { tam: 0.045 },
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
