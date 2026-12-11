// Han van Meegeren · short de 55,4 s · es-MX. Planos y marcas: ../planos.md
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import comisaria from './platos/comisaria.js';
import minaGoring from './platos/mina-goring.js';
import taller from './platos/taller.js';
import museo from './platos/museo.js';
import tribunal from './platos/tribunal.js';
import plaza from './platos/plaza.js';
import acto1 from './actos/acto1.js';
import acto2 from './actos/acto2.js';
import acto3 from './actos/acto3.js';
import acto4 from './actos/acto4.js';

crearCorto({
  duracion: 58.09,
  palabras: './palabras.json',
  platos: { comisaria, 'mina-goring': minaGoring, taller, museo, tribunal, plaza },
  reparto,
  planos: [...acto1, ...acto2, ...acto3, ...acto4],
});
