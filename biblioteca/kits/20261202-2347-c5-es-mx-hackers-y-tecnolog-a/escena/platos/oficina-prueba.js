// PRUEBA (se borra): la oficina con la carta puesta y el rayo de sol visible.
import base from './oficina.js';
import '../piezas/carta.js';
export default { ...base, piezas: [...base.piezas, ['carta', { en: [-0.45, 0.95, -0.25], gira: -8, id: 'carta_prueba' }]], montar() {} };
