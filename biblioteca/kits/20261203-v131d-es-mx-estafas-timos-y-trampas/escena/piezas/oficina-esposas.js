// Esposas de hierro colgadas de un clavo en la pared (atrezo algo grande, para que se lean: 0,38 m de alto).
// Espalda en z = 0, origen en el clavo (cuelgan hacia abajo). Partes: argolla_izq, argolla_der (giran en Z: se mecen).
//   ['oficina-esposas', { en: [x, y, zPared + 0.01], id: 'esposas' }]
import { Pieza, registrar } from '../motor/src/motor.js';

const ARO = (r, z) => { const pts = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r, z]); } return pts; };

registrar('oficina-esposas', { mundo: 'comun', desc: 'Esposas de hierro colgadas de un clavo (0,38 m). Espalda en z = 0, origen en el clavo. partes.argolla_izq / argolla_der.', op: { color: '#c9d0dc' } }, (o) => {
  const p = new Pieza('oficina-esposas');
  const hierro = o.color, oscuro = '#4a4f60';
  // clavo y su cabeza
  p.cilindro({ radio: 0.012, alto: 0.06, lados: 8, en: [0, 0, 0.03], gira: [90, 0, 0], centro: true, color: oscuro });
  p.cilindro({ radio: 0.022, alto: 0.012, lados: 10, en: [0, 0, 0.065], gira: [90, 0, 0], centro: true, color: oscuro, funde: true });
  // cadena corta colgada del clavo (eslabones como bolitas)
  for (let i = 0; i < 4; i++) p.esfera({ radio: 0.014, lados: 8, en: [0, -0.02 - i * 0.03, 0.045], color: hierro, funde: i > 0 });
  // dos argollas que cuelgan a cada lado, cada una con su cierre
  for (const [nom, s] of [['argolla_izq', -1], ['argolla_der', 1]]) {
    const a = p.parte(nom, { en: [0, -0.13, 0.045], gira: [0, 0, s * 18] });
    a.tubo({ puntos: [[0, 0, 0], [s * 0.02, -0.04, 0]], radio: 0.009, color: hierro });
    a.tubo({ puntos: ARO(0.075, 0).map(([x, y, z]) => [x + s * 0.03, y - 0.13, z]), radio: 0.013, cerrado: true, color: hierro, funde: true });
    a.caja({ tam: [0.06, 0.05, 0.03], en: [s * 0.03, -0.075, 0], centro: true, color: "#8e96a8", funde: true });
  }
  return p.fin();
});

