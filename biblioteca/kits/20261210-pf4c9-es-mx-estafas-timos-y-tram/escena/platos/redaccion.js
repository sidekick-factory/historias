// Plató «redaccion»: redaccion_base-93705750 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './redaccion__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "carteles": {
  "cartel@1": "BOSTON POST"
 },
 "extras": [
  {
   "pieza": "pizarra",
   "en": "centro",
   "mueve": [
    0,
    0,
    -1.5
   ],
   "escala": 1.6,
   "texto": "¿CUÁNTOS CUPONES?"
  }
 ]
});
