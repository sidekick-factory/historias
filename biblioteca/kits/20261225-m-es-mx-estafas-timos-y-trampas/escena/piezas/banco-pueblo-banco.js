// Banco de pueblo de Ohio (1904): ladrillo claro, pórtico de cuatro columnas con frontón, dos alas bajas con ventanas.
// La cara delantera (el pie de la escalinata) está en z = 0; el cuerpo va hacia -Z. Mira a +Z; la puerta, en el centro.
// partes (para hundirlo / inclinarlo con alFotograma; pivotes en la base de cada bloque):
//   centro   [0, 0, -6.2]   pórtico + cuerpo central + frontón + rótulo (sube y baja, gira en rotation.z o x)
//   ala_izq  [-3.7, 0, -6.2]   ala izquierda (lado de la pantalla)
//   ala_der  [ 3.7, 0, -6.2]   ala derecha
//   grietas_c / grietas_i / grietas_d   grietas negras (OCULTAS de entrada: visible = true para mostrarlas)
// La escalinata y la plataforma son fijas.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono, mezclaColor } = util;
const ORO = '#f2c230';

// Pinta en una parte con coordenadas "de la pieza": resta el pivote a cada `en`.
function en(parte, piv) {
  const m = (o) => ({ ...o, en: [(o.en?.[0] ?? 0) - piv[0], (o.en?.[1] ?? 0) - piv[1], (o.en?.[2] ?? 0) - piv[2]] });
  return {
    caja: (o) => parte.caja(m(o)), cilindro: (o) => parte.cilindro(m(o)), esfera: (o) => parte.esfera(m(o)),
    plano: (o) => parte.plano(m(o)), cartel: (o) => parte.cartel(m(o)), tejado: (o) => parte.tejado(m(o)),
    tubo: (o) => parte.tubo({ ...o, puntos: o.puntos.map((q) => [q[0] - piv[0], q[1] - piv[1], q[2] - piv[2]]) }),
  };
}

registrar('pueblo_banco', {
  mundo: 'comun',
  desc: 'Banco de pueblo de Ohio 1904 (ladrillo claro, 4 columnas, frontón, rótulo). Pie de escalinata en z=0, mira a +Z. partes: centro, ala_izq, ala_der, grietas_c/i/d (ocultas).',
  op: { color: '#e0a47f', piedra: '#f4ead4', tejado: '#6c7f9c', texto: 'CITIZENS BANK', puerta: '#6b3a1f', letras: ORO, rotulo: '#1f4d3a', ano: 'EST. 1887' },
}, (o) => {
  const p = new Pieza('pueblo_banco', { tinta: 'edificio' });
  const ladrillo = tex.ladrillo({ color: o.color, junta: mezclaColor(o.color, '#ffffff', 0.55), metros: 1.4, filas: 7, columnas: 4 });
  const piedra = o.piedra, sombraP = tono(piedra, 0.86);
  const Zf = -3.2, Zb = -9.2, Hc = 4.76, Hw = 4.2;  // pared delantera, trasera, altura del cuerpo central y de las alas
  const Wc = 4.8, Ww = 2.6, Xw = Wc / 2 + Ww / 2;  // anchos y centro de las alas

  // ---- fijo: escalinata y plataforma ----
  p.caja({ tam: [4.6, 0.2, 1.3], en: [0, 0, -0.65], color: sombraP });
  p.caja({ tam: [4.6, 0.4, 0.8], en: [0, 0, -0.9], color: tono(piedra, 0.92) });
  p.caja({ tam: [5.4, 0.6, 2.4], en: [0, 0, -2.2], color: piedra });
  for (const s of [-1, 1]) {   // zócalos a los lados de la escalera
    p.caja({ tam: [0.5, 0.9, 1.6], en: [s * 2.6, 0, -0.9], color: sombraP });
    p.cilindro({ radio: 0.19, alto: 0.2, lados: 10, en: [s * 2.6, 0.9, -0.9], color: piedra, funde: true });
  }

  // ---- centro ----
  const pc = [0, 0, -6.2];
  const pcentro = p.parte('centro', { en: pc });
  const C = en(pcentro, pc);
  const cuerpoC = tex.ladrillo({ color: o.color, junta: mezclaColor(o.color, '#ffffff', 0.55), metros: 1.4, filas: 7, columnas: 4 });
  C.caja({ tam: [Wc, Hc, Zf - Zb], en: [0, 0.6, (Zf + Zb) / 2], textura: cuerpoC });
  C.caja({ tam: [Wc + 0.1, 0.3, 0.12], en: [0, 0.6, Zf + 0.04], color: sombraP });                   // zócalo
  // puerta
  C.caja({ tam: [2.0, 3.2, 0.2], en: [0, 0.6, Zf + 0.02], color: piedra });
  C.caja({ tam: [1.55, 2.85, 0.14], en: [0, 0.6, Zf + 0.1], textura: tex.tablones({ color: o.puerta, tablas: 4, metros: 1.6 }) });
  C.caja({ tam: [0.05, 2.85, 0.04], en: [0, 0.6, Zf + 0.19], color: tono(o.puerta, 0.45), funde: true });
  for (const sx of [-0.25, 0.25]) C.esfera({ radio: 0.07, en: [sx, 1.7, Zf + 0.22], color: ORO, emite: ORO, fuerza: 0.3 });
  // ventanas a los lados de la puerta
  for (const s of [-1, 1]) {
    C.caja({ tam: [0.95, 2.3, 0.12], en: [s * 1.7, 1.5, Zf + 0.02], color: piedra });
    C.caja({ tam: [0.7, 2.0, 0.12], en: [s * 1.7, 1.65, Zf + 0.07], color: '#35507f' });
    C.caja({ tam: [0.7, 0.05, 0.05], en: [s * 1.7, 2.6, Zf + 0.14], color: piedra, funde: true });
    C.caja({ tam: [0.05, 2.0, 0.05], en: [s * 1.7, 1.65, Zf + 0.14], color: piedra, funde: true });
    C.caja({ tam: [1.1, 0.14, 0.2], en: [s * 1.7, 1.42, Zf + 0.1], color: sombraP });
  }
  // columnas
  for (const x of [-2.1, -0.7, 0.7, 2.1]) {
    C.caja({ tam: [0.72, 0.22, 0.72], en: [x, 0.6, -1.5], color: tono(piedra, 0.9) });
    C.cilindro({ radio: 0.27, radio2: 0.22, alto: 3.4, lados: 12, en: [x, 0.82, -1.5], color: mezclaColor(piedra, '#ffffff', 0.3) });
    C.caja({ tam: [0.74, 0.3, 0.74], en: [x, 4.22, -1.5], color: tono(piedra, 0.92) });
  }
  // entablamento, rótulo y frontón
  C.caja({ tam: [5.6, 0.7, 2.3], en: [0, 4.5, -2.25], color: piedra });
  C.caja({ tam: [5.8, 0.16, 2.5], en: [0, 5.2, -2.25], color: sombraP });
  C.cartel({ texto: o.texto, tam: [4.3, 0.5], en: [0, 4.6, -1.09], fondo: o.rotulo, colorTexto: o.letras, borde: '#12261d' });
  const hf = 1.45;
  C.tejado({ tam: [5.6, hf, 2.5], en: [0, 5.36, -2.25], color: piedra });
  const largo = Math.hypot(2.8, hf), ang = Math.atan2(hf, 2.8) * 180 / Math.PI;
  for (const s of [-1, 1]) C.caja({ tam: [largo + 0.3, 0.14, 7.2], en: [s * 1.4, 5.36 + hf / 2 + 0.01, -5.6], gira: [0, 0, -s * ang], color: o.tejado });
  C.cartel({ texto: o.ano, tam: [1.9, 0.34], en: [0, 5.85, -0.97], fondo: o.rotulo, colorTexto: o.letras, borde: '#12261d' });
  C.caja({ tam: [0.9, 1.7, 0.7], en: [-1.6, 5.6, -7.0], textura: cuerpoC });                         // chimenea
  C.caja({ tam: [1.05, 0.14, 0.85], en: [-1.6, 7.3, -7.0], color: sombraP });
  // farolillos de la entrada
  for (const s of [-1, 1]) {
    C.caja({ tam: [0.05, 0.05, 0.2], en: [s * 1.4, 3.05, Zf + 0.1], color: '#2a2d3a' });
    C.esfera({ radio: 0.14, en: [s * 1.4, 3.1, Zf + 0.22], color: '#ffe9a8', emite: '#ffd27a', fuerza: 0.9 });
  }

  // ---- alas ----
  const partesAla = {};
  for (const [nombre, s] of [['ala_izq', -1], ['ala_der', 1]]) {
    const piv = [s * Xw, 0, -6.2], X = s * Xw;
    const pa = p.parte(nombre, { en: piv });
    const A = en(pa, piv);
    partesAla[nombre] = pa;
    A.caja({ tam: [Ww, Hw, Zf - Zb], en: [X, 0, (Zf + Zb) / 2], textura: ladrillo });
    A.caja({ tam: [Ww + 0.05, 0.3, 0.12], en: [X, 0, Zf + 0.04], color: sombraP });
    A.caja({ tam: [Ww + 0.4, 0.34, Zf - Zb + 0.4], en: [X, Hw, (Zf + Zb) / 2], color: piedra });
    A.caja({ tam: [Ww + 0.4, 0.12, 0.5], en: [X, Hw + 0.34, Zf + 0.12], color: sombraP });
    // ventana con arco de piedra
    A.caja({ tam: [1.25, 2.55, 0.12], en: [X, 0.95, Zf + 0.02], color: piedra });
    A.caja({ tam: [0.95, 2.25, 0.12], en: [X, 1.1, Zf + 0.07], color: '#35507f' });
    A.caja({ tam: [0.95, 0.05, 0.05], en: [X, 2.2, Zf + 0.14], color: piedra, funde: true });
    A.caja({ tam: [0.05, 2.25, 0.05], en: [X, 1.1, Zf + 0.14], color: piedra, funde: true });
    A.caja({ tam: [1.5, 0.15, 0.22], en: [X, 0.9, Zf + 0.1], color: sombraP });
    A.caja({ tam: [1.45, 0.2, 0.2], en: [X, 3.5, Zf + 0.08], color: sombraP });
    // pilastra de esquina
    A.caja({ tam: [0.28, Hw, 0.14], en: [X + s * (Ww / 2 - 0.12), 0, Zf + 0.05], color: tono(piedra, 0.95) });
  }

  // ---- grietas (ocultas de entrada) ----
  const negro = '#241a1c';
  const zig = (G, pts, r = 0.035) => G.tubo({ puntos: pts, radio: r, lados: 5, curva: false, tapas: false, color: negro });
  const gc = pcentro.parte('grietas_c', { en: [0, 0, 0] });
  const Gc = en(gc, pc);
  zig(Gc, [[0.1, 6.75, -0.98], [-0.25, 6.2, -0.98], [0.2, 5.75, -0.98], [-0.1, 5.4, -0.98]]);
  zig(Gc, [[-0.25, 6.2, -0.98], [-0.9, 5.95, -0.98], [-1.2, 5.5, -0.98]], 0.025);
  zig(Gc, [[-2.45, 4.7, Zf + 0.2], [-2.15, 4.1, Zf + 0.2], [-2.5, 3.5, Zf + 0.2], [-2.1, 2.8, Zf + 0.2], [-2.4, 2.0, Zf + 0.2], [-2.0, 1.0, Zf + 0.2]]);
  zig(Gc, [[2.3, 4.8, Zf + 0.2], [2.0, 4.0, Zf + 0.2], [2.45, 3.3, Zf + 0.2], [2.1, 2.5, Zf + 0.2]]);
  zig(Gc, [[-0.7, 0.85, -1.5 + 0.27], [-0.55, 2.0, -1.5 + 0.27], [-0.8, 3.1, -1.5 + 0.27]], 0.03);
  const g_ = {};
  for (const [nombre, s] of [['grietas_i', -1], ['grietas_d', 1]]) {
    const piv = [s * Xw, 0, -6.2];
    const gg = partesAla[s < 0 ? 'ala_izq' : 'ala_der'].parte(nombre, { en: [0, 0, 0] });
    const G = en(gg, piv), X = s * Xw, z = Zf + 0.16;
    zig(G, [[X - 1.1, 4.1, z], [X - 0.6, 3.4, z], [X - 0.95, 2.6, z], [X - 0.4, 2.0, z], [X - 0.8, 1.0, z], [X - 0.3, 0.05, z]]);
    zig(G, [[X - 0.6, 3.4, z], [X + 0.2, 3.1, z], [X + 0.1, 2.5, z]], 0.025);
    zig(G, [[X + 1.1, 3.9, z], [X + 0.8, 3.1, z], [X + 1.15, 2.2, z]], 0.03);
    g_[nombre] = true;
  }
  const grupo = p.fin();
  for (const n of ['grietas_c', 'grietas_i', 'grietas_d']) grupo.userData.partes[n].visible = false;
  return grupo;
});
