// Envolvente de la oficina: moqueta de losetas (todo el suelo, incluida la prolongación hacia la cámara), techo claro que
// se prolonga 8 m más allá de la entrada y las dos paredes laterales prolongadas, para que una cámara alta en +Z esté
// «dentro» de la sala y no vea el cielo por encima del techo. Origen en el centro de la sala, en el suelo.
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

function texMoqueta(c1, c2, junta) {
  return texturaPropia(`oficina-moqueta:${c1}:${c2}:${junta}`, [2, 2], 512, (g, w, h, r) => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      g.fillStyle = (i + j) % 2 ? c2 : c1; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2);
    }
    for (let k = 0; k < 900; k++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,40,0.06)'; g.fillRect(r() * w, r() * h, 3, 3); }
    g.fillStyle = junta; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); g.fillRect(0, h / 2 - 2, w, 4); g.fillRect(w / 2 - 2, 0, 4, h);
  });
}

function texTecho(color, panel) {
  return texturaPropia(`oficina-techo:${color}:${panel}`, [3, 3], 512, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(120,80,20,0.35)'; g.fillRect(0, 0, w, 5); g.fillRect(0, 0, 5, h); g.fillRect(w / 2 - 2, 0, 4, h); g.fillRect(0, h / 2 - 2, w, 4);
    for (const [cx, cy] of [[w * 0.25, h * 0.25], [w * 0.75, h * 0.75]]) {
      g.fillStyle = '#7a6a50'; g.fillRect(cx - 80, cy - 38, 160, 76);
      g.fillStyle = panel; g.fillRect(cx - 72, cy - 30, 144, 60);
      g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(cx - 72, cy - 5, 144, 5);
    }
  });
}

registrar('oficina_ampliacion', {
  mundo: 'actual',
  desc: 'Moqueta de losetas + techo luminoso + paredes laterales prolongadas hacia +Z (para la cámara alta de la oficina).',
  op: { ancho: 16, alto: 5.2, z0: -7, z1: 15, loseta1: '#4b86d6', loseta2: '#3f77c4', junta: '#2e5aa6', techo: '#ffeab8', pared: '#f3c968', zocalo: '#2c3a63', ext: 8 },
}, (o) => {
  const p = new Pieza('oficina_ampliacion', { tinta: 'suelo' });
  const largo = o.z1 - o.z0, zc = (o.z0 + o.z1) / 2;
  p.plano({ suelo: true, tam: [o.ancho, largo], en: [0, 0.012, zc], textura: texMoqueta(o.loseta1, o.loseta2, o.junta), sombra: false });
  p.plano({ tam: [o.ancho, largo], en: [0, o.alto - 0.01, zc], gira: [90, 0, 0], textura: texTecho(o.techo, '#ffffff'), emite: true, fuerza: 1.0, dobleCara: true, sombra: false });
  const zx = 7 + o.ext / 2;
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.3, o.alto, o.ext], en: [s * 8.15, 0, zx], color: o.pared, tinta: false });
    p.caja({ tam: [0.34, 0.2, o.ext], en: [s * 8.15, 0, zx], color: o.zocalo, tinta: false });
  }
  return p.fin();
});
