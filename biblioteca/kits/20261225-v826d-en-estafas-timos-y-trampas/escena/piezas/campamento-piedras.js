// campamento_piedras: sobre un tocón (origen = centro de la tapa), tres piedras talladas separadas 0,45 m en X:
// diamante blanco (izq), rubí rojo (centro), zafiro azul (der), de ~0,25 m y emisivas. partes: diamante, rubi, zafiro,
// roca (peso sobre el diamante), brasas (bajo el rubí), vapor (nube sobre el zafiro).
import { Pieza, registrar } from '../motor/src/motor.js';

function gema(parte, { ancho, lados, giro, color, brillo, fuerza, alto = 0.25 }) {
  const mesa = ancho * 0.62;
  const pav = alto * 0.58, cor = alto * 0.3, tab = alto * 0.12;
  // pabellón (punta abajo), cintura, corona y tabla: facetas planas
  parte.cilindro({ radio: 0.012, radio2: ancho, alto: pav, en: [0, 0, 0], lados, gira: [0, giro, 0], plana: true, color, emite: color, fuerza });
  parte.cilindro({ radio: ancho, radio2: mesa, alto: cor, en: [0, pav, 0], lados, gira: [0, giro, 0], plana: true, funde: true, color: brillo, emite: brillo, fuerza: fuerza * 1.25 });
  parte.cilindro({ radio: mesa, radio2: mesa * 0.9, alto: tab, en: [0, pav + cor, 0], lados, gira: [0, giro, 0], plana: true, funde: true, color: '#ffffff', emite: brillo, fuerza: fuerza * 1.5 });
}

registrar('campamento_piedras', {
  mundo: 'comun',
  desc: 'Tres piedras talladas de 0,25 m sobre un tocón (diamante, rubí, zafiro; 0,45 m entre ellas). partes.diamante/rubi/zafiro; partes.roca (peso), partes.brasas, partes.vapor.',
  op: { sep: 0.45, fuerza: 1.9 },
}, (o) => {
  const p = new Pieza('campamento_piedras');
  const sep = o.sep;

  // diamante: brillante blanco azulado
  const d = p.parte('diamante', { en: [-sep, 0.005, 0] });
  gema(d, { ancho: 0.135, lados: 8, giro: 0, color: '#bfe8ff', brillo: '#ffffff', fuerza: o.fuerza });

  // rubí: talla alargada, rojo intenso, sobre su lecho de brasas
  const r = p.parte('rubi', { en: [0, 0.1, 0] });
  gema(r, { ancho: 0.12, lados: 6, giro: 30, color: '#ff1f4a', brillo: '#ff6a86', fuerza: o.fuerza * 1.15 });

  // zafiro: rombo azul eléctrico
  const z = p.parte('zafiro', { en: [sep, 0.005, 0] });
  gema(z, { ancho: 0.15, lados: 4, giro: 0, color: '#2f6bff', brillo: '#7fa6ff', fuerza: o.fuerza * 1.1 });

  // roca pesada sobre el diamante (presión): tosca, grande, con la base apoyada en la tabla
  const roca = p.parte('roca', { en: [-sep, 0.25, 0] });
  roca.esfera({ radio: 0.2, achata: 0.75, en: [0, 0.14, 0], lados: 7, plana: true, color: '#7d7a94' });
  roca.esfera({ radio: 0.13, achata: 0.8, en: [0.1, 0.08, 0.06], lados: 6, plana: true, color: '#6a6784' });
  roca.esfera({ radio: 0.11, achata: 0.8, en: [-0.09, 0.25, -0.02], lados: 6, plana: true, color: '#8d89a8' });
  // dos flechas de presión (hacia abajo) pintadas con tubo
  for (const dx of [-0.1, 0.1]) roca.cilindro({ radio: 0.02, alto: 0.1, en: [dx, 0.3, 0.16], lados: 6, color: '#ffd23f', emite: '#ffd23f', fuerza: 1.2 });

  // brasas bajo el rubí (calor): lecho de ascuas que emiten
  const br = p.parte('brasas', { en: [0, 0, 0] });
  const asc = [[-0.08, 0.04, 0.05], [0.07, 0.04, 0.06], [0, 0.045, -0.07], [-0.1, 0.035, -0.03], [0.11, 0.035, -0.03], [0, 0.04, 0.1], [-0.04, 0.05, 0.0], [0.04, 0.05, 0.0]];
  asc.forEach(([x, y, zz], i) => {
    br.esfera({ radio: 0.045 + (i % 3) * 0.008, achata: 0.7, en: [x, y, zz], lados: 6, plana: true, color: i % 2 ? '#ff7a1f' : '#ffb03a', emite: i % 2 ? '#ff5a10' : '#ff9a2a', fuerza: 2.6 });
  });
  br.cilindro({ radio: 0.19, radio2: 0.17, alto: 0.015, en: [0, 0, 0], lados: 10, color: '#3a2420' });
  // llamitas pequeñas
  for (const [x, zz, h] of [[-0.09, 0.02, 0.2], [0.09, 0.04, 0.16], [0.0, -0.09, 0.18]]) {
    br.torno({ perfil: [[0.001, 0], [0.04, 0.03], [0.03, 0.09], [0.001, h]], lados: 6, en: [x, 0.05, zz], emite: '#ffb347', fuerza: 3, tinta: false, sombra: false });
  }

  // vapor sobre el zafiro: nube de bolas blanco azuladas
  const v = p.parte('vapor', { en: [sep, 0.3, 0] });
  const bolas = [[0, 0.04, 0, 0.12], [-0.13, 0.1, 0.03, 0.1], [0.12, 0.12, -0.02, 0.11], [0.02, 0.2, 0.02, 0.12], [-0.08, 0.3, 0, 0.09], [0.08, 0.34, 0, 0.08], [0.0, 0.43, 0, 0.07]];
  for (const [x, y, zz, rad] of bolas) v.esfera({ radio: rad, en: [x, y, zz], lados: 9, color: '#e6f0ff', emite: '#cfe0ff', fuerza: 0.7, sombra: false });
  p.anima((t, g) => {
    const vv = g.userData.partes.vapor; if (vv) { vv.position.y = 0.3 + 0.012 * Math.sin(t * 2.2); vv.rotation.y = 0.2 * Math.sin(t * 0.7); }
    const bb = g.userData.partes.brasas; if (bb) { const s = 1 + 0.04 * Math.sin(t * 9) + 0.03 * Math.sin(t * 14.3); bb.scale.set(1, s, 1); }
  });
  return p.fin();
});
