// Plató «bolsa»: bolsa-4b292312 del catálogo, tal cual, con sus perillas (motor con perillas).
import base from './bolsa__base.js';
import { perillas } from '../perillas.js';

export default perillas(base, {
 "carteles": {
  "sube": "OIL",
  "baja": "OIL",
  "ticker": "OIL -9 ▼",
  "cartel@1": "ACEITE"
 }
});
