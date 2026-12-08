// Tiro vista de lejos: isla de arena con muralla, torres, casas de dos pisos que asoman por encima y un templo.
// Mide ~44 m de ancho y ~13 m de alto sin escala; la fachada mira a +Z. Pensada para verse a 60-70 m (escala ~0,75).
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('costa_isla', { mundo: 'medieval', desc: 'Isla amurallada de Tiro para verla lejos: arena, muralla, 4 torres, casas, templo y estandartes púrpura.', op: { muralla: '#d9cdb2', arena: '#efce84' } }, (o) => {
  const p = new Pieza('costa_isla', { tinta: 'edificio' });
  // isla: dos discos de arena y la loma de la ciudad
  p.esfera({ radio: 22, lados: 26, media: true, en: [0, -0.5, 0], escala: [1, 0.1, 0.6], color: o.arena, tinta: false });
  p.esfera({ radio: 12, lados: 20, media: true, en: [0, 0.4, -3], escala: [1.25, 0.2, 0.8], color: tono(o.arena, 0.92), tinta: false });
  for (const [x, z, t] of [[-19, 3, 2.4], [20, 2, 2.0], [-12, 8, 1.5], [14, 8.5, 1.8], [0, 9.5, 1.3], [-21, -3, 1.6]]) {
    p.esfera({ radio: t * 0.5, lados: 7, plana: true, en: [x, 0.0, z], escala: [1.3, 0.7, 1], color: tono('#b8a58b', 1 + x * 0.004) });
  }
  const pon = (nombre, op, en, gira = 0, escala = 1) => p.pon(hacer(nombre, op), { en, gira, escala });
  // murallas: frente y costados
  pon('muralla', { largo: 22, alto: 6, grosor: 1.8, color: o.muralla, puerta: true, anchoPuerta: 3.2, altoPuerta: 3.6 }, [0, 0.6, 7]);
  pon('puerta', { ancho: 3.2, alto: 3.6 }, [0, 0.6, 6.4]);
  pon('muralla', { largo: 14, alto: 6, grosor: 1.8, color: o.muralla }, [-11, 0.6, 0], 90);
  pon('muralla', { largo: 14, alto: 6, grosor: 1.8, color: o.muralla }, [11, 0.6, 0], -90);
  pon('muralla', { largo: 22, alto: 6, grosor: 1.8, color: o.muralla }, [0, 0.9, -7], 180);
  // cuatro torres de esquina
  for (const [x, z] of [[-11, 7], [11, 7], [-11, -7], [11, -7]]) pon('torre', { radio: 2.3, alto: 11.5, color: tono(o.muralla, 1.02), tejado: '#c8431f', ventanas: 2, bandera: z > 0 ? '#7b2d8e' : null }, [x, 0.6, z]);
  // casas de dos pisos detrás de la muralla (asoman con sus tejados rojos)
  const casas = [[-7.5, 2.2, 1.5], [-2.8, 1.6, 1.7], [2.6, 2.4, 1.2], [7.3, 1.5, 1.6], [-6, -2.8, 2.2], [0, -3.4, 2.0], [6.2, -2.6, 2.4]];
  const col = ['#f6e7c0', '#f2c98a', '#f5d9a8', '#fbeed0', '#eec184', '#f6e2b4', '#f1cf94'], tej = ['#c8431f', '#d4572b', '#b83a1f', '#d9622f'];
  casas.forEach(([x, z, y], i) => pon('casa', { ancho: 3.6, fondo: 3.4, alto: 2.7, pisos: 2, color: col[i], tejado: tej[i % 4], semilla: i + 2 }, [x, y + 0.3, z], i % 2 ? 4 : -4));
  // templo en lo alto, al fondo, y un obelisco
  pon('templo', { ancho: 8, fondo: 8, alto: 5, columnas: 6, color: '#f6eedc', tejado: '#2a8f8a' }, [0, 2.0, -10.5], 0, 0.95);
  // estandartes púrpura sobre la puerta
  for (const x of [-3.4, 3.4]) pon('estandarte', { mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'corona', ancho: 1.1, alto: 2.2 }, [x, 6.6, 8.1]);
  return p.fin();
});
