// Plató «calle»: calle_base-0c98ea99 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './calle__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "dia",
 "sol": {
  "az": 120,
  "el": 45
 },
 "piso": "adoquin",
 "gente": 2,
 "carteles": {
  "chicago_fachada@2": "CAMBIO",
  "chicago_fachada@1": "LUNCH"
 }
});
