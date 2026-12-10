// Plató «ayuntamiento»: oficina-a7dc87a2 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './ayuntamiento__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "carteles": {
  "cartel": "BOUNTY: 1 TAIL",
  "tablon@1": "RATS",
  "cartel@1": "CITY HALL"
 },
 "pared": "#d9c9a0",
 "suelo": "#7a5a3a",
 "extras": [
  {
   "pieza": "saco",
   "en": "puerta",
   "mueve": [
    0.8,
    0,
    0.3
   ],
   "escala": 1.2
  }
 ]
});
