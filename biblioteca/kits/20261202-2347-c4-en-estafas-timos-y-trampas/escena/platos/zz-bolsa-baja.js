import b from './bolsa.js';
export default { ...b, montar(pl) { pl.piezas.sube.visible = false; }, banco: { ...b.banco, camaras: [b.banco.camaras[0], b.banco.camaras[1]] } };
