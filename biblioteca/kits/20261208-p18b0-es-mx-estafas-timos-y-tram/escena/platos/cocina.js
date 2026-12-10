// Plató «cocina»: cocina-8a29615d del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './cocina__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "extras": [
  {
   "pieza": "jarra",
   "en": "mesa",
   "mueve": [
    0,
    0.9,
    0
   ],
   "escala": 2
  }
 ]
});
