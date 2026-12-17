// Piezas del plató «calculo»: la línea del tiempo (cinta con etiqueta «25 MAR», marcas y cuerda) y las bolitas.
// calculo_linea: origen = centro de la cinta, trasera en z = 0 (se pega a la pizarra). Partes: cuerda (pivote en la bolita
//   verde; scale.x = (xFin - xIni) / (fin - ini) la estira o la encoge), etiqueta_ini ('25 MAR'), etiqueta_fin (oculta si texto '').
// calculo_punto: bolita con su aro, centrada en el origen (el centro de la esfera); se mueve con position.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calculo_linea', { mundo: 'comun', desc: 'Cinta del tiempo horizontal con marcas, etiqueta «25 MAR» sobre la bolita verde y cuerda colgando hasta la roja.',
  op: { largo: 3.4, ini: -1.4, fin: 1.4, etiqueta: '25 MAR', etiquetaFin: '', cinta: '#f7ecc8', cuerda: '#ff9f1c', caida: 0.34 } }, (o) => {
  const p = new Pieza('calculo_linea');
  const L = o.largo, alto = 0.34;
  // cinta de papel con remates enrollados
  p.caja({ tam: [L, alto, 0.03], centro: true, en: [0, 0, 0.015], color: o.cinta });
  p.caja({ tam: [L - 0.1, 0.045, 0.012], centro: true, en: [0, 0, 0.036], color: '#2a1a2e', funde: true });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.095, alto: alto + 0.06, centro: true, en: [s * (L / 2 + 0.02), 0, 0.05], color: '#d9b36a', lados: 14 });
  // marcas de la escala
  const n = 24;
  for (let i = 0; i <= n; i++) {
    const x = -L / 2 + 0.12 + (i / n) * (L - 0.24), g = i % 4 === 0;
    p.caja({ tam: [0.016, g ? 0.12 : 0.07, 0.008], centro: true, en: [x, g ? -0.09 : -0.115, 0.04], color: '#2a1a2e', funde: true, tinta: false });
  }
  // etiquetas
  const et = (texto, x, nombre, fondo) => {
    const parte = p.parte(nombre, { en: [x, alto / 2 + 0.34, 0.03] });
    parte.cartel({ tam: [0.72, 0.28], en: [0, 0, 0.012], texto, fondo, colorTexto: '#fff6dc', borde: '#2a1a2e' });
    parte.cilindro({ radio: 0.012, alto: 0.2, en: [0, -0.2, 0.005], color: '#2a1a2e', lados: 6 });
  };
  if (o.etiqueta) et(o.etiqueta, o.ini, 'etiqueta_ini', '#2f9e44');
  if (o.etiquetaFin) et(o.etiquetaFin, o.fin, 'etiqueta_fin', '#d62f2f');
  // cuerda: cuelga entre las bolitas con holgura, pivote en la verde
  const D = o.fin - o.ini, cu = p.parte('cuerda', { en: [o.ini, 0, 0.16] });
  const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push([k * D, -Math.sin(Math.PI * k) * o.caida - 0.02, 0]); }
  cu.tubo({ puntos: pts, radio: 0.02, color: o.cuerda, lados: 6, tinta: true });
  return p.fin();
});

registrar('calculo_punto', { mundo: 'comun', desc: 'Bolita de colores con aro y brillo (verde = principio, roja = final), centrada en su origen.',
  op: { color: '#2fd05a', radio: 0.15 } }, (o) => {
  const p = new Pieza('calculo_punto');
  p.esfera({ radio: o.radio, en: [0, 0, 0], color: o.color, emite: o.color, fuerza: 0.6, lados: 18 });
  p.cilindro({ radio: o.radio * 1.45, radio2: o.radio * 1.45, alto: 0.02, centro: true, en: [0, 0, -0.02], gira: [90, 0, 0], color: '#fff6dc', lados: 22 });
  p.esfera({ radio: o.radio * 0.28, en: [-o.radio * 0.35, o.radio * 0.4, o.radio * 0.8], color: '#ffffff', emite: '#ffffff', fuerza: 0.4, lados: 8, funde: true });
  return p.fin();
});
