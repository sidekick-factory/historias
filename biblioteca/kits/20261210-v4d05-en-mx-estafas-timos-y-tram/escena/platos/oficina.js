// Plató «oficina»: oficina_base-7531809a del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './oficina__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "atardecer",
 "sol": {
  "az": 250,
  "el": 15
 },
 "carteles": {
  "ventanilla": "CUPONES",
  "cartel@1": "BOSTON 1920"
 },
 "extras": [
  {
   "pieza": "cartel_precio",
   "en": "repisa",
   "mueve": [
    0,
    0.5,
    0
   ],
   "texto": "100→150"
  }
 ]
});
