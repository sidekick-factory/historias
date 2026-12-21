// Tablón de corcho de pared con notas de colores, un calendario y chinchetas. Trasera en z = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('soporte_corcho', { mundo: 'actual', desc: 'Tablón de corcho de oficina (1 × 0,7 m) con notas de colores y un aviso: trasera en z = 0, origen en la base centrada.', op: { ancho: 1, alto: 0.7, marco: '#3a4256', semilla: 1 } }, (o) => {
  const p = new Pieza('soporte_corcho');
  const { ancho: W, alto: H } = o, z = 0.04;
  p.caja({ tam: [W + 0.06, H + 0.06, 0.04], en: [0, 0, 0], color: o.marco });
  p.caja({ tam: [W, H - 0.0, 0.02], en: [0, 0.03, 0.03], color: '#d9a56a' });
  const cs = ['#ffe45c', '#ff8fb8', '#8fe0ff', '#b8f0a0', '#fff2a0', '#ff9a5c'];
  for (let i = 0; i < 9; i++) {
    const c = i % 3, f = Math.floor(i / 3);
    p.caja({ tam: [0.14, 0.13, 0.006], en: [(-W / 3 + c * W / 3.1) + ((i * 7) % 5 - 2) * 0.01, 0.12 + f * 0.2 + ((i * 3) % 4) * 0.01, z + 0.012], gira: [0, 0, ((i * 11) % 9) - 4], color: cs[i % cs.length], sombra: false });
    p.caja({ tam: [0.016, 0.016, 0.012], en: [(-W / 3 + c * W / 3.1) + ((i * 7) % 5 - 2) * 0.01, 0.12 + f * 0.2 + 0.1, z + 0.018], color: '#d62f2f', sombra: false });
  }
  p.cartel({ texto: '¿CAÍDO?', tam: [0.2, 0.14], en: [W * 0.33, 0.35, z + 0.014], fondo: '#ffffff', colorTexto: '#d62f2f', borde: '#d62f2f' });
  return p.fin();
});
