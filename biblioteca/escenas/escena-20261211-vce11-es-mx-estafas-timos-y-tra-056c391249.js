// La historia: facturas falsas de «Quanta» a dos tecnológicas. Reparto, platós y actos; los planos viven en actos/.
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import campus from './platos/campus.js';
import oficina from './platos/oficina.js';
import fachadas from './platos/fachadas.js';
import piso from './platos/piso.js';
import banco from './platos/banco.js';
import cocina from './platos/cocina.js';
import juzgado from './platos/juzgado.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 64.61,
  palabras: './palabras.json',
  platos: { campus, oficina, fachadas, piso, banco, cocina, juzgado },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
