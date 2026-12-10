// Tarro de miel de dibujo (0,35 m): vidrio ámbar que brilla un poco, etiqueta «HONEY», tapa de tela, chorretones y charco.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

const MIEL = '#ffb51f';

registrar('cocina_miel', {
  mundo: 'comun',
  desc: 'Tarro de miel de 0,35 m con etiqueta, tapa de tela atada (partes.tapa, pivote en la boca: se levanta con position.y / rotation.x), chorretones por el lado y un charco delante a la izquierda (`charco` [x, z] respecto al tarro). partes.gota se hincha y cae sola.',
  op: { texto: 'HONEY', charco: [-0.15, 0.09], tela: '#e2434b' },
}, (o) => {
  const p = new Pieza('cocina_miel');
  // el tarro: miel dentro de un vidrio ámbar
  const perfil = [[0, 0], [0.105, 0], [0.124, 0.012], [0.132, 0.05], [0.132, 0.2], [0.124, 0.232], [0.1, 0.255], [0.092, 0.262], [0.092, 0.285]];
  p.torno({ perfil, lados: 28, color: MIEL, emite: '#ff9e0a', fuerza: 0.32 });
  // brillo del vidrio (sin tinta)
  p.caja({ tam: [0.014, 0.15, 0.01], en: [-0.075, 0.06, 0.106], gira: [0, -36, 0], color: '#fff6d8', emite: '#fff6d8', fuerza: 0.9, tinta: false, sombra: false });
  p.caja({ tam: [0.008, 0.05, 0.008], en: [-0.052, 0.225, 0.11], gira: [0, -26, 0], color: '#fff6d8', emite: '#fff6d8', fuerza: 0.9, tinta: false, sombra: false });
  // etiqueta curva
  p.cilindro({ radio: 0.1345, alto: 0.105, en: [0, 0.075, 0], arco: 100, gira: -50, abierto: true, lados: 24, letrero: true, sombra: false,
    textura: tex.cartel({ texto: o.texto, color: '#6b3a12', fondo: '#fff3c9', borde: '#6b3a12', ancho: 512, alto: 200, forma: 'redondo', marco: 12 }) });
  // cuello y aro
  p.cilindro({ radio: 0.097, alto: 0.022, en: [0, 0.262, 0], lados: 24, color: '#f0d9a0' });
  // tapa de tela atada, con su lazo (parte suelta)
  const tapa = p.parte('tapa', { en: [0, 0.284, 0] });
  tapa.cilindro({ radio: 0.1, radio2: 0.098, alto: 0.03, lados: 24, color: '#a56c3a' });
  tapa.torno({ perfil: [[0.0, 0.05], [0.06, 0.047], [0.1, 0.034], [0.112, 0.012], [0.118, -0.03], [0.128, -0.045]], lados: 10, color: o.tela, plana: true });
  tapa.esfera({ radio: 0.018, en: [0, 0.056, 0], achata: 0.6, color: o.tela });
  tapa.cilindro({ radio: 0.1035, alto: 0.012, en: [0, -0.02, 0], lados: 24, color: '#f6efe0' });
  for (const s of [-1, 1]) tapa.tubo({ puntos: [[0.03 * s, -0.016, 0.1], [0.055 * s, -0.04, 0.115], [0.04 * s, -0.07, 0.118]], radio: 0.005, color: '#f6efe0', lados: 6 });
  // chorretones por el lado, hasta el charco
  const [cx, cz] = o.charco, dl = Math.hypot(cx, cz), ux = cx / dl, uz = cz / dl;
  const en = (r, y, giro = 0) => {
    const a = Math.atan2(uz, ux) + giro;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  };
  p.tubo({ puntos: [en(0.1, 0.268), en(0.125, 0.238), en(0.135, 0.2), en(0.136, 0.12), en(0.136, 0.05), en(0.142, 0.012), en(0.17, 0.004)], radio: 0.011, color: MIEL, emite: '#ff9e0a', fuerza: 0.4, lados: 8 });
  p.tubo({ puntos: [en(0.1, 0.268, 0.5), en(0.126, 0.236, 0.5), en(0.136, 0.2, 0.5), en(0.136, 0.172, 0.5)], radio: 0.008, color: MIEL, emite: '#ff9e0a', fuerza: 0.4, lados: 8 });
  p.esfera({ radio: 0.0125, en: en(0.137, 0.168, 0.5), color: MIEL, emite: '#ff9e0a', fuerza: 0.4, funde: true });
  p.tubo({ puntos: [en(0.1, 0.268, -0.55), en(0.127, 0.236, -0.55), en(0.136, 0.212, -0.55)], radio: 0.007, color: MIEL, emite: '#ff9e0a', fuerza: 0.4, lados: 8 });
  // el charco brillante en la mesa
  p.cilindro({ radio: 0.085, alto: 0.006, en: [cx, 0.0, cz], lados: 22, color: MIEL, emite: '#ff9e0a', fuerza: 0.45, escala: [1.15, 1, 0.85] });
  p.cilindro({ radio: 0.03, alto: 0.006, en: [cx * 0.55, 0.0, cz * 0.55], lados: 14, color: MIEL, emite: '#ff9e0a', fuerza: 0.45, funde: true });
  p.esfera({ radio: 0.012, en: [cx - 0.03, 0.007, cz - 0.01], achata: 0.25, color: '#fff3c0', emite: '#fff3c0', fuerza: 0.8, tinta: false, sombra: false });
  // gota que cuelga del chorretón del medio y cae
  const gota = p.parte('gota', { en: en(0.148, 0.16, 0.5) });
  gota.esfera({ radio: 0.011, en: [0, -0.008, 0], achata: 1.3, color: MIEL, emite: '#ff9e0a', fuerza: 0.4 });
  p.anima((t, g) => {
    const gg = g.userData.partes.gota; if (!gg) return;
    const c = (t * 0.55) % 1;
    if (c < 0.75) { const k = c / 0.75; gg.scale.set(0.6 + 0.5 * k, 0.6 + 0.9 * k, 0.6 + 0.5 * k); gg.position.y = 0.16; }
    else { const k = (c - 0.75) / 0.25; gg.scale.set(1, 1.3, 1); gg.position.y = 0.16 - k * k * 0.15; }
  });
  return p.fin();
});
