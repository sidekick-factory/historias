// Plató «granja»: granja-2414659b del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './granja__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "dia",
 "carteles": {
  "cartel@1": "GRANJA",
  "cartel@2": "GIGANTE",
  "cartel@3": "PRIMO",
  "cartel@4": "PELIGRO"
 },
 "extras": [
  {
   "pieza": "pozo",
   "en": "pie_t1",
   "mueve": [
    2,
    0,
    1
   ],
   "escala": 1
  },
  {
   "pieza": "trigal",
   "en": "entrada",
   "mueve": [
    -4,
    0,
    0
   ],
   "escala": 1
  },
  {
   "pieza": "valla",
   "en": "puerta",
   "mueve": [
    0,
    0,
    2
   ],
   "escala": 1
  }
 ]
});
