// Plató «despacho»: fbi-c6814f68 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './despacho__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "extras": [
  {
   "pieza": "cuadro",
   "en": "escritorio",
   "mueve": [
    0,
    1.4,
    -0.3
   ],
   "escala": 0.8
  }
 ]
});
