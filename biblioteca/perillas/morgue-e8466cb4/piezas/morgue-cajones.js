// Pieza de plató «morgue»: pared de cámaras frigoríficas (cajones de cuerpos) de acero; un cajón sale con un cuerpo cubierto.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('morgue_cajones', { mundo: 'comun', desc: 'Pared de cámaras frigoríficas de acero (2,4×2,1 m, espalda en z=0, nace en el suelo): 2 columnas × 3 filas con manija y etiqueta. `abierto`: [col,fila] saca ese cajón con un cuerpo tapado.', op: { ancho: 2.4, alto: 2.1, abierto: [0, 1], color: '#c9d4de' } }, (o) => {
  const p = new Pieza('morgue_cajones');
  const W = o.ancho, H = o.alto, cols = 2, filas = 3, cw = (W - 0.1) / cols, ch = (H - 0.2) / filas;
  p.caja({ tam: [W, H, 0.5], en: [0, 0.1, 0.25], color: '#7b8998' }); // cuerpo
  p.caja({ tam: [W + 0.06, 0.12, 0.54], en: [0, 0, 0.27], color: '#4b5663' });    // zócalo oscuro
  const acero = tex.chapa({ color: o.color, junta: '#7d8b9a', paneles: 1, metros: 1.2 });
  for (let c = 0; c < cols; c++) for (let f = 0; f < filas; f++) {
    const x = -W / 2 + 0.05 + cw * (c + 0.5), y = 0.2 + ch * f;
    const abierto = o.abierto && o.abierto[0] === c && o.abierto[1] === f;
    const z = abierto ? 0.95 : 0;
    p.caja({ tam: [cw - 0.06, ch - 0.07, 0.06], en: [x, y, 0.5 + z], textura: acero });
    // manija
    p.caja({ tam: [0.28, 0.045, 0.05], en: [x, y + ch * 0.62, 0.58 + z], color: '#2c3440' });
    p.caja({ tam: [0.05, 0.05, 0.05], en: [x - 0.12, y + ch * 0.62, 0.55 + z], color: '#2c3440', funde: true });
    p.caja({ tam: [0.05, 0.05, 0.05], en: [x + 0.12, y + ch * 0.62, 0.55 + z], color: '#2c3440', funde: true });
    // portaetiqueta
    p.caja({ tam: [0.2, 0.1, 0.012], en: [x, y + ch * 0.2, 0.535 + z], color: '#fff3d0' });
    if (abierto) {
      p.caja({ tam: [cw - 0.1, 0.05, 0.95], en: [x, y + 0.04, 0.5 + 0.475], color: '#dbe5ee' });
      p.caja({ tam: [cw - 0.2, 0.17, 0.85], en: [x, y + 0.09, 0.62], color: '#ffffff' });
      p.caja({ tam: [cw - 0.3, 0.24, 0.5], en: [x, y + 0.09, 0.68], color: '#f3f7fb', funde: true });
      p.caja({ tam: [0.1, 0.12, 0.04], en: [x - 0.1, y + 0.2, 1.1], color: '#ffd23f' });
    }
  }
  return p.fin();
});
