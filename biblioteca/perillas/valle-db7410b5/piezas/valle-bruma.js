import { Pieza, registrar, texturaPropia, THREE } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';
import { CAPA } from '../motor/src/materiales.js';

const { azar } = util;

// Banco de niebla baja: una cortina vertical translúcida, opaca a ras de suelo y que se disuelve hacia arriba, con
// jirones. Sin tinta y sin niebla propia. Pone el cuerpo de las filas de atrás bajo la bruma y deja asomar cabezas y gorros.
function textura(color, semilla, opaco, claro) {
  return texturaPropia(`valle_bruma:${color}:${semilla}:${opaco}:${claro}`, null, [512, 128], (g, w, h) => {
    const r = azar(semilla);
    g.clearRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, h, 0, 0);          // abajo = suelo
    gr.addColorStop(0, 'rgba(255,255,255,0.0)');
    gr.addColorStop(0.16, 'rgba(255,255,255,0.97)');
    gr.addColorStop(opaco, 'rgba(255,255,255,0.96)');
    gr.addColorStop(Math.min(0.98, opaco + (1 - opaco) * 0.5), 'rgba(255,255,255,0.55)');
    gr.addColorStop(claro, 'rgba(255,255,255,0)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // jirones: masa de bruma que sube un poco en unos sitios y baja en otros
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 26; i++) {
      const x = r() * w, y = r() * h * 0.5, rx = 30 + r() * 70, ry = 10 + r() * 18;
      const gg = g.createRadialGradient(x, y, 1, x, y, rx);
      gg.addColorStop(0, 'rgba(0,0,0,0.5)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
      g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = gg; g.fillRect(x - rx, y - rx, rx * 2, rx * 2); g.restore();
    }
    g.globalCompositeOperation = 'source-over';
    // tinte del color de niebla (la silueta alfa ya está hecha)
    g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over';
  });
}

registrar('valle_bruma', {
  mundo: 'naturaleza',
  desc: 'Banco de niebla baja (cortinas translúcidas pegadas al suelo): tapa las piernas y deja asomar lo que sube de `alto`. Rellena `largo` m en X, en `n` cortinas separadas `sep` m en Z (la primera en z = 0, las demás hacia el fondo).',
  op: { largo: 30, alto: 1.5, n: 5, sep: 1.1, color: '#dfeaf8', opaco: 0.4, claro: 0.78, semilla: 3 },
}, (o) => {
  const p = new Pieza('valle_bruma');
  for (let i = 0; i < o.n; i++) {
    const t = textura(o.color, o.semilla + i, o.opaco, o.claro);
    const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(o.largo, o.alto), mat);
    m.position.set(0, o.alto / 2 + 0.01, -i * o.sep);
    m.layers.set(CAPA.SIN_TINTA); m.renderOrder = 6; m.frustumCulled = false;
    p.pon(m);
  }
  return p.fin();
});
