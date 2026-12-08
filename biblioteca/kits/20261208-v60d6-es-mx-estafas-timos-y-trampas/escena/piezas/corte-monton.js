// Plató «corte»: el montón de sacos de dinero sobre el que se sube el protagonista.
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

const azar = (s) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };

registrar('corte_monton', {
  mundo: 'comun',
  desc: 'Montón de dinero de `radio` m: un cerro de billetes verdes con `alto` m de cima plana (ahí se sube un personaje: y = alto), sacos de dinero alrededor, fajos y monedas. Mira a +Z.',
  op: { radio: 1.35, alto: 0.6, sacos: 9, semilla: 3 },
}, (o) => {
  const p = new Pieza('corte_monton');
  const R = o.radio, h = o.alto, r = azar(o.semilla);
  // el cerro de billetes (cima plana de 0,55 m de radio)
  p.torno({ perfil: [[0.01, 0], [R, 0], [R * 0.92, h * 0.35], [R * 0.72, h * 0.75], [0.6, h * 0.98], [0.5, h], [0.01, h]], lados: 22, color: '#5fb35c' });
  // billetes sueltos por la ladera
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, d = 0.55 + r() * (R - 0.65), y = h * Math.min(1, (R - d) / (R - 0.55)) * 0.92;
    p.caja({ tam: [0.32, 0.03, 0.15], en: [Math.cos(a) * d, y, Math.sin(a) * d], gira: [r() * 20 - 10, r() * 180, r() * 20 - 10], color: i % 3 ? '#8fdc7e' : '#4e9a4b', funde: true, tinta: i % 2 === 0 });
  }
  // sacos alrededor (los de delante más bajos para no tapar al de arriba)
  for (let i = 0; i < o.sacos; i++) {
    const a = (i / o.sacos) * Math.PI * 2 + 0.3 + r() * 0.25, d = R * (0.86 + r() * 0.12);
    const delante = Math.sin(a) > 0.35, al = delante ? 0.55 + r() * 0.12 : 0.72 + r() * 0.2;
    p.pon(hacer('saco_dinero', { alto: al, color: i % 3 === 1 ? '#d6b26e' : '#c7a467', abierto: i % 4 === 0 }), { en: [Math.cos(a) * d, 0, Math.sin(a) * d], gira: (Math.cos(a) * 25) + (r() * 16 - 8) });
  }
  // fajos sobre la ladera y monedas al pie
  p.pon(hacer('fajos', { n: 6, semilla: 2 }), { en: [-0.75, h * 0.45, 0.3], gira: 20 });
  p.pon(hacer('fajos', { n: 5, semilla: 7 }), { en: [0.7, h * 0.4, -0.35], gira: -30 });
  p.pon(hacer('fajos', { n: 9, semilla: 4 }), { en: [-0.3, h * 0.55, -0.75], gira: 8 });
  p.pon(hacer('monedas', { tipo: 'monton', n: 30, semilla: 5 }), { en: [0.55, 0, R + 0.15] });
  return p.fin();
});
