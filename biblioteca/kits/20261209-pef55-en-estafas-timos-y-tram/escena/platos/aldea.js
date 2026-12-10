// Plató «aldea»: pueblo-2a80adb4 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './aldea__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "atardecer",
 "carteles": {
  "estacion": "VILLAGE",
  "pueblo-fachada@1": "RAT FARM",
  "cartel@1": "RATS 4 SALE",
  "tablon@1": "TAILS"
 },
 "extras": [
  {
   "pieza": "caja",
   "en": "plaza",
   "mueve": [
    -1,
    0,
    0
   ],
   "escala": 1.6,
   "texto": "RATS"
  },
  {
   "pieza": "caja",
   "en": "plaza",
   "mueve": [
    1,
    0,
    0.3
   ],
   "escala": 1.6,
   "texto": "RATS"
  },
  {
   "pieza": "valla",
   "en": "publico",
   "mueve": [
    0,
    0,
    -1
   ]
  }
 ]
});
