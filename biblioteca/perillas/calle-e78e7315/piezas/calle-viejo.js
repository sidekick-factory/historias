// Edificio viejo y vacío de una calle de ladrillo de Indiana (años veinte): dos plantas, escaparates polvorientos, puerta con
// candado, una tabla clavada, manchas de humedad y la cornisa desportillada. Frente en z = 0 (el cuerpo va hacia −Z).
// Encima de la puerta lleva una tablilla en blanco (y = bajo − 1,3 … bajo − 0,2) donde se pegan `cartel_viejo` / `cartel_banco`.
// partes.hoja: la puerta (bisagra a la izquierda; abre con rotation.y negativa); `abierta` la deja abierta de entrada (grados).
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { azar, tono } = util;
const TEJA = '#2a8070', HIERRO = '#2b2430', PIEDRA = '#d8c49a';

registrar('calle_viejo', {
  mundo: 'dinero',
  desc: 'Edificio viejo y vacío de ladrillo (7,2 × 8,6 m): escaparates sucios, puerta con candado, tablilla de rótulo sin texto sobre ella. Frente en z = 0. partes.hoja.',
  op: { ancho: 7.2, fondo: 6, bajo: 4.8, altoPiso: 3.4, pisos: 1, color: '#964530', pintura: TEJA, abierta: 0, semilla: 5 },
}, (o) => {
  const p = new Pieza('calle_viejo', { tinta: 'edificio' });
  const r = azar(o.semilla);
  const W = o.ancho, B = o.bajo, P = o.altoPiso, H = B + o.pisos * P, F = o.fondo;
  const ladrillo = tex.ladrillo({ color: o.color, junta: tono(o.color, 0.5), metros: 1.4, semilla: o.semilla });

  p.caja({ tam: [W, H, F], en: [0, 0, -F / 2], textura: ladrillo });
  // cornisa y pretil, con dientes que faltan
  p.caja({ tam: [W + 0.4, 0.4, 0.55], en: [0, H, -0.05], color: PIEDRA });
  p.caja({ tam: [W + 0.1, 0.8, 0.3], en: [0, H + 0.4, -0.15], textura: ladrillo });
  const nd = Math.round(W / 0.55);
  for (let i = 0; i < nd; i++) if (i % 5 !== 3) p.caja({ tam: [0.3, 0.2, 0.18], en: [-W / 2 + 0.3 + i * (W - 0.6) / (nd - 1), H - 0.2, 0.2], color: tono(PIEDRA, 0.9), sombra: false });
  p.caja({ tam: [W + 0.3, 0.3, 0.45], en: [0, B - 0.1, 0.0], color: o.pintura });                       // imposta de la planta baja

  // planta baja: pilastras, zócalo y dintel pintados de verde descascarillado
  for (const s of [-1, 1]) p.caja({ tam: [0.55, B - 0.1, 0.22], en: [s * (W / 2 - 0.28), 0, 0.08], color: o.pintura });
  p.caja({ tam: [W - 0.6, 0.65, 0.18], en: [0, 0, 0.06], color: tono(o.pintura, 0.8) });                // zócalo
  p.caja({ tam: [W - 0.6, 0.3, 0.2], en: [0, 3.1, 0.07], color: o.pintura });                          // dintel
  // tablilla del rótulo (en blanco): madera vieja con marco
  p.caja({ tam: [5.7, 1.2, 0.12], en: [0, 3.45, 0.1], textura: tex.tablones({ color: '#6a5a44', tablas: 7, vertical: false, metros: 1.2, semilla: 3 }) });
  p.caja({ tam: [5.82, 0.1, 0.16], en: [0, 3.4, 0.12], color: tono(o.pintura, 0.7), funde: true });
  p.caja({ tam: [5.82, 0.1, 0.16], en: [0, 4.55, 0.12], color: tono(o.pintura, 0.7), funde: true });

  // escaparates: marco, cristal sucio, polvo y papeles
  const ventana = (x, ancho, tabla) => {
    p.caja({ tam: [ancho + 0.3, 2.65, 0.14], en: [x, 0.65, 0.04], color: tono(o.pintura, 0.85) });
    p.plano({ tam: [ancho, 2.4], en: [x, 1.85, 0.12], color: '#3f5f66', sombra: false, tinta: false });
    p.plano({ tam: [ancho, 2.4], en: [x, 1.85, 0.125], color: '#d8c89a', cristal: 0.2, sombra: false, tinta: false });   // capa de polvo
    for (let i = 0; i < 4; i++) p.plano({ tam: [0.06, 0.9 + r() * 1.1], en: [x - ancho / 2 + 0.25 + i * (ancho - 0.4) / 3, 1.7 + r() * 0.3, 0.13], color: '#3a3a3a', cristal: 0.22, sombra: false, tinta: false });   // churretes
    p.plano({ tam: [0.45, 0.6], en: [x + ancho * 0.18, 1.2, 0.14], gira: [0, 0, 7], color: '#efe3bc', sombra: false, tinta: false });   // periódico pegado
    p.plano({ tam: [0.4, 0.55], en: [x - ancho * 0.2, 2.1, 0.14], gira: [0, 0, -9], color: '#e8d9a8', sombra: false, tinta: false });
    p.caja({ tam: [ancho, 0.06, 0.07], en: [x, 1.9, 0.17], color: HIERRO, sombra: false });
    p.caja({ tam: [0.06, 2.4, 0.07], en: [x, 0.65, 0.17], color: HIERRO, sombra: false });
    p.caja({ tam: [ancho + 0.5, 0.14, 0.34], en: [x, 0.55, 0.15], color: PIEDRA });                      // alféizar
    if (tabla) for (const k of [-1, 1]) p.caja({ tam: [ancho + 0.5, 0.26, 0.07], en: [x, 1.0 + (k + 1) * 0.6, 0.25], gira: [0, 0, k * 22], color: '#8a6a40' });   // tablas cruzadas
  };
  ventana(-2.2, 1.9, false);
  ventana(2.2, 1.9, true);

  // puerta con montante, hoja, candado y periódicos en el suelo
  p.caja({ tam: [2.0, 3.15, 0.2], en: [0, 0, 0.0], color: tono(o.pintura, 0.8) });
  p.plano({ tam: [1.7, 0.45], en: [0, 2.9, 0.12], color: '#3f5f66', sombra: false, tinta: false });
  p.plano({ tam: [1.7, 0.45], en: [0, 2.9, 0.125], color: '#d8c89a', cristal: 0.22, sombra: false, tinta: false });
  p.caja({ tam: [1.7, 0.06, 0.07], en: [0, 2.66, 0.15], color: HIERRO, sombra: false });
  const hoja = p.parte('hoja', { en: [-0.8, 0, 0.1], gira: [0, -o.abierta, 0] });
  hoja.caja({ tam: [1.6, 2.65, 0.1], en: [0.8, 0, 0], textura: tex.tablones({ color: '#7a4a2a', tablas: 3, metros: 1.5, semilla: 4 }) });
  hoja.caja({ tam: [1.2, 1.3, 0.04], en: [0.8, 1.15, 0.06], color: '#4f6f72', funde: true });
  hoja.plano({ tam: [1.2, 1.3], en: [0.8, 1.8, 0.085], color: '#d8c89a', cristal: 0.22, sombra: false, tinta: false });
  hoja.caja({ tam: [0.3, 0.2, 0.08], en: [1.4, 1.05, 0.09], color: '#c8a03a' });                          // tirador
  hoja.caja({ tam: [0.22, 0.28, 0.1], en: [1.3, 1.5, 0.1], color: '#d8a22c' });                          // candado
  hoja.plano({ tam: [0.5, 0.35], en: [0.55, 0.9, 0.095], gira: [0, 0, 8], color: '#f0e2b4', sombra: false, tinta: false });   // aviso clavado
  p.caja({ tam: [1.9, 0.12, 0.7], en: [0, 0, 0.3], color: tono(PIEDRA, 0.9) });                           // umbral
  p.plano({ tam: [0.5, 0.4], en: [-0.5, 0.15, 0.55], gira: [-90, 0, 22], color: '#efe3bc', sombra: false, tinta: false });   // periódicos tirados
  p.plano({ tam: [0.45, 0.35], en: [0.4, 0.15, 0.65], gira: [-90, 0, -35], color: '#e6d6a0', sombra: false, tinta: false });

  // planta alta: ventanas de guillotina sucias, una rota y otra con cortina caída
  const n = 3, vano = (W - 1.4) / n, vw = 1.15, vh = 1.9;
  for (let f = 0; f < o.pisos; f++) for (let c = 0; c < n; c++) {
    const x = -W / 2 + 0.7 + (c + 0.5) * vano, y = B + 0.75 + f * P;
    p.caja({ tam: [vw + 0.5, 0.18, 0.28], en: [x, y - 0.18, 0.1], color: PIEDRA });                       // alféizar
    p.caja({ tam: [vw + 0.4, 0.28, 0.16], en: [x, y + vh, 0.05], color: PIEDRA });                       // dintel
    p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.03], color: c === 1 ? '#1f2a38' : '#456268', sombra: false, tinta: false });
    p.plano({ tam: [vw, vh], en: [x, y + vh / 2, 0.035], color: '#d8c89a', cristal: c === 1 ? 0.1 : 0.22, sombra: false, tinta: false });
    p.caja({ tam: [vw, 0.07, 0.05], en: [x, y + vh / 2 - 0.03, 0.06], color: '#d9cfae', sombra: false });
    p.caja({ tam: [0.06, vh, 0.05], en: [x, y, 0.06], color: '#d9cfae', sombra: false });
    if (c === 2) p.plano({ tam: [0.5, 0.9], en: [x + 0.3, y + vh - 0.5, 0.045], gira: [0, 0, 6], color: '#d9b0a0', sombra: false, tinta: false });   // cortina caída
    if (c === 0) p.plano({ tam: [0.5, 0.55], en: [x - 0.2, y + vh * 0.35, 0.045], gira: [0, 0, 28], color: '#1e1c28', sombra: false, tinta: false });   // cristal roto
    p.plano({ tam: [0.14, 0.9], en: [x + vw / 2 + 0.35, y - 0.7, 0.02], color: '#2a1a14', cristal: 0.3, sombra: false, tinta: false });   // mancha de humedad
  }
  // desconchones y humedad en la pared
  for (let i = 0; i < 6; i++) p.plano({ tam: [0.35 + r() * 0.5, 0.3 + r() * 0.5], en: [-W / 2 + 0.6 + r() * (W - 1.2), 0.9 + r() * 6.5, 0.012], gira: [0, 0, r() * 40], color: i % 2 ? '#e2c796' : '#5a2a22', cristal: 0.5, sombra: false, tinta: false });
  for (let i = 0; i < 9; i++) p.plano({ tam: [0.18 + r() * 0.2, 1.2 + r() * 2.2], en: [-W / 2 + 0.5 + i * (W - 1) / 8, H - 0.7 - r() * 0.3, 0.014], color: '#241410', cristal: 0.38, sombra: false, tinta: false });   // churretes bajo la cornisa
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) p.plano({ tam: [0.16, 0.14 + r() * 0.2], en: [s * (W / 2 - 0.28), 1.0 + i * 1.3, 0.2], gira: [0, 0, r() * 30], color: '#c9b98c', sombra: false, tinta: false });   // pintura descascarillada
  // hiedra seca y un cable colgando
  p.tubo({ puntos: [[W / 2 - 0.3, B + 0.2, 0.3], [W / 2 - 0.45, B + 1.6, 0.34], [W / 2 - 0.2, B + 2.8, 0.3]], radio: 0.03, lados: 5, color: '#2a2a30' });
  return p.fin();
});
