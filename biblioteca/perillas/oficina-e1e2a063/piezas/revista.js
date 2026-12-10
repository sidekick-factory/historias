// Pieza compartida del vídeo: la revista técnica de la compañía, abierta sobre una mesa (0,5 × 0,36 m). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('revista', { mundo: 'comun', desc: 'Revista técnica abierta con dos páginas de notas musicales y el número 2600; tapa azul. `cartel` pega encima un cartel.',
  op: { ancho: 0.5, cartel: '' } }, (o) => {
  const p = new Pieza('revista');
  const W = o.ancho, H = W * 0.72;
  p.caja({ tam: [W * 1.04, 0.02, H * 1.06], en: [0, 0, 0], color: '#2a57c9' });                       // tapas
  p.caja({ tam: [W * 0.48, 0.02, H], en: [-W * 0.25, 0.02, 0], color: '#f6f1e2' });                     // página izquierda
  p.caja({ tam: [W * 0.48, 0.02, H], en: [W * 0.25, 0.02, 0], color: '#f6f1e2' });                      // página derecha
  p.cartel({ texto: 'TECH JOURNAL', tam: [W * 0.4, H * 0.14], en: [-W * 0.25, 0.046, -H * 0.36], gira: [-90, 0, 0], fondo: '#f6f1e2', colorTexto: '#2a57c9' });
  p.cartel({ texto: '2600 Hz', tam: [W * 0.4, H * 0.3], en: [W * 0.25, 0.046, -H * 0.1], gira: [-90, 0, 0], fondo: '#f6f1e2', colorTexto: '#d62f2f' });
  p.cartel({ texto: '♪ ♪ ♪ ♪', tam: [W * 0.4, H * 0.2], en: [-W * 0.25, 0.046, H * 0.05], gira: [-90, 0, 0], fondo: '#f6f1e2', colorTexto: '#1c1e27' });
  if (o.cartel) p.cartel({ texto: o.cartel, tam: [W * 0.9, H * 0.3], en: [0, 0.07, H * 0.2], gira: [-60, 0, -4], fondo: '#ffd23f', colorTexto: '#d62f2f' });
  return p.fin();
});
