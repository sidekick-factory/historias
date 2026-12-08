// PRUEBA TEMPORAL (se borra): el plató con los actores reales de sus planos.
import plato from './cafeteria.js';
import reparto from '../reparto.js';
const cajeros = { cajero1: { en: 'cajero1', mira: 'der', objeto: 'billete', expresion: 'pensativo' }, cajero2: { en: 'cajero2', mira: 'izq', objeto: 'billete', expresion: 'pensativo' } };
const planos = [
  { camara: { a: ['cajero1', 'cajero2'], plano: 'americano' }, actores: cajeros },
  { camara: { a: ['cajero1', 'cajero2'], plano: 'entero' }, actores: { ...cajeros, espia: { en: 'espia_entra', mira: 'der', expresion: 'pillo', objeto: 'taza' } } },
  { camara: { a: 'espia', plano: 'entero', lado: -10 }, actores: { ...cajeros, espia: { en: 'puerta', mira: 'der', expresion: 'pillo', objeto: 'taza' } } },
  { camara: { a: [0.25, 0, 0.85], plano: 'entero', apunta: 0.5, lado: 15, altura: 6, focal: 35 }, actores: { cajero1: { en: [-0.2, 0, -2.85], mira: 'der', pose: 'senalar', expresion: 'enfado' }, cajero2: cajeros.cajero2, espia: { en: 'hambriento', mira: 'der', expresion: 'codicia', pose: 'abrir' } } },
  { camara: { a: 'espia', plano: 'medio', lado: 15 }, actores: { cajero1: { en: [-0.2, 0, -2.85], mira: 'der', pose: 'senalar', expresion: 'enfado' }, espia: { en: 'hambriento', mira: 'der', expresion: 'contento', pose: 'abrir' } } },
];
export default { ...plato, banco: { ...plato.banco, corto: { reparto, planos: planos.map((p, i) => ({ plato: 'banco', de: i, desenfoque: 0, ...p, camara: { ...p.camara, empuje: 0 } })) } } };
