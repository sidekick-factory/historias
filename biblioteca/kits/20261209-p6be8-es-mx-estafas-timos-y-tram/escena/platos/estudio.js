// Plató «estudio»: cuarto-8391b2e3 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './estudio__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "interior_calido",
 "pared": "#6b5a3e",
 "suelo": "#4a3a2a",
 "carteles": {
  "cartel@1": "ATELIER"
 },
 "extras": [
  {
   "pieza": "cuadro",
   "en": "pantalla",
   "mueve": [
    0,
    0,
    0.2
   ],
   "escala": 1.2
  }
 ]
});
