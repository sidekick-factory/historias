// Orilla de la playa de Huelva: arena con arena mojada y franja de espuma que lame. La tierra acaba en z = +0 del origen (el mar empieza justo delante, en -Z).
import { Pieza, tex, registrar } from '../motor/src/motor.js';
import { util } from '../motor/src/motor.js';

registrar('costahuelva_orilla', { mundo: 'naturaleza', desc: 'Playa: arena seca hacia +Z (profundidad `fondo`), banda de arena mojada y espuma en z=0 (la costa). El mar (pieza mar) debe empezar en z=-0,1 hacia -Z. Va pegada al suelo.', op: { ancho: 600, fondo: 60, color: '#efc98a', mojada: '#c79d5f', espuma: '#ffffff', banda: 2.2 } }, (o) => {
  const p = new Pieza('costahuelva_orilla', { tinta: 'suelo' });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo + 1.5], en: [0, 0.0, o.fondo / 2 - 0.75], textura: tex.tierra({ color: o.color, metros: 3, piedras: 30, semilla: 4 }), sombra: false });
  // arena mojada: más oscura y brillante, con borde ondulado
  const r = util.azar(7);
  p.plano({ suelo: true, tam: [o.ancho, o.banda], en: [0, 0.012, o.banda / 2 - 0.1], color: o.mojada, sombra: false });
  for (let i = 0; i < 26; i++) {
    const x = (r() - 0.5) * 70, w = r.entre(2.5, 7);
    p.esfera({ radio: 1, lados: 12, en: [x, 0.016, o.banda + r.entre(-0.3, 0.2)], escala: [w, 0.01, r.entre(0.5, 1.0)], color: o.mojada, sombra: false, tinta: false });
  }
  // restos de la marea: algas oscuras, conchas y cantos
  for (let i = 0; i < 34; i++) {
    const x = (r() - 0.5) * 36, z = r.entre(0.3, o.banda + 1.4);
    const alga = r() < 0.55;
    p.esfera({ radio: 1, lados: 7, en: [x, 0.03, z], escala: alga ? [r.entre(0.2, 0.55), 0.03, r.entre(0.1, 0.25)] : [r.entre(0.05, 0.12), 0.05, r.entre(0.05, 0.1)], gira: [0, r() * 180, 0], color: alga ? '#3f5a35' : '#f4ead2', tinta: false, sombra: false });
  }
  // la espuma que sube y baja (parte móvil)
  const e = p.parte('espuma', { en: [0, 0, 0] });
  for (let i = 0; i < 20; i++) {
    const x = (i - 9.5) * 2.7 + r.entre(-0.6, 0.6), w = r.entre(0.8, 2.0);
    e.esfera({ radio: 1, lados: 12, en: [x, 0.07, r.entre(-0.1, 0.1) - 0.1], escala: [w, 0.015, r.entre(0.12, 0.26)], color: o.espuma, tinta: false, sombra: false });
  }
  const f2 = p.parte('espuma2', { en: [0, 0, -1.3] });
  for (let i = 0; i < 16; i++) {
    const x = (i - 7.5) * 3.2 + r.entre(-0.8, 0.8), w = r.entre(0.7, 1.6);
    f2.esfera({ radio: 1, lados: 12, en: [x, 0.065, 0], escala: [w, 0.015, r.entre(0.1, 0.22)], color: '#dff3ff', tinta: false, sombra: false });
  }
  p.anima((t, g) => {
    const P = g.userData.partes;
    P.espuma.position.z = 0.28 * Math.sin(t * 0.9);
    P.espuma2.position.z = -1.3 - 0.35 * Math.sin(t * 0.9 + 1.4);
  });
  return p.fin();
});

registrar('costahuelva_espuma', { mundo: 'naturaleza', desc: 'Corona de espuma blanca que late alrededor de una roca o un casco en el agua (pegada a y=0,05). `radio` en m.', op: { radio: 1.6, achata: 0.8 } }, (o) => {
  const p = new Pieza('costahuelva_espuma', { tinta: 'suelo' });
  const r = util.azar(Math.round(o.radio * 10));
  const a = p.parte('anillo', { en: [0, 0, 0] });
  for (let i = 0; i < 9; i++) { const ang = (i / 9) * 6.283 + r() * 0.3, d = o.radio * r.entre(0.85, 1.1); a.esfera({ radio: 1, lados: 10, en: [Math.cos(ang) * d, 0.06, Math.sin(ang) * d * o.achata], escala: [r.entre(0.35, 0.7) * o.radio * 0.6, 0.012, r.entre(0.12, 0.25) * o.radio], gira: [0, -ang * 57.3, 0], color: '#f4fbff', tinta: false, sombra: false }); }
  p.anima((t, g) => { const s = 1 + 0.07 * Math.sin(t * 1.3 + o.radio); g.userData.partes.anillo.scale.set(s, 1, s); });
  return p.fin();
});

registrar('costahuelva_boya', { mundo: 'naturaleza', desc: 'Boya de balizamiento (rojo y blanco, 1,6 m) con farol que emite sobre el agua (y=0,03). Con `luz` da un charco.', op: { color: '#d63a2b', luz: true } }, (o) => {
  const p = new Pieza('costahuelva_boya');
  p.cilindro({ radio: 0.5, radio2: 0.22, alto: 0.9, en: [0, -0.1, 0], lados: 12, color: o.color });
  p.cilindro({ radio: 0.26, radio2: 0.18, alto: 0.3, en: [0, 0.3, 0], lados: 12, color: '#f6f1e4', funde: true });
  p.caja({ tam: [0.06, 1.1, 0.06], en: [0, 0.8, 0], color: '#2f3a4e' });
  p.esfera({ radio: 0.14, lados: 8, en: [0, 1.95, 0], color: '#fff2b0', emite: '#ffd878', fuerza: 3 });
  p.esfera({ radio: 1, lados: 12, en: [0, 0.06, 0], escala: [0.85, 0.012, 0.85], color: '#f4fbff', tinta: false, sombra: false });
  if (o.luz) p.luz({ en: [0, 2.1, 0.4], color: '#ffd878', fuerza: 1.0, alcance: 7 });
  return p.fin();
});
