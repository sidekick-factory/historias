// Plató «taller»: cuarto-8391b2e3 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './taller__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_frio",
 "carteles": {
  "cartel@1": "ATELIER",
  "telefono": "YESO",
  "calculadora": "3 M"
 },
 "pared": "#6b6256",
 "extras": [
  {
   "pieza": "yunque",
   "en": "centro",
   "mueve": [
    2,
    0,
    0
   ],
   "escala": 1
  },
  {
   "pieza": "cubo",
   "en": "mesa",
   "mueve": [
    0,
    0,
    0.5
   ],
   "escala": 1
  }
 ]
});
