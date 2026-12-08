// Copos al viento: tres capas (partes capa0..capa2) de copos alargados que el viento lleva hacia +X y que se mecen.
// Se mueven SOLOS (anima), sin saltos: el dibujo de cada capa se repite cada `periodo` m, así que la deriva es continua.
// Origen en el suelo del centro del campo de copos (z = 0): coloca la pieza en la marca `viento` o donde pase la nieve.
// Si hace falta a mano: piezas.copos.userData.partes.capa1.position.x = tLocal * 6 (módulo `periodo` para no salirse).
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { azar } = util;

registrar('nieve_copos', {
  mundo: 'naturaleza',
  desc: 'Copos de nieve arrastrados por el viento hacia +X (se animan solos). Opciones: ancho, alto, fondo, velocidad (m/s), por (copos por capa y periodo).',
  op: { periodo: 14, repite: 5, alto: 5.5, fondo: 9, velocidad: 5.5, por: 15, semilla: 3 },
}, (o) => {
  const p = new Pieza('nieve_copos', { tinta: 'objeto' });
  const r = azar(o.semilla);
  const capas = [];
  const vel = [1.0, 0.72, 0.5];
  for (let c = 0; c < 3; c++) {
    const capa = p.parte('capa' + c, { en: [0, 0, 0] });
    const zc = [2.4, -1.5, -5.5][c];                    // capas delante, en medio y detrás
    for (let k = -Math.floor(o.repite / 2); k <= Math.floor(o.repite / 2); k++) {
      const rr = azar(o.semilla * 10 + c);              // mismo patrón en cada repetición
      for (let i = 0; i < o.por; i++) {
        const x = (rr() + k) * o.periodo, y = 0.3 + rr() * o.alto, z = zc + rr.entre(-o.fondo / 3, o.fondo / 3);
        const s = [0.1, 0.075, 0.055][c] * rr.entre(0.7, 1.3);
        capa.esfera({ radio: s, lados: 5, en: [x, y, z], escala: [2.6, 0.8, 1], color: '#ffffff', emite: '#cfe0ff', fuerza: 1.1, tinta: false, sombra: false });
      }
    }
    capas.push([capa, vel[c], c]);
  }
  p.anima((t, g) => {
    for (const [, v, c] of capas) {
      const capa = g.userData.partes['capa' + c];
      capa.position.x = (t * o.velocidad * v) % o.periodo;
      capa.position.y = Math.sin(t * 1.7 + c * 2) * 0.12;
      capa.position.z = Math.cos(t * 1.1 + c) * 0.15;
    }
  });
  return p.fin();
});
