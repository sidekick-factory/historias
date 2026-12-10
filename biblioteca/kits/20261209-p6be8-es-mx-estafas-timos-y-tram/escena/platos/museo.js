// Plató «museo»: palacio-16d810bd del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './museo__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "pared": "#d9cfb8",
 "suelo": "#8b7d6b",
 "quitar": [
  "trono"
 ],
 "extras": [
  {
   "pieza": "cuadro",
   "en": "retrato",
   "mueve": [
    0,
    0,
    0.1
   ],
   "escala": 1.4
  }
 ]
});
