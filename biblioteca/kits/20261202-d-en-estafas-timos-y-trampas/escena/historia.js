// «The money box»: el plan entero está en ../planos.md. La duración manda en index.html (data-duration).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import oficina from './platos/oficina.js';
import banco from './platos/banco.js';
import pueblo from './platos/pueblo.js';
import chicago from './platos/chicago.js';
import cocina from './platos/cocina.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';
import acto5 from './actos/acto5.js';

crearCorto({
  duracion: 57.98,
  palabras: './palabras.json',
  platos: { oficina, banco, pueblo, chicago, cocina },
  reparto,
  subtitulos: { tam: 0.047, maxPalabras: 2 },
  planos: [...acto1, ...acto2, ...acto3, ...acto4, ...acto5],
});
