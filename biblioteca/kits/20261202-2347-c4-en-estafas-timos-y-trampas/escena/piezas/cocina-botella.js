// Plató cocina (plano 16): la botella de aliño GIGANTE (~1 m) que se separa: vinagre rojo abajo, aceite dorado arriba.
//
// Partes (grupo.userData.partes):
//   mezcla   aliño revuelto, naranja turbio, con gotitas (pivote abajo). Visible en reposo.
//   vinagre  capa roja (pivote abajo; queda dentro de la mezcla, que es un pelo más ancha).
//   aceite   capa dorada (pivote ARRIBA, en la superficie: crece hacia abajo con scale.y).
//   gotas    gotitas doradas que suben dentro de la mezcla.
// Para separarla en un plano, una sola llamada (k de 0 = revuelta a 1 = separada; vuelve sola al reposo):
//   alFotograma: (tl, { t, piezas }) => { const b = piezas.botella; b.userData.separa(b, suave(t, T('p155'), T('p155') + 1.4)); }
// Lo que hace: el aceite crece desde arriba (aceite.scale.y = k), la mezcla y el vinagre bajan su techo hasta la raya
// (mezcla.scale.y y vinagre.scale.y), las gotas suben, y a partir de k = 0,55 la mezcla se oculta (mezcla.visible = false)
// y se ve el vinagre rojo debajo del aceite. `separada: true` la monta ya separada (k = 1) para otros planos.
import { Pieza, registrar } from '../motor/src/motor.js';

const R = 0.215;                 // radio del cristal
const Y0 = 0.03, H = 0.58;       // fondo del líquido y alto total del líquido
const HA = 0.27;                 // alto de la capa de aceite
const HV = H - HA;               // alto de la capa de vinagre

function separa(g, k) {
  const P = g.userData.partes;
  k = Math.min(1, Math.max(0, k));
  const techo = (H - HA * k);                      // alto de lo que queda debajo del aceite
  P.aceite.scale.y = Math.max(0.001, k);
  P.aceite.visible = k > 0.005;
  P.mezcla.scale.y = techo / H;
  P.vinagre.scale.y = techo / HV;
  P.mezcla.visible = k < 0.55;
  P.gotas.visible = k > 0.02 && k < 0.85;
  P.gotas.position.y = Y0 + k * (H - 0.12);
}

registrar('cocina-botella', { mundo: 'cocina', desc: 'Botella de aliño gigante (~1 m) de cristal con tapón de corcho y etiqueta: dentro, aliño revuelto (partes.mezcla) que se separa en vinagre rojo abajo (partes.vinagre) y aceite dorado arriba (partes.aceite). `userData.separa(g, k)` la lleva de revuelta (0) a separada (1).', op: { alto: 1, vinagre: '#b80c26', aceite: '#ffb300', mezcla: '#e5620e', etiqueta: 'DRESSING', separada: false } }, (o) => {
  const p = new Pieza('cocina-botella');
  // cristal (sin tinta): cuerpo, hombro, cuello
  // el cuerpo de cristal es el propio líquido (un cristal translúcido delante lo lavaba de color): solo culo, hombro y brillos
  // hombro y cuello de cristal verdoso (opaco, para que se lea la silueta de botella)
  p.torno({ perfil: [[R - 0.006, 0.62], [R + 0.004, 0.64], [R - 0.004, 0.68], [R - 0.03, 0.72], [0.14, 0.765], [0.1, 0.795], [0.08, 0.83], [0.078, 0.92], [0.06, 0.92]], lados: 32, color: '#a8e8d4' });
  p.cilindro({ radio: R + 0.006, alto: 0.025, lados: 32, en: [0, 0.615, 0], color: '#a8e8d4', funde: true });
  p.cilindro({ radio: R - 0.004, alto: 0.03, lados: 32, en: [0, 0.0, 0], color: '#a9d8e6' });              // culo grueso del cristal
  p.cilindro({ radio: 0.088, alto: 0.025, lados: 20, en: [0, 0.905, 0], color: '#bfe6f0' });                // labio de la boca
  p.cilindro({ radio: 0.072, radio2: 0.082, alto: 0.1, lados: 16, en: [0, 0.915, 0], color: '#c8955a' });  // corcho
  p.cilindro({ radio: 0.082, alto: 0.012, lados: 16, en: [0, 1.015, 0], color: '#a7743f', funde: true });
  // brillos del cristal (dos rayas que emiten)
  p.caja({ tam: [0.022, 0.5, 0.004], en: [-R * 0.55, 0.1, R * 0.86], gira: [0, -33, 0], color: '#ffffff', emite: '#ffffff', fuerza: 1.1, tinta: false, sombra: false });
  p.caja({ tam: [0.016, 0.05, 0.004], en: [-R * 0.62, 0.65, R * 0.82], gira: [-35, -36, 0], color: '#ffffff', emite: '#ffffff', fuerza: 1.0, tinta: false, sombra: false });
  // etiqueta colgada del cuello
  p.tubo({ puntos: [[-0.079, 0.86, 0.0], [0, 0.85, 0.082], [0.079, 0.86, 0.0], [0, 0.87, -0.08]], radio: 0.006, lados: 5, cerrado: true, color: '#c0392b' });
  p.cartel({ texto: o.etiqueta, tam: [0.24, 0.1], en: [0, 0.78, 0.13], gira: [-38, 0, 0], fondo: '#fff6dc', colorTexto: '#2a7a3a' });
  // capas
  const vin = p.parte('vinagre', { en: [0, Y0, 0] });
  vin.cilindro({ radio: R - 0.01, alto: HV, lados: 28, color: o.vinagre, emite: '#9a0820', fuerza: 0.2 });
  const ace = p.parte('aceite', { en: [0, Y0 + H, 0] });
  ace.cilindro({ radio: R - 0.008, alto: HA, lados: 28, en: [0, -HA, 0], color: o.aceite, emite: '#ff9a00', fuerza: 0.3 });
  ace.cilindro({ radio: R - 0.02, alto: 0.006, lados: 28, en: [0, -0.003, 0], color: '#fff1a0', emite: '#fff1a0', fuerza: 0.5, funde: true, tinta: false });
  const mez = p.parte('mezcla', { en: [0, Y0, 0] });
  mez.cilindro({ radio: R - 0.006, alto: H, lados: 28, color: o.mezcla, emite: '#b04a06', fuerza: 0.2 });
  for (let i = 0; i < 16; i++) {
    const a = i * 2.39, y = 0.04 + ((i * 0.37) % 1) * (H - 0.08), r = 0.012 + (i % 3) * 0.008;
    mez.esfera({ radio: r, lados: 7, en: [Math.cos(a) * (R - 0.025), y, Math.sin(a) * (R - 0.025)], color: i % 2 ? '#ffb43a' : '#c8331f', funde: true, tinta: false, sombra: false });
  }
  const got = p.parte('gotas', { en: [0, Y0, 0] });
  for (let i = 0; i < 9; i++) {
    const a = i * 1.7 + 0.4, y = ((i * 0.53) % 1) * 0.2;
    got.esfera({ radio: 0.016 + (i % 3) * 0.006, lados: 8, en: [Math.cos(a) * (R - 0.02), y, Math.sin(a) * (R - 0.02)], color: o.aceite, emite: '#ffae00', fuerza: 0.6, tinta: false, sombra: false });
  }
  const g = p.fin();
  g.userData.separa = separa;
  separa(g, o.separada ? 1 : 0);
  return g;
});
