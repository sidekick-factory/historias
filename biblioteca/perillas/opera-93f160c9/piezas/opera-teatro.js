// La sala de la Ópera vista desde el palco (plató «opera»): la herradura de palcos dorados, el techo y el patio.
//   ['opera-teatro', { en: [0, 0, 0] }]
// El origen es el centro de la herradura; los palcos van en un arco de radio `radio` hacia −Z (de `desde` a `hasta`
// grados; 0 = al fondo), `pisos` hileras de `altoPiso` m con el suelo de la primera en y = `base`. Cada palco: antepecho
// dorado con terciopelo, hueco granate oscuro, pilastras doradas con una lucecita. El público lo ponen las multitudes del
// plató (de pie en y = suelo de cada piso, 0,5 m por detrás del antepecho). Techo a `techo` m con su rosetón, que no echa
// sombra. Lo grande no echa sombra arrojada (la luz principal de interior viene de arriba).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('opera-teatro', {
  mundo: 'comun',
  desc: 'Sala de ópera: herradura de palcos dorados en pisos, techo con rosetón y patio oscuro. Origen en el centro de la herradura.',
  op: { radio: 16, pisos: 4, base: -1.6, altoPiso: 3, desde: -62, hasta: 62, palcos: 20, techo: 10.8, rosa: [-1, -9],
        oro: '#e9ad2c', oro2: '#b9801a', terciopelo: '#b8122b', hueco: '#3e0a16', granate: '#7a1830', techoColor: '#5c1a2a' },
}, (o) => {
  const p = new Pieza('opera-teatro', { tinta: 'edificio' });
  const R = o.radio, Hp = o.altoPiso, n = o.palcos;
  const d = (o.hasta - o.desde) / n, ancho = 2 * R * Math.sin((d * Math.PI) / 360);
  // pone un sólido en el marco de un palco: x a lo largo del arco, z hacia el centro de la herradura
  const en = (th, [x, y, z]) => {
    const a = (th * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const px = R * s, pz = -R * c;
    return [px + x * c - z * s, y, pz + x * s + z * c];
  };
  for (let k = 0; k < o.pisos; k++) {
    const y0 = o.base + k * Hp;
    for (let i = 0; i < n; i++) {
      const th = o.desde + d * (i + 0.5), g = [0, -th, 0];
      const w = ancho + 0.02;
      // fondo y suelo del palco (oscuros), tabique granate
      p.caja({ tam: [w, Hp, 0.12], en: en(th, [0, y0 - 0.4, -1.9]), gira: g, color: o.hueco, sombra: false, tinta: false });
      p.caja({ tam: [w, 0.1, 2], en: en(th, [0, y0 - 0.1, -0.95]), gira: g, color: o.hueco, sombra: false, tinta: false, funde: true });
      p.caja({ tam: [0.08, Hp - 0.4, 1.9], en: en(th, [w / 2, y0, -0.95]), gira: g, color: o.granate, sombra: false });
      // faldón dorado bajo el antepecho (el frente del piso) y el antepecho con su terciopelo
      p.caja({ tam: [w, 0.5, 0.26], en: en(th, [0, y0 - 0.5, 0.02]), gira: g, color: o.oro2, sombra: false });
      p.caja({ tam: [w, 0.9, 0.16], en: en(th, [0, y0, 0]), gira: g, color: o.oro, sombra: false, funde: true });
      p.caja({ tam: [w * 0.7, 0.4, 0.02], en: en(th, [0, y0 + 0.2, 0.09]), gira: g, color: o.terciopelo, sombra: false, tinta: false });
      p.caja({ tam: [w, 0.1, 0.24], en: en(th, [0, y0 + 0.9, 0]), gira: g, color: o.terciopelo, sombra: false });
      // pilastra dorada entre palcos, con su capitel y una lucecita
      p.caja({ tam: [0.18, Hp - 0.6, 0.2], en: en(th, [w / 2, y0 + 0.1, 0.02]), gira: g, color: o.oro, sombra: false });
      p.caja({ tam: [0.3, 0.12, 0.26], en: en(th, [w / 2, y0 + Hp - 0.62, 0.04]), gira: g, color: o.oro2, sombra: false, funde: true });
      p.esfera({ radio: 0.08, en: en(th, [w / 2, y0 + 1.75, 0.2]), color: '#fff2c4', emite: '#ffcf70', fuerza: 2.4, sombra: false, tinta: false });
      // dintel granate con festón del palco
      p.caja({ tam: [w, 0.22, 0.1], en: en(th, [0, y0 + Hp - 0.72, -0.02]), gira: g, color: o.terciopelo, sombra: false, tinta: false });
    }
  }
  // cornisa y ático encima del último piso, hasta el techo
  const yTop = o.base + o.pisos * Hp - 0.5;
  for (let i = 0; i < n; i++) {
    const th = o.desde + d * (i + 0.5), g = [0, -th, 0];
    p.caja({ tam: [ancho + 0.03, 0.3, 0.5], en: en(th, [0, yTop, 0.1]), gira: g, color: o.oro, sombra: false });
    p.caja({ tam: [ancho + 0.03, o.techo - yTop - 0.3, 0.2], en: en(th, [0, yTop + 0.3, -0.2]), gira: g, color: o.granate, sombra: false, funde: true });
    p.esfera({ radio: 0.22, en: en(th, [0, yTop + 1.0, -0.05]), color: o.oro, sombra: false, funde: true });
  }
  // el frente del piso más bajo baja hasta el patio
  for (let i = 0; i < n; i++) {
    const th = o.desde + d * (i + 0.5), g = [0, -th, 0];
    p.caja({ tam: [ancho + 0.03, 4, 0.3], en: en(th, [0, o.base - 4.5, 0.05]), gira: g, color: o.granate, sombra: false });
  }
  // techo: un disco oscuro con anillos dorados y el rosetón donde cuelga la araña
  p.cilindro({ radio: R + 2.5, alto: 0.2, lados: 40, en: [0, o.techo, 0], color: o.techoColor, sombra: false });
  const [rx, rz] = o.rosa;
  for (const [r, c] of [[6.5, o.oro], [5.2, '#2f6fb0'], [4.6, o.oro], [1.4, o.oro]]) {
    const pts = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([rx + Math.cos(a) * r, o.techo - 0.06, rz + Math.sin(a) * r]); }
    p.tubo({ puntos: pts, cerrado: true, radio: 0.12, color: c, sombra: false, tramos: 80 });
  }
  p.cilindro({ radio: 4.6, alto: 0.05, lados: 40, en: [rx, o.techo - 0.1, rz], color: '#d8762a', sombra: false, tinta: false });
  // patio de butacas (oscuro, casi no se ve)
  p.caja({ tam: [2 * R + 6, 0.1, 2 * R + 6], en: [0, o.base - 4.6, -2], color: '#3a0c16', sombra: false, tinta: false });
  return p.fin();
});
