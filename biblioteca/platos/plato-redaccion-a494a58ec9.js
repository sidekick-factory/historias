// Plató «redaccion»: redacción de un periódico con prensa de imprenta, Nueva York, EE. UU., 1871, de noche. VARIANTE del
// decorado «redaccion-3475d01c» del almacén (la base platos/base/redaccion.js NO se toca: solo se giran sus perillas aquí).
import base from './base/redaccion.js';
import { perillas } from '../perillas.js';
import '../piezas/periodico.js';

const d = perillas(base, {
  luz: 'noche',
  quitar: ['diario'],
});
// el periódico de esta historia en el caballete (la marca `diario` es [1.5, 1.2, 0]: el centro del papel)
d.piezas = [...d.piezas,
  ['periodico', { en: [1.5, 0, 0], caballete: true, titular: 'SECRET|BOOKS', sub: 'The city sees the numbers', id: 'diario' }]];
// noche de verdad: ventana oscura con luna y la ciudad lejana con ventanas encendidas; las lámparas siguen cálidas
d.luz = { ...d.luz,
  cielo: { arriba: '#070b26', medio: '#17255a', horizonte: '#34407f', disco: '#e6efff', estrellas: 0.9 },
  niebla: { color: '#1a2250', cerca: 40, lejos: 400 },
  grado: { exposicion: 0.8, vineta: 0.45, saturacion: 1.15, contraste: 1.15 },
  ambiente: { cielo: [0.6, 0.7, 1.05], suelo: [0.75, 0.62, 0.9] } };
d.fondos = (d.fondos || []).map((f) => ({ ...f, color: '#1b2150', color2: '#27306a', encendidas: 0.9 }));
d.marcas = { ...d.marcas, informante: [3.0, 0, 2.2] };
export default {
  ...d,
  banco: {
    centro: [0.3, 1.1, 0], amplitud: 7,
    figurantes: [[3.0, 0, 2.2], [-0.8, 0, 0.5]],
    camaras: [
      { pos: [0.2, 1.5, 2.95], mira: [0.4, 1.2, 0.0], focal: 17 },        // plano 12: conjunto oficinista + editor
      { a: 'prensa', plano: 'medio', focal: 32 },                         // plano 13: medio de la rotativa
      { a: 'diario', plano: 'detalle', apunta: 0.62, focal: 35 },         // ráfaga al periódico
    ],
  },
};
