import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Caseta de la caja: lo que hay detrás de la ventanilla (paredes laterales, fondo y tejadillo) para que el cajero no
// quede ante el vacío. La ventanilla del kit va delante (z = 0 de la pieza = su cara trasera).
registrar('plaza_caseta', { mundo: 'comun', desc: 'Caseta de ladrillo claro con tejadillo rojo y banda azul, detrás de la ventanilla.', op: { ancho: 3.2, fondo: 2.2, alto: 3.1, color: '#e9d9b4', tejado: '#2f6fd0' } }, (o) => {
  const p = new Pieza('plaza_caseta', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto;
  // laterales y fondo
  p.caja({ tam: [0.2, H, D], en: [-W / 2 + 0.1, 0, -D / 2 - 0.1], textura: tex.enlucido({ color: o.color }) });
  p.caja({ tam: [0.2, H, D], en: [W / 2 - 0.1, 0, -D / 2 - 0.1], textura: tex.enlucido({ color: o.color }) });
  p.caja({ tam: [W, H, 0.2], en: [0, 0, -D - 0.1], textura: tex.enlucido({ color: '#cdb98f' }) });
  p.caja({ tam: [W - 0.4, 0.04, D], en: [0, 0.01, -D / 2 - 0.1], color: '#6c5a45', sombra: false });
  // tejado a un agua que vuela hacia delante
  p.caja({ tam: [W + 0.5, 0.18, D + 0.9], en: [0, H, -D / 2 + 0.25], color: o.tejado });
  p.caja({ tam: [W + 0.5, 0.1, 0.1], en: [0, H + 0.18, 0.7], color: '#f3ead7' });
  // banda de bandera sobre la ventanilla, por fuera
  for (let i = 0; i < 6; i++) p.caja({ tam: [W / 6, 0.22, 0.05], en: [-W / 2 + W / 12 + i * W / 6, H - 0.38, 0.24], color: i % 2 ? '#f3ead7' : '#d62f3f', tinta: false });
  // ordenador dentro
  p.caja({ tam: [1.0, 0.7, 0.5], en: [0.9, 0, -1.7], color: '#8a5a34' });
  p.caja({ tam: [0.6, 0.04, 0.4], en: [0.9, 0.7, -1.7], color: '#3a2a22' });
  p.pantalla({ tam: [0.5, 0.32], en: [0.9, 1.15, -1.9], tipo: 'texto', texto: 'FIN', acento: '#bfffd0', fondo: '#1f3a2c', fuerza: 1.2 });
  p.caja({ tam: [0.06, 0.4, 0.06], en: [0.9, 0.7, -1.9], color: '#444' });
  return p.fin();
});
