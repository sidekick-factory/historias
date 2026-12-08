import c from './cocina.js';
export default { ...c, piezas: c.piezas.map((x) => (x[1] && x[1].id === 'botella' ? [x[0], { ...x[1], separada: true }] : x)), banco: { ...c.banco, camaras: [c.banco.camaras[2]] } };
