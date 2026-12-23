// Pieza del plató laboratorio: puerta de laboratorio con timbre. Se abre sola cuando alguien toca; detrás hay una luz amarilla cálida.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const METAL = '#9aa3b6', OSC = '#252a45';

registrar('laboratorio_puerta', {
  mundo: 'actual',
  desc: 'Puerta de laboratorio de 1,1 × 2,3 m en su marco blanco, con número encima y un pulsador-timbre al lado; pegada a una pared (espalda en z = 0, el marco sale 0,34 m). partes.hoja (bisagra a la izquierda; rotation.y negativa abre hacia +Z, `abierta` en grados), partes.boton (pulsador: position.z baja para pulsarlo) y partes.derrame (charco de luz amarilla en el suelo, solo visible abierta). Detrás de la hoja hay un panel emisor amarillo. Para abrir desde alFotograma: piezas.puerta1.userData.abre(k) con k de 0 a 1 (mueve hoja, charco y luz).',
  op: { ancho: 1.1, alto: 2.3, color: '#ff3d5a', marco: '#eef1fa', numero: '1', abierta: 0, timbre: 'der', luz: true },
}, (o) => {
  const p = new Pieza('laboratorio_puerta');
  const w = o.ancho, h = o.alto, m = 0.12, f = 0.34;
  const lado = o.timbre === 'izq' ? -1 : 1;
  // marco
  for (const s of [-1, 1]) p.caja({ tam: [m, h + m, f], en: [s * (w / 2 + m / 2), 0, f / 2], color: o.marco, funde: s > 0 });
  p.caja({ tam: [w + m * 2, m, f], en: [0, h, f / 2], color: o.marco, funde: true });
  // el hueco: fondo emisor amarillo + paredes del nicho que reciben su luz
  p.plano({ tam: [w, h], en: [0, h / 2, 0.02], emite: '#ffc43a', fuerza: 2.6, sombra: false });
  p.plano({ tam: [w, f], suelo: true, en: [0, 0.012, f / 2], emite: '#ffb02e', fuerza: 1.5, sombra: false });
  p.plano({ tam: [w, f], suelo: true, en: [0, h - 0.005, f / 2], gira: [180, 0, 0], emite: '#ffd36a', fuerza: 1.4, sombra: false });
  for (const s of [-1, 1]) p.plano({ tam: [f, h], en: [s * (w / 2 - 0.004), h / 2, f / 2], gira: [0, -s * 90, 0], emite: '#ffbe3a', fuerza: 1.7, sombra: false });
  // hoja
  const hoja = p.parte('hoja', { en: [-w / 2, 0, f - 0.06], gira: -o.abierta });
  hoja.caja({ tam: [w - 0.01, h - 0.01, 0.06], en: [w / 2, 0.005, 0], color: o.color });
  hoja.caja({ tam: [w - 0.02, 0.24, 0.02], en: [w / 2, 0.02, 0.036], color: util.tono(o.color, 0.62), funde: true });
  hoja.caja({ tam: [w * 0.78, h * 0.34, 0.02], en: [w / 2, h * 0.5, 0.036], color: util.tono(o.color, 1.14) });
  hoja.cartel({ texto: String(o.numero), tam: [0.34, 0.34], en: [w / 2, h * 0.8, 0.039], fondo: '#fff6dc', colorTexto: util.tono(o.color, 0.7), borde: util.tono(o.color, 0.5) });
  hoja.caja({ tam: [0.045, 0.34, 0.06], en: [w - 0.14, 0.95, 0.06], color: METAL });
  for (const y of [0.25, h / 2, h - 0.3]) hoja.cilindro({ radio: 0.03, alto: 0.12, centro: true, lados: 8, en: [0.01, y, 0.03], color: METAL });
  // número grande encima del marco
  p.cartel({ texto: String(o.numero), tam: [0.44, 0.32], en: [0, h + m + 0.24, 0.04], fondo: o.color, colorTexto: '#ffffff', borde: '#14183a' });
  p.caja({ tam: [0.05, 0.16, 0.05], en: [0, h + m, 0.025], color: OSC });
  // pulsador-timbre en la pared
  const bx = lado * (w / 2 + m + 0.34), by = 1.2;
  p.caja({ tam: [0.24, 0.42, 0.04], en: [bx, by - 0.21, 0.02], color: OSC });
  p.cilindro({ radio: 0.085, alto: 0.014, centro: true, gira: [90, 0, 0], lados: 20, en: [bx, by + 0.02, 0.047], emite: '#4de2ff', fuerza: 2.4, sombra: false });
  for (let i = 0; i < 3; i++) p.caja({ tam: [0.14, 0.012, 0.01], en: [bx, by - 0.2 - i * 0.04, 0.045], color: '#0f1230', funde: i > 0 });
  p.cartel({ texto: 'TIMBRE', tam: [0.22, 0.07], en: [bx, by - 0.36, 0.045], fondo: '#fff6dc', colorTexto: '#1a1f48', borde: '#1a1f48' });
  const boton = p.parte('boton', { en: [bx, by + 0.02, 0.05] });
  boton.cilindro({ radio: 0.05, alto: 0.03, centro: true, gira: [90, 0, 0], lados: 16, en: [0, 0, 0.012], emite: '#ff3a55', fuerza: 2.0, sombra: false });
  // charco de luz amarilla en el suelo (solo visible con la puerta abierta)
  const der = p.parte('derrame', { en: [0, 0, f] });
  der.extrusion({ forma: [[-0.52, 0], [0.52, 0], [1.25, -2.1], [-1.25, -2.1]], fondo: 0.01, en: [0, 0.035, 0], gira: [-90, 0, 0], emite: '#ffc84a', fuerza: 0.95, tinta: false, sombra: false });
  der.extrusion({ forma: [[-0.46, 0], [0.46, 0], [0.8, -1.2], [-0.8, -1.2]], fondo: 0.01, en: [0, 0.045, 0], gira: [-90, 0, 0], emite: '#ffe28a', fuerza: 1.5, tinta: false, sombra: false, funde: true });
  if (o.luz) p.luz({ en: [0, h * 0.55, f + 0.6], color: '#ffc640', fuerza: 2.4, alcance: 6.5 });

  const g = p.fin();
  const pa = g.userData.partes;
  const luz = g.children.find((c) => c.isPointLight);
  const abierta0 = o.abierta > 0.5;
  // en reposo: charco y luz según `abierta`
  g.userData.anima = [...(g.userData.anima || []), () => {
    pa.derrame.visible = abierta0;
    if (luz) luz.intensity = abierta0 ? luz.userData.fuerza : 0;
  }];
  // abre(k): k 0..1 (1 = hoja a `max` grados); mueve hoja, charco y luz. Pura: solo depende de k.
  g.userData.abre = (k, max = 105) => {
    const c = Math.min(1, Math.max(0, k));
    pa.hoja.rotation.y = -(max * Math.PI / 180) * c;
    pa.derrame.visible = c > 0.04;
    pa.derrame.scale.set(1, 1, 0.25 + 0.75 * c);
    if (luz) luz.intensity = luz.userData.fuerza * Math.min(1, c * 1.6);
  };
  // pulsa(k): el botón se hunde (k 0..1)
  g.userData.pulsa = (k) => { pa.boton.position.z = 0.05 - 0.02 * Math.min(1, Math.max(0, k)); };
  return g;
});
