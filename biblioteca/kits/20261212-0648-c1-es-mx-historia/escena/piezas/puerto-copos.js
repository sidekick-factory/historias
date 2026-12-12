// puerto_copos — nieve cayendo (función pura del tiempo) en una caja de `ancho` × `alto` × `fondo` metros.
import { Pieza, registrar } from '../motor/src/motor.js';
import { azar } from '../motor/src/util.js';

registrar('puerto_copos', { mundo: 'comun', desc: 'Copos de nieve cayendo en una caja (`ancho`, `alto`, `fondo`, `n` copos).', op: { ancho: 26, alto: 9, fondo: 20, n: 90, semilla: 3 } }, (o) => {
  const p = new Pieza('puerto_copos');
  const r = azar(o.semilla);
  const datos = [];
  for (let i = 0; i < o.n; i++) {
    const tam = r.entre(0.03, 0.07);
    const e = p.parte('c' + i, { en: [0, 0, 0] });
    e.esfera({ radio: tam, color: '#ffffff', tinta: false, sombra: false, emite: '#dfe9ff', fuerza: 0.4 });
    datos.push({ n: 'c' + i, x: r.entre(-o.ancho / 2, o.ancho / 2), y: r.entre(0, o.alto), z: r.entre(-o.fondo / 2, o.fondo / 2), v: r.entre(0.5, 1.1), f: r.entre(0, 6.3), a: r.entre(0.2, 0.6) });
  }
  p.anima((t, g) => {
    for (const d of datos) {
      const y = (((d.y - d.v * t) % o.alto) + o.alto) % o.alto;
      g.userData.partes[d.n].position.set(d.x + Math.sin(t * 0.9 + d.f) * d.a, y, d.z + Math.cos(t * 0.7 + d.f) * d.a * 0.5);
    }
  });
  return p.fin();
});
