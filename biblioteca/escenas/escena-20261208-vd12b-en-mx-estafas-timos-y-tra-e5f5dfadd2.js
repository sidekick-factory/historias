// Tanques de agua con una capa de aceite engañaron a inspectores y bancos. Motor con perillas (ficha.json).
import { crearCorto } from './motor/src/motor.js';
import reparto from './reparto.js';
import granja from './platos/granja.js';
import techo from './platos/techo.js';
import banco from './platos/banco.js';
import bolsa from './platos/bolsa.js';
import cocina from './platos/cocina.js';
import acto1 from './actos/acto1.js';

crearCorto({
  duracion: 60.82,
  palabras: './palabras.json',
  platos: { granja, techo, banco, bolsa, cocina },
  reparto,
  planos: [...acto1],
});
