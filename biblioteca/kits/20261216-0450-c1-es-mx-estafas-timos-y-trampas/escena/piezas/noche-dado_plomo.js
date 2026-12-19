// Pieza del plató «noche»: dado de diez caras (trapezoedro pentagonal) de atrezo grande (0,7 m).
// `plomo: true`  = ocho caras de plomo gris con remaches y dos caras limpias de colores vivos (el 4 y el 6) que brillan un poco.
// `plomo: false` = diez caras limpias naranjas, ligeras.
// Reposa sobre una cara (origen = suelo bajo el dado). Las dos caras limpias son las que mejor ve una cámara que mira desde
// +Z y algo por encima; `giro` (grados) lo hace girar sobre Y. partes.cuerpo = el dado entero con el pivote en su centro
// (rotarlo / subirlo para botes y rodadas); en reposo, rotation = 0.
import { Pieza, THREE, registrar, texturaPropia } from '../motor/src/motor.js';

const V3 = THREE.Vector3;
const FUENTE = '"Nunito", sans-serif';

// ---- geometría: pentágono alternado ----
function forma() {
  const R = 1, h = 0.105;
  const U = [], L = [];
  for (let k = 0; k < 5; k++) {
    const a = (k * 72) * Math.PI / 180, b = ((k * 72) + 36) * Math.PI / 180;
    U.push(new V3(Math.cos(a) * R, h, Math.sin(a) * R));
    L.push(new V3(Math.cos(b) * R, -h, Math.sin(b) * R));
  }
  // H para que la cometa (T, U0, L0, U1) sea plana
  const n = new V3().subVectors(U[1], U[0]).cross(new V3().subVectors(L[0], U[0]));
  const H = h + (n.x * R) / n.y;
  const T = new V3(0, H, 0), B = new V3(0, -H, 0);
  const caras = [];
  for (let k = 0; k < 5; k++) caras.push({ v: [T, U[k], L[k], U[(k + 1) % 5]] });                    // arriba: ápice, lado, lejos, lado
  for (let k = 0; k < 5; k++) caras.push({ v: [B, L[k], U[(k + 1) % 5], L[(k + 1) % 5]] });          // abajo
  for (const c of caras) {
    const [a, s1, f, s2] = c.v;
    const cen = new V3().add(a).add(s1).add(f).add(s2).multiplyScalar(0.25);
    let nn = new V3().subVectors(s1, a).cross(new V3().subVectors(f, a)).normalize();
    if (nn.dot(cen) < 0) { c.v = [a, s2, f, s1]; nn.negate(); }
    c.n = nn; c.cen = cen;
  }
  return { caras, H };
}
const FORMA = forma();

// cometa en 2D (coordenadas de la baldosa 0..1, ápice arriba), igual para las diez caras
const KITE = (() => {
  const c = FORMA.caras[0], [a, s1, f, s2] = c.v;
  const e1 = new V3().subVectors(f, a).normalize(), e2 = new V3().crossVectors(c.n, e1);
  const p = (P) => { const d = new V3().subVectors(P, a); return [d.dot(e2), d.dot(e1)]; };   // x derecha, y hacia abajo
  const pts = [a, s1, f, s2].map(p);
  const ys = pts.map((q) => q[1]), xs = pts.map((q) => q[0]);
  const w = Math.max(...xs.map(Math.abs)) * 2, hh = Math.max(...ys) - Math.min(...ys);
  const s = 0.9 / Math.max(w, hh);
  return pts.map(([x, y]) => [0.5 + x * s, 0.5 + (hh / 2 - y) * s]);                             // (u, v) con v hacia arriba
})();

const TILE = 256;
function atlas(plomo, colores) {
  return texturaPropia(`noche_dado:${plomo ? 'plomo' : 'ligero'}:${colores.join('')}`, null, [TILE * 5, TILE * 2], (g, w, h, r) => {
    for (let n = 0; n < 10; n++) {
      const tx = (n % 5) * TILE, ty = (n < 5 ? 0 : 1) * TILE;
      const limpia = !plomo || n === 4 || n === 6;
      g.save(); g.translate(tx, ty); g.beginPath(); g.rect(0, 0, TILE, TILE); g.clip();
      const pt = KITE.map(([u, v]) => [u * TILE, (1 - v) * TILE]);
      const poli = (grow = 0) => { g.beginPath(); pt.forEach(([x, y], i) => { const dx = x - TILE / 2, dy = y - TILE / 2, l = Math.hypot(dx, dy) || 1; const X = x + (dx / l) * grow, Y = y + (dy / l) * grow; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); };
      let base, claro, oscuro, tinta;
      if (limpia) { base = plomo ? (n === 4 ? colores[0] : colores[1]) : colores[n % colores.length]; claro = 'rgba(255,255,255,0.45)'; oscuro = 'rgba(0,0,0,0.25)'; tinta = '#ffffff'; }
      else { base = '#8399b8'; claro = 'rgba(255,255,255,0.3)'; oscuro = 'rgba(0,0,30,0.38)'; tinta = '#262b38'; }
      g.fillStyle = base; g.fillRect(0, 0, TILE, TILE);                         // sangrado: la baldosa entera del color de la cara
      poli(); const gr = g.createLinearGradient(0, 0, TILE * 0.5, TILE); gr.addColorStop(0, claro); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, oscuro);
      g.fillStyle = gr; g.fill();
      if (!limpia) {                                                              // plomo: manchas, rayas de lima y remaches
        g.save(); poli(); g.clip();
        for (let k = 0; k < 70; k++) { g.fillStyle = r() < 0.5 ? 'rgba(20,24,40,0.16)' : 'rgba(210,220,240,0.12)'; g.beginPath(); g.ellipse(r() * TILE, r() * TILE, 3 + r() * 14, 2 + r() * 6, r() * 3, 0, 7); g.fill(); }
        g.strokeStyle = 'rgba(230,238,255,0.22)'; g.lineWidth = 2; for (let k = 0; k < 7; k++) { const y = 30 + r() * 200; g.beginPath(); g.moveTo(20 + r() * 40, y); g.lineTo(160 + r() * 80, y - 20 + r() * 40); g.stroke(); }
        g.restore();
      } else {                                                                    // limpia: destello
        g.save(); poli(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(TILE * 0.38, TILE * 0.3, 26, 52, -0.5, 0, 7); g.fill(); g.restore();
      }
      poli(-1); g.lineWidth = 5; g.strokeStyle = limpia ? 'rgba(20,10,40,0.55)' : 'rgba(10,12,22,0.8)'; g.stroke();
      poli(-9); g.lineWidth = 3; g.strokeStyle = limpia ? 'rgba(255,255,255,0.6)' : 'rgba(225,232,250,0.4)'; g.stroke();
      if (!limpia) {                                                              // remaches en los vértices
        for (const [x, y] of pt) {
          const cx = x + (TILE / 2 - x) * 0.17, cy = y + (TILE / 2 - y) * 0.17;
          g.fillStyle = '#2c3140'; g.beginPath(); g.arc(cx + 1.5, cy + 2, 8.5, 0, 7); g.fill();
          g.fillStyle = '#aeb6c8'; g.beginPath(); g.arc(cx, cy, 7.5, 0, 7); g.fill();
          g.fillStyle = '#eef2fb'; g.beginPath(); g.arc(cx - 2, cy - 2.5, 3, 0, 7); g.fill();
        }
      }
      // el número, cerca del centro de masa de la cometa (algo hacia el lado ancho)
      const nx = TILE * 0.5, ny = TILE * (limpia ? 0.5 : 0.52);
      g.font = `900 ${limpia ? 118 : 108}px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
      if (limpia) { g.lineWidth = 12; g.strokeStyle = 'rgba(30,10,50,0.85)'; g.lineJoin = 'round'; g.strokeText(String(n), nx, ny + 6); g.fillStyle = tinta; g.fillText(String(n), nx, ny + 6); }
      else { g.fillStyle = 'rgba(240,244,255,0.5)'; g.fillText(String(n), nx - 3, ny + 3); g.fillStyle = tinta; g.fillText(String(n), nx, ny + 6); }
      if (n === 6 || n === 9) { g.fillStyle = tinta; g.fillRect(nx - 34, ny + 62, 68, 9); }   // raya: distingue el 6 del 9
      g.restore();
    }
  });
}

registrar('noche_dado_plomo', {
  mundo: 'comun',
  desc: 'Dado de diez caras de 0,7 m (reposa sobre una cara). plomo:true = 8 caras de plomo gris con remaches + 2 limpias de colores vivos (4 y 6); false = todas limpias. partes.cuerpo (pivote en el centro).',
  op: { plomo: true, tam: 0.7, giro: 0, color4: '#ff4f86', color6: '#46e08a', colores: ['#ff8a1f', '#ffb13a'] },
}, (o) => {
  const p = new Pieza('dado');
  const { caras, H } = FORMA;
  const esc = (o.tam / 2) / Math.max(H, 1);                    // ~ tam de punta a punta en el eje (la cara plana queda algo menor)

  // la cara sobre la que reposa: la primera de abajo; el resto del dado se orienta con ella
  const q = new THREE.Quaternion().setFromUnitVectors(caras[5].n, new V3(0, -1, 0));
  const giro = new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), (o.giro * Math.PI) / 180);
  const pos = (v) => v.clone().applyQuaternion(q);
  // qué cara es cuál (número): las dos mejor vistas desde +Z algo alto son la del 4 y la del 6
  const cam = new V3(0, 0.45, 0.9).normalize();
  const orden = caras.map((c, i) => ({ i, s: c.n.clone().applyQuaternion(q).dot(cam) })).sort((a, b) => b.s - a.s);
  const numero = new Array(10);
  numero[orden[0].i] = 4; numero[orden[3].i] = 6;
  const libres = [0, 1, 2, 3, 5, 7, 8, 9];
  for (const { i } of orden) if (numero[i] === undefined) numero[i] = libres.shift();
  let minY = Infinity;
  for (const c of caras) for (const v of c.v) minY = Math.min(minY, pos(v).y);
  const cy = -minY * esc;
  const tex = atlas(o.plomo, o.plomo ? [o.color4, o.color6] : o.colores);
  const cuerpo = p.parte('cuerpo', { en: [0, cy, 0] });

  caras.forEach((c, i) => {
    const n = numero[i];
    const limpia = !o.plomo || n === 4 || n === 6;
    const [a, s1, f, s2] = c.v.map((v) => pos(v).multiplyScalar(esc).applyQuaternion(giro));
    const geo = new THREE.BufferGeometry();
    const P = [a, s1, f, a, f, s2];
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P.flatMap((v) => [v.x, v.y, v.z])), 3));
    const uv = [KITE[0], KITE[1], KITE[2], KITE[0], KITE[2], KITE[3]];
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv.flatMap(([u, v]) => [u, v])), 2));
    geo.computeVertexNormals();
    const col = n % 5, fila = n < 5 ? 1 : 0;                   // fila 0 de v = abajo del atlas (n >= 5)
    cuerpo._mete(geo, {
      textura: tex, uv: [col / 5, fila / 2, 1 / 5, 1 / 2], plana: true,
      emite: limpia ? true : undefined, fuerza: 0.55,
    }, true);
  });
  return p.fin();
});
export default 'noche_dado_plomo';
