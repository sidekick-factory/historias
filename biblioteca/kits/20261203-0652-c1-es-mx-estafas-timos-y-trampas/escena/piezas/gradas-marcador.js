import { Pieza, registrar } from '../motor/src/motor.js';

// Marcador pequeño de pared (una calculadora grande): caja oscura con visor verde que emite `texto`.
// Con `solo: true` es solo el visor con la cifra (1 cm por delante del marcador) para encenderlo desde el plano.
registrar('gradas_marcador', {
  mundo: 'comun',
  desc: 'Marcador de pared de 1,5 x 1,0 m; origen en el centro de su base, trasera en z = 0. `solo` = solo la cifra.',
  op: { texto: '', solo: false, color: '#2b3350', marco: '#f2c230' },
}, (o) => {
  const p = new Pieza('gradas_marcador');
  if (!o.solo) {
    p.caja({ tam: [1.6, 1.1, 0.12], en: [0, 0, 0.06], color: o.marco });
    p.caja({ tam: [1.48, 0.98, 0.04], en: [0, 0.06, 0.13], color: o.color, funde: true });
    p.pantalla({ tam: [1.3, 0.52], en: [0, 0.68, 0.153], tipo: 'texto', texto: '', acento: '#bfffd0', fondo: '#1f3a2c', fuerza: 0.5 });
    const col = ['#f3ead7', '#f3ead7', '#f3ead7', '#ff9f43'];
    for (let i = 0; i < 4; i++) p.caja({ tam: [0.26, 0.1, 0.03], en: [-0.5 + i * 0.335, 0.26, 0.15], color: col[i] });
    for (let i = 0; i < 4; i++) p.caja({ tam: [0.26, 0.1, 0.03], en: [-0.5 + i * 0.335, 0.1, 0.15], color: i === 3 ? '#39c97f' : col[i], funde: true });
  } else {
    p.pantalla({ tam: [1.3, 0.52], en: [0, 0.68, 0.17], tipo: 'texto', texto: o.texto, acento: '#d8ffe0', fondo: '#1f6a3c', fuerza: 2.0 });
  }
  return p.fin();
});
