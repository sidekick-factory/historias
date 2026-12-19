// Pieza del plató «noche»: el panel de los mil resultados (40 × 25 cuadritos azules que brillan).
// Origen: centro del suelo bajo el panel; el panel mira a +Z, su centro queda a y = 1,35 (de 0 a 2,7 m con el marco).
// partes.resto  992 cuadritos azules (pivote en el centro del panel: hundir con position.y, escalar con scale, o visible=false;
//               lleva la luz azul, así que `visible = false` la apaga también)
// partes.ocho   8 cuadritos dorados, más grandes y más brillantes, repartidos por la rejilla (luz dorada propia)
import { Pieza, registrar } from '../motor/src/motor.js';

export const REJILLA = { ancho: 4.0, alto: 2.5, nx: 40, ny: 25, cy: 1.35 };
// (columna, fila) de los ocho dorados; fila 0 = arriba. Repartidos, ninguno en el borde.
export const OCHO = [[4, 3], [13, 19], [18, 7], [23, 15], [29, 4], [34, 21], [8, 12], [36, 11]];
/** Centro local (x, y, z) de un cuadrito dorado, en el sistema de la pieza (z = cara frontal del cuadrito). */
export const centroOcho = (k) => {
  const { ancho, alto, nx, ny, cy } = REJILLA, [i, j] = OCHO[k];
  return [(i + 0.5) * (ancho / nx) - ancho / 2, cy + alto / 2 - (j + 0.5) * (alto / ny), 0.1];
};

registrar('noche_rejilla_mil', {
  mundo: 'comun',
  desc: 'Panel de 4 × 2,6 m con 1000 cuadritos (40×25) azules que brillan. partes.resto (992) y partes.ocho (8 dorados). Centro del panel a y = 1,35.',
  op: { azul: '#3a8cff', oro: '#ffc21a', fuerza: 1.9, fuerzaOro: 3.2 },
}, (o) => {
  const p = new Pieza('mil');
  const { ancho, alto, nx, ny, cy } = REJILLA;
  const cw = ancho / nx, ch = alto / ny;
  const marco = '#1a2147', fondo = '#0b1240';

  // bastidor: fondo oscuro, marco metálico y dos puntales por detrás
  p.caja({ tam: [ancho + 0.2, alto + 0.2, 0.12], centro: true, en: [0, cy, -0.06], color: fondo });
  const b = 0.1, zM = 0.0;
  p.caja({ tam: [ancho + 0.2, b, 0.2], centro: true, en: [0, cy + alto / 2 + b / 2 + 0.0, zM], color: marco });
  p.caja({ tam: [ancho + 0.2, b, 0.2], centro: true, en: [0, cy - alto / 2 - b / 2 - 0.0, zM], color: marco });
  p.caja({ tam: [b, alto, 0.2], centro: true, en: [-ancho / 2 - b / 2, cy, zM], color: marco });
  p.caja({ tam: [b, alto, 0.2], centro: true, en: [ancho / 2 + b / 2, cy, zM], color: marco });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 2.9, 0.1], en: [s * 1.45, 0, -0.9], gira: [-24, 0, 0], color: '#2a3158' });
    p.caja({ tam: [0.5, 0.06, 0.8], en: [s * 1.45, 0, -1.25], color: '#2a3158' });
  }
  // rótulo bajo la rejilla
  p.cartel({ texto: '000 … 999', tam: [1.5, 0.18], en: [0, 0.07, 0.11], fondo: '#0b1030', colorTexto: '#7fc4ff' });

  // cuadritos azules: tonos de azul por azar con semilla; todos en una sola malla (sin tinta, sin sombra)
  const azules = [o.azul, '#2f7bff', '#4d9dff', '#2a6af0', '#5fb0ff'];
  const resto = p.parte('resto', { en: [0, cy, 0] });
  const oro = new Set(OCHO.map(([i, j]) => i + ',' + j));
  const celda = (i, j) => [(i + 0.5) * cw - ancho / 2, alto / 2 - (j + 0.5) * ch];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (oro.has(i + ',' + j)) continue;
    const [x, y] = celda(i, j);
    const k = (i * 7 + j * 13 + ((i * j) % 5)) % azules.length;
    resto.caja({ tam: [cw * 0.8, ch * 0.8, 0.03], centro: true, en: [x, y, 0.025], emite: azules[k], fuerza: o.fuerza * (0.85 + 0.15 * ((i + j) % 3)), tinta: false, sombra: false });
  }
  resto.luz({ en: [0, 0.2, 2.4], color: '#5aa0ff', fuerza: 2.0, alcance: 10 });

  // los ocho dorados: más grandes y salidos, con su marquito oscuro para que se lean aun con los azules encendidos
  const ocho = p.parte('ocho', { en: [0, cy, 0] });
  for (let k = 0; k < OCHO.length; k++) {
    const [x, y] = celda(...OCHO[k]);
    ocho.caja({ tam: [cw * 1.9, ch * 1.9, 0.04], centro: true, en: [x, y, 0.04], color: '#2a1a05', tinta: false, sombra: false });
    ocho.caja({ tam: [cw * 1.6, ch * 1.6, 0.05], centro: true, en: [x, y, 0.07], emite: o.oro, fuerza: o.fuerzaOro, tinta: false, sombra: false });
  }
  ocho.luz({ en: [0, 0.1, 1.8], color: '#ffcf5a', fuerza: 1.6, alcance: 8 });

  return p.fin();
});
export default 'noche_rejilla_mil';
