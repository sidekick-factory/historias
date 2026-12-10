// Racks de la central: `centralita_rack` (el rack del kit con un piloto grande arriba: partes luz_a ámbar y luz_v verde,
// las dos con su barra de estado) y `centralita_racklibre` (el rack «FREE»: rótulo verde encima y piloto grande con
// su charco de luz; partes piloto (encendido) y piloto_off (apagado)).
// Ayuda para los actos: cadenaVerde(piezas, t, t0, paso) pone en verde, en cadena, todos los racks con id «rack…».
import { Pieza, registrar, hacer } from '../motor/src/motor.js';

function lampara(p, nombre, y, color, visible) {
  const l = p.parte(nombre, { en: [0, y, 0] });
  l.cilindro({ radio: 0.07, alto: 0.05, color: '#1c1e27' });
  l.esfera({ radio: 0.095, en: [0, 0.13, 0.0], emite: color, fuerza: 3.4, tinta: true });
  l.caja({ tam: [0.46, 0.05, 0.02], en: [0, -0.1, 0.43], emite: color, fuerza: 2.8, tinta: false });
  return l;
}

registrar('centralita_rack', { mundo: 'actual', desc: 'Rack de servidores con piloto grande arriba (partes luz_a ámbar, luz_v verde; `verde: true` empieza en verde). Frente a +Z.', op: { alto: 2, color: '#2b2f3c', colorLuz: '#3dffb0', color2: '#4db8ff', semilla: 1, verde: false, ambar: '#ffa51f' } }, (o) => {
  const p = new Pieza('centralita_rack');
  p.pon(hacer('rack', { alto: o.alto, color: o.color, colorLuz: o.colorLuz, color2: o.color2, semilla: o.semilla }), {});
  lampara(p, 'luz_a', o.alto + 0.05, o.ambar);
  lampara(p, 'luz_v', o.alto + 0.05, '#35ff7a');
  const g = p.fin();
  g.userData.partes.luz_a.visible = !o.verde;
  g.userData.partes.luz_v.visible = !!o.verde;
  return g;
});

registrar('centralita_racklibre', { mundo: 'actual', desc: 'Rack con piloto verde grande y rótulo «FREE» encima. partes.piloto (encendido, con su luz) y partes.piloto_off (apagado, oculto); `apagado: true` lo empieza apagado.', op: { alto: 2, color: '#2b2f3c', texto: 'FREE', apagado: false } }, (o) => {
  const p = new Pieza('centralita_racklibre');
  p.pon(hacer('rack', { alto: o.alto, color: o.color, colorLuz: '#35ff7a', color2: '#35ff7a', semilla: 11 }), {});
  // placa del piloto
  p.caja({ tam: [0.5, 0.42, 0.03], en: [0, 1.28, 0.405], color: '#14161d' });
  p.cilindro({ radio: 0.2, alto: 0.04, gira: [90, 0, 0], en: [0, 1.49, 0.44], color: '#ffd23f', lados: 20 });
  const on = p.parte('piloto', { en: [0, 1.49, 0.46] });
  on.esfera({ radio: 0.15, emite: '#35ff7a', fuerza: 3.8, achata: 0.9 });
  on.luz({ en: [0, 0, 0.9], color: '#5dffa0', fuerza: 2.0, alcance: 6 });
  const off = p.parte('piloto_off', { en: [0, 1.49, 0.46] });
  off.esfera({ radio: 0.15, color: '#25402f', achata: 0.9 });
  // rótulo FREE (sobre dos varillas)
  p.caja({ tam: [0.04, 0.34, 0.04], en: [-0.4, o.alto + 0.05, 0.1], color: '#8d96a6' });
  p.caja({ tam: [0.04, 0.34, 0.04], en: [0.4, o.alto + 0.05, 0.1], color: '#8d96a6' });
  p.caja({ tam: [1.3, 0.52, 0.06], en: [0, o.alto + 0.36, 0.1], color: '#0e3b25' });
  p.cartel({ tam: [1.2, 0.44], en: [0, o.alto + 0.62, 0.135], texto: o.texto, fondo: '#12b45a', colorTexto: '#ffffff', borde: '#0e3b25' });
  const g = p.fin();
  g.userData.partes.piloto_off.visible = !!o.apagado;
  g.userData.partes.piloto.visible = !o.apagado;
  return g;
});

/** Pone en verde, en cadena, los racks con id «rack…»: el k-ésimo (por orden de id) a t0 + k·paso. Úsala desde alFotograma. */
export function cadenaVerde(piezas, t, t0 = 0, paso = 0.08) {
  const ids = Object.keys(piezas).filter((k) => /^rack\d+$/.test(k)).sort((a, b) => Number(a.slice(4)) - Number(b.slice(4)));
  ids.forEach((id, k) => {
    const pt = piezas[id].userData.partes; if (!pt || !pt.luz_v) return;
    const v = t >= t0 + k * paso;
    pt.luz_v.visible = v; pt.luz_a.visible = !v;
  });
}
