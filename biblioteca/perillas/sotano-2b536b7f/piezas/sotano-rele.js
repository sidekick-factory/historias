// sotano-rele: el relé del club (1984): caja negra con un brazo mecánico que pulsa una tecla, con chispa y pilotos.
import { Pieza, registrar } from '../motor/src/motor.js';

// Origen: centro de la base de la caja. El brazo sale hacia -X (hacia el teclado) y su dedo roza y = 0.04 al bajar.
registrar('sotano_rele', {
  mundo: 'actual',
  desc: 'Relé del sótano: caja con brazo mecánico que sube y baja (partes.brazo, partes.chispa); `ritmo` pulsaciones por segundo, `quieto: true` lo deja parado.',
  op: { ritmo: 2.4, quieto: false, color: '#23262f', color2: '#ff9f43', luz: true },
}, (o) => {
  const p = new Pieza('sotano_rele');
  p.caja({ tam: [0.2, 0.05, 0.16], color: '#4a4f5c' });                                         // base de chapa
  p.caja({ tam: [0.16, 0.1, 0.12], en: [0, 0.05, 0], color: o.color });                           // caja negra
  p.caja({ tam: [0.17, 0.012, 0.13], en: [0, 0.15, 0], color: '#5b6070', funde: true });         // tapa
  p.cartel({ texto: 'RELÉ', tam: [0.11, 0.045], en: [0.01, 0.11, 0.062], fondo: '#f2c230', colorTexto: '#1a1a22' });
  for (let i = 0; i < 3; i++) p.caja({ tam: [0.016, 0.016, 0.01], en: [-0.055 + i * 0.03, 0.065, 0.062], emite: ['#ff4d4d', '#5cf27a', o.color2][i], fuerza: 3.2, funde: true, sombra: false });
  p.cilindro({ radio: 0.022, alto: 0.05, en: [0.045, 0.162, 0], lados: 8, color: '#5f6676' });      // bobina
  p.cilindro({ radio: 0.014, alto: 0.04, en: [-0.06, 0.162, -0.03], lados: 8, color: '#c0392b' });
  // cable en espiral que se va hacia el fondo
  p.tubo({ puntos: [[0.08, 0.05, 0], [0.2, 0.01, -0.05], [0.28, 0.01, -0.2], [0.4, 0.01, -0.3]], radio: 0.011, color: '#e8c547', curva: true });
  // soporte del brazo y brazo
  p.caja({ tam: [0.03, 0.04, 0.05], en: [-0.08, 0.162, 0], color: '#5f6676' });
  const brazo = p.parte('brazo', { en: [-0.08, 0.17, 0] });
  brazo.caja({ tam: [0.27, 0.028, 0.04], en: [-0.135, 0, 0], centro: true, color: '#7f8696' });
  brazo.caja({ tam: [0.05, 0.03, 0.045], en: [-0.04, 0.0, 0], centro: true, color: '#e23b3b', funde: true });
  brazo.cilindro({ radio: 0.011, alto: 0.1, en: [-0.27, -0.1, 0], lados: 8, color: '#5f6676' });  // el dedo
  brazo.cilindro({ radio: 0.019, alto: 0.014, en: [-0.27, -0.114, 0], lados: 10, color: '#1a1a22' });  // goma
  const chispa = p.parte('chispa', { en: [-0.27 - 0.08, 0.06, 0.04] });
  chispa.esfera({ radio: 0.026, en: [0, 0, 0], emite: '#fff3a8', fuerza: 3.5, sombra: false, tinta: false });
  chispa.esfera({ radio: 0.014, en: [0.05, 0.03, 0.01], emite: '#ffb347', fuerza: 3.5, sombra: false, tinta: false });
  chispa.esfera({ radio: 0.012, en: [0.1, -0.015, 0.02], emite: '#ffffff', fuerza: 3.5, sombra: false, tinta: false });
  if (o.luz) p.luz({ en: [-0.2, 0.25, 0.3], color: '#ffb347', fuerza: 0.5, alcance: 1.8 });
  p.anima((t, g) => {
    const b = g.userData.partes.brazo, c = g.userData.partes.chispa;
    if (o.quieto) { b.rotation.z = -0.12; c.visible = false; return; }
    const f = (t * o.ritmo) % 1;                          // 0..1 por pulsación
    const baja = f < 0.3 ? f / 0.3 : f < 0.45 ? 1 : 1 - Math.min(1, (f - 0.45) / 0.3);
    b.rotation.z = -0.12 * (1 - baja);                   // -0.12 arriba, 0 pulsada
    c.visible = f > 0.26 && f < 0.5;
  });
  return p.fin();
});
