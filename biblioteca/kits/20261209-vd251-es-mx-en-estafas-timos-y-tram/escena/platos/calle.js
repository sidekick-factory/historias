// Plató «calle»: calle-53fa9129 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './calle__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "luz": "dia",
 "carteles": {
  "kiosco@1": "HANOI"
 },
 "nubes": 6
});
