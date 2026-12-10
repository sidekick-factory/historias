// Mesa de trabajo de «Seguridad»: escritorio cuyo lado de trabajo da a −Z (el empleado de pie tras ella mira a cámara),
// ordenador a un lado girado hacia él, taza, lámpara y libros. Mira a +Z (la pantalla se ve desde cámara).
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

registrar('oficina_mesa', {
  mundo: 'comun',
  desc: 'Escritorio de oficina con ordenador, taza, lámpara y libros; el lado de trabajo da a −Z. Tablero a 0,75 m.',
  op: { ancho: 1.6, fondo: 0.8, color: '#c79a66', lado: -1, pantalla: 'texto', fondoPantalla: '#eef2fb', taza: '#d9534f', ordenador: true, lampara: true },
}, (o) => {
  const p = new Pieza('oficina_mesa');
  p.pon(hacer('escritorio', { ancho: o.ancho, fondo: o.fondo, color: o.color }), { gira: 180 });
  const x = o.lado * o.ancho * 0.28;
  if (o.ordenador) p.pon(hacer('ordenador', { pantalla: o.pantalla, texto: '', fondo: o.fondoPantalla, acento: '#8aa0c8', torre: false, luz: false }), { en: [x, 0.75, 0.02], gira: -o.lado * 14 });
  p.cilindro({ radio: 0.04, alto: 0.09, lados: 12, en: [-x * 0.9, 0.75, 0.16], color: o.taza });
  p.pon(hacer('libros', { n: 3, semilla: 3 }), { en: [-x * 1.45, 0.75, -0.08], gira: 10 });
  if (o.lampara) p.pon(hacer('lampara', { tipo: 'mesa', color: '#2f7d5b', luz: false }), { en: [-x * 1.3, 0.75, -0.22] });
  return p.fin();
});
