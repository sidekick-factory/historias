// Plató despacho: el despacho de un funcionario del Home Office en Londres, Reino Unido, 1922: paneles de roble, escritorio grande, ventana alta de día gris azulado, Union Jack, retrato del rey, reloj, archivadores y un sello de goma gigante (VARIANTE del decorado «oficina_newton-2723d607» del almacén).
// Marcas: funcionario (= newton, detrás del escritorio), escritorio, archivo, sello (centro de la goma sobre el tablero), centro, cassie.
// Ids: escritorio, sello_goma (parte sello: position.y 0.22 alzado -> 0 estampa), papel (parte marca = «NO EXISTE» rojo), reloj, pared_fondo.
import base from './base/despacho.js';
import { perillas } from '../perillas.js';
import '../piezas/despacho-friso.js';
import '../piezas/despacho-bandera.js';
import '../piezas/despacho-sello.js';

const p = perillas(base, {
  luz: 'dia',
  sol: { az: 105, el: 32, color: [0.8, 0.9, 1.0], fuerza: 1.9 },
  ambiente: { cielo: [0.55, 0.64, 0.8], suelo: [0.5, 0.52, 0.62] },
  grado: { exposicion: 1.05, saturacion: 1.1, contraste: 1.08, vineta: 0.22 },
  fondo: { color: '#8794ab', color2: '#b4bfd0', bruma: 0.45, luces: false },
  pared: '#26493f', techo: '#ddd8c8', zocalo: '#3a2414',
  quitar: ['calculadora', 'libro', 'oficina_ticker@1'],
  colores: { escritorio: '#8a5a2c', 'sofa@1': '#2f5d46', 'silla_oficina@1': '#2f5d46' },
  extras: [
    { pieza: 'archivador', en: [1.5, 0, -2.68], color: '#5a6b5a' },
    { pieza: 'archivador', en: [1.99, 0, -2.68], color: '#5a6b5a' },
    { pieza: 'archivador', en: [2.48, 0, -2.68], color: '#5a6b5a' },
    { pieza: 'despacho_bandera', en: [0.95, 0, -2.7], id: 'bandera', escala: 1.1 },
    { pieza: 'despacho_papel', en: [-0.1, 0.75, -1.25], id: 'papel' },
    { pieza: 'despacho_sello', en: [-0.1, 0.75, -1.25], gira: -8, id: 'sello_goma' },
    { pieza: 'despacho_tampon', en: [0.6, 0.75, -0.95], gira: 10 },
  ],
});

// el friso de la base es de otro color: mismo friso, paleta británica (verde botella y roble)
p.piezas = p.piezas.map((e) => (Array.isArray(e) && e[0] === 'oficina_boiserie') ? ['despacho_friso', { ...e[1] }] : e);
p.piezas = p.piezas.map((e) => (Array.isArray(e) && e[0] === 'oficina_techo') ? ['despacho_vigas', e[1]] : e);
p.suelo = { textura: { tipo: 'adoquin', color: '#8b909b' }, y: -0.05 };
p.piezas = p.piezas.map((e) => (Array.isArray(e) && e[0] === 'alfombra') ? ['alfombra', { ...e[1], color: '#8a2a35', borde: '#c9a24a', motivo: '#5a1622' }] : e);
p.marcas = { ...p.marcas, funcionario: [0, 0, -1.6], archivo: [2.0, 0, -2.7], sello: [-0.1, 0.75, -1.25] };
p.banco = {
  centro: [0, 0, -0.4], amplitud: 4,
  figurantes: [[0, 0, -1.6], [-0.7, 0, 0.6]],
  camaras: [
    { a: 'sello_goma', plano: 'primer', altura: 28, lado: 0, empuje: 0 },
    { a: 'sello_goma', plano: 'primer', altura: 28, lado: 0, empuje: 0, desplaza: [0, 0.14] },
    { pos: [2.4, 1.7, 2.9], mira: [-0.3, 1.2, -1.8], focal: 22 },
    { pos: [-2.4, 1.6, 2.9], mira: [1.0, 1.3, -1.6], focal: 22 },
  ],
};
export default p;
