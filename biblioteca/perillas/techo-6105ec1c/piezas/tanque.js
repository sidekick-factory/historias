// Pieza compartida: el tanque de aceite de la granja de tanques (granja, techo, corte).
import { Pieza, registrar } from '../motor/src/motor.js';

const arcoPts = (r, a0, a1, n) => { const p = []; for (let i = 0; i <= n; i++) { const t = (a0 + (a1 - a0) * (i / n)) * Math.PI / 180; p.push([Math.cos(t) * r, Math.sin(t) * r]); } return p; };

registrar('tanque', {
  mundo: 'comun',
  desc: 'Tanque de almacenamiento de aceite (radio 4, alto 9 m): virola blanca con franja, techo cónico con barandilla, escotilla arriba (partes.tapa: rotation.x negativa la abre; `abierta` en grados deja ver el aceite dorado), escalera recta en la cara de delante (a `escalera` grados de +Z hacia +X), válvula abajo al frente (partes.valvula gira en Z) y rótulo. `corte: true` lo corta por la mitad (se ve desde +Z): pared trasera por dentro, agua azul (partes.agua: scale.y = nivel) y una capa fina de aceite dorado encima (partes.aceite: position.y la sube con el agua).',
  op: { radio: 4, alto: 9, color: '#eef1f5', franja: '#f2b632', rotulo: 'SALAD OIL', colorRotulo: '#c0392b', corte: false, nivel: 0.9, capa: 0.3, colorAgua: '#3a9ee6', colorAceite: '#ffc21a', escotilla: true, abierta: 0, escalera: 28, valvula: true },
}, (o) => {
  const p = new Pieza('tanque');
  const R = o.radio, H = o.alto, g = 0.14, base = 0.18;
  p.cilindro({ radio: R + 0.35, alto: base, lados: 40, color: '#b7b2ad' });               // zapata de hormigón
  if (!o.corte) {
    p.cilindro({ radio: R, alto: H, lados: 40, en: [0, base, 0], color: o.color });
    p.cilindro({ radio: R + 0.02, alto: 0.7, lados: 40, en: [0, base + H * 0.62, 0], color: o.franja, funde: true });
    p.cilindro({ radio: R + 0.05, radio2: 0.7, alto: R * 0.22, lados: 40, en: [0, base + H, 0], color: '#d9dde4' });   // techo cónico
    // barandilla del techo
    const anillo = arcoPts(R - 0.15, 0, 360, 40).map(([x, z]) => [x, base + H + 0.95, z]);
    p.tubo({ puntos: anillo, radio: 0.035, lados: 5, cerrado: true, color: '#e0463a' });
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; p.cilindro({ radio: 0.03, alto: 0.95, lados: 5, en: [Math.cos(a) * (R - 0.15), base + H, Math.sin(a) * (R - 0.15)], color: '#e0463a' }); }
    if (o.rotulo) p.cartel({ texto: o.rotulo, tam: [2.9, 0.9], en: [0, base + H * 0.42, R + 0.03], fondo: '#fff6dc', colorTexto: o.colorRotulo });
  } else {
    // pared trasera (media corona extruida hacia arriba): se ve por dentro
    const corona = [...arcoPts(R, 0, 180, 30), ...arcoPts(R - g, 180, 0, 30)];
    p.extrusion({ forma: corona, fondo: H, gira: [-90, 0, 0], en: [0, base + H / 2, 0], color: o.color });
    p.extrusion({ forma: [...arcoPts(R + 0.02, 0, 180, 30), ...arcoPts(R - g - 0.02, 180, 0, 30)], fondo: 0.7, gira: [-90, 0, 0], en: [0, base + H * 0.62 + 0.35, 0], color: o.franja, funde: true });
    p.extrusion({ forma: arcoPts(R, 0, 180, 30), fondo: g, gira: [-90, 0, 0], en: [0, base + H + g / 2, 0], color: '#d9dde4' });   // medio techo
    p.cilindro({ radio: R, alto: 0.06, lados: 40, en: [0, base, 0], color: '#8e97a6' });          // fondo
    // reglas pintadas por dentro (marcas de nivel)
    for (let k = 1; k < 10; k++) p.caja({ tam: [0.5, 0.05, 0.02], en: [0, base + H * k / 10, -(R - g) + 0.02], color: '#2b3558', tinta: false });
    const hAgua = Math.max(0.05, H * o.nivel - o.capa);
    const agua = p.parte('agua', { en: [0, base + 0.06, 0] });
    agua.extrusion({ forma: arcoPts(R - g - 0.01, 0, 180, 30), fondo: hAgua, gira: [-90, 0, 0], en: [0, hAgua / 2, 0], color: o.colorAgua });
    agua.extrusion({ forma: arcoPts(R - g - 0.02, 0, 180, 30), fondo: 0.08, gira: [-90, 0, 0], en: [0, hAgua - 0.25, 0.02], color: '#6cc0f5', funde: true, tinta: false });
    const aceite = p.parte('aceite', { en: [0, base + 0.06 + hAgua, 0] });
    aceite.extrusion({ forma: arcoPts(R - g - 0.01, 0, 180, 30), fondo: o.capa, gira: [-90, 0, 0], en: [0, o.capa / 2, 0], color: o.colorAceite, emite: '#ffb300', fuerza: 0.35 });
    // la sección: el agua más oscura abajo y burbujas en la cara del corte (escalan con el agua)
    const AW = 2 * (R - g) - 0.06;
    agua.caja({ tam: [AW, hAgua * 0.2, 0.01], en: [0, 0, 0.012], color: '#2676c2', funde: true, tinta: false, sombra: false });
    agua.caja({ tam: [AW, hAgua * 0.18, 0.01], en: [0, hAgua * 0.2, 0.012], color: '#2f88d4', funde: true, tinta: false, sombra: false });
    for (let i = 0; i < 18; i++) {
      const fx = Math.sin(i * 12.9898) * 43758.5453, fy = Math.sin(i * 78.233) * 12345.678;
      const bx = ((fx - Math.floor(fx)) * 2 - 1) * (R - 0.5), by = 0.3 + (fy - Math.floor(fy)) * (hAgua - 0.9), br = 0.05 + (i % 4) * 0.035;
      agua.cilindro({ radio: br, alto: 0.01, lados: 12, en: [bx, by, 0.02], gira: [90, 0, 0], centro: true, color: '#cdeeff', tinta: false, sombra: false });
    }
    // los bordes cortados de la chapa, en rojo de plano técnico, para que se lea «cortado por la mitad»
    for (const sx of [-1, 1]) p.caja({ tam: [0.24, H + g, 0.03], en: [sx * (R - g / 2), base, 0.012], color: '#ff4f36', funde: true });
    p.caja({ tam: [2 * R + 0.1, 0.2, 0.03], en: [0, base + H - 0.04, 0.012], color: '#ff4f36', funde: true });
  }
  // escotilla en el techo, hacia delante
  if (o.escotilla) {
    // cortado: la escotilla asoma al borde del corte (la cinta que cuelga de ella se ve en la sección);
    // entero: asentada sobre el cono del techo (su altura en ese radio), con el aceite por encima del cono.
    const pend = o.corte ? 0 : (R * 0.22) / (R + 0.05 - 0.7);
    const ez = o.corte ? -0.62 : R * 0.45, ey = o.corte ? base + H + g : base + H + pend * (R + 0.05 - ez);
    const hunde = o.corte ? 0 : 0.55 * pend + 0.03;
    p.cilindro({ radio: 0.55, alto: 0.35 + hunde, lados: 16, en: [0, ey - hunde, ez], color: '#c3c9d3', abierto: true });
    p.cilindro({ radio: 0.5, alto: 0.02, lados: 16, en: [0, ey + (o.corte ? 0.12 : 0.55 * pend + 0.06), ez], color: o.colorAceite, emite: '#ffb300', fuerza: 0.45, tinta: false });   // lo que se ve dentro: aceite
    const tapa = p.parte('tapa', { en: [0, ey + 0.35, ez - 0.55], gira: [-(o.abierta || 0), 0, 0] });
    tapa.cilindro({ radio: 0.6, alto: 0.08, lados: 16, en: [0, 0, 0.55], color: '#9aa3b2' });
    tapa.caja({ tam: [0.3, 0.08, 0.08], en: [0, 0.08, 1.0], color: '#3f4254' });
  }
  // escalera recta en la cara de delante
  if (o.escalera !== false && !o.corte) {
    const esc = p.parte('escalera', { en: [0, 0, 0], gira: o.escalera });
    for (const sx of [-0.28, 0.28]) esc.cilindro({ radio: 0.04, alto: H + 1.1, lados: 6, en: [sx, base, R + 0.32], color: '#e0463a' });
    for (let y = base + 0.35; y < base + H + 0.9; y += 0.36) esc.caja({ tam: [0.56, 0.04, 0.05], en: [0, y, R + 0.32], color: '#e0463a', funde: true });
  }
  // válvula abajo al frente
  if (o.valvula) {
    const vz = o.corte ? 0.3 : R;
    p.cilindro({ radio: 0.18, alto: 0.8, lados: 12, en: [0, base + 0.7, vz + 0.4], gira: [90, 0, 0], centro: true, color: '#5b6478' });
    p.cilindro({ radio: 0.26, alto: 0.12, lados: 12, en: [0, base + 0.7, vz + 0.82], gira: [90, 0, 0], centro: true, color: '#3f4254' });
    const v = p.parte('valvula', { en: [0, base + 0.7, vz + 0.95] });
    v.tubo({ puntos: arcoPts(0.34, 0, 360, 16).map(([x, y]) => [x, y, 0]), radio: 0.05, lados: 6, cerrado: true, color: '#d62f2f' });
    for (let i = 0; i < 3; i++) { const a = i * 60; v.caja({ tam: [0.68, 0.06, 0.05], en: [0, 0, 0], gira: [0, 0, a], centro: true, color: '#d62f2f', funde: true }); }
  }
  return p.fin();
});
