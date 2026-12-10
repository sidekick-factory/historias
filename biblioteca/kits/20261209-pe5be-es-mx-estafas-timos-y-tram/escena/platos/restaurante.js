// Plató «restaurante»: taberna-696e02ef del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './restaurante__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "carteles": {
  "taberna_letrero@1": "RESTAURANTE",
  "cartel@1": "MENU DEL DIA"
 },
 "extras": [
  {
   "pieza": "mesa",
   "en": "centro",
   "mueve": [
    -2,
    0,
    1
   ],
   "escala": 1
  },
  {
   "pieza": "mesa",
   "en": "centro",
   "mueve": [
    2,
    0,
    1
   ],
   "escala": 1
  },
  {
   "pieza": "mesa",
   "en": "centro",
   "mueve": [
    0,
    0,
    -1
   ],
   "escala": 1
  }
 ]
});
