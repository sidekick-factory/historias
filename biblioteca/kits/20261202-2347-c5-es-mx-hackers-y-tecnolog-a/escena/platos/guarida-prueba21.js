// prueba temporal del plano 21 (maletín visible, puerta abierta): se borra al acabar
import g from './guarida.js';
export default { ...g, sala: { ...g.sala, get pared() { return g.sala.pared; } },
  montar(pl) { pl.piezas.puerta.userData.partes.hoja.rotation.y = -1.3; },
  banco: { ...g.banco, camaras: [g.banco.camaras[4], { a: 'maletin', plano: 'detalle', lado: 10, focal: 50 }] } };
