import { Pieza, registrar } from '../motor/src/motor.js';

// Sello de pared del FBI (disco dorado con aro de puntos, disco azul con las letras y cinta inferior). Trasera en z = 0, origen en el centro.
const ORO = '#f2b92a', ORO2 = '#c98a14', AZUL = '#1b3a8c';

registrar('fbi_escudo', {
  mundo: 'comun',
  desc: 'Sello dorado y azul del FBI para la pared (radio 0,55 por defecto). Trasera en z=0, origen en el centro.',
  op: { radio: 0.55 },
}, (o) => {
  const p = new Pieza('fbi_escudo');
  const R = o.radio;
  // escudo de fondo (forma de blasón) en azul oscuro tras el sello
  const W = R * 1.5;
  p.extrusion({ forma: [[-W / 2, R * 0.9], [W / 2, R * 0.9], [W / 2, -R * 0.2], [W * 0.32, -R * 0.85], [0, -R * 1.25], [-W * 0.32, -R * 0.85], [-W / 2, -R * 0.2]], fondo: 0.04, bisel: 0.01, color: '#12256b', en: [0, 0, 0.02] });
  p.extrusion({ forma: [[-W / 2 + 0.05, R * 0.82], [W / 2 - 0.05, R * 0.82], [W / 2 - 0.05, -R * 0.16], [W * 0.3, -R * 0.78], [0, -R * 1.14], [-W * 0.3, -R * 0.78], [-W / 2 + 0.05, -R * 0.16]], fondo: 0.01, color: '#2a4fb8', en: [0, 0, 0.045], tinta: false });
  // sello
  p.cilindro({ radio: R * 0.78, alto: 0.05, lados: 28, gira: [90, 0, 0], centro: true, en: [0, R * 0.14, 0.07], color: ORO });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    p.esfera({ radio: R * 0.04, en: [Math.cos(a) * R * 0.68, R * 0.14 + Math.sin(a) * R * 0.68, 0.1], color: ORO2, lados: 6 });
  }
  p.cilindro({ radio: R * 0.58, alto: 0.03, lados: 28, gira: [90, 0, 0], centro: true, en: [0, R * 0.14, 0.1], color: AZUL });
  p.cartel({ texto: 'FBI', tam: [R * 0.95, R * 0.5], fondo: AZUL, colorTexto: '#ffe08a', borde: AZUL, en: [0, R * 0.2, 0.121] });
  // estrellitas
  for (let i = 0; i < 5; i++) {
    const a = (-60 + i * 30) * Math.PI / 180;
    p.cilindro({ radio: R * 0.06, radio2: 0.002, alto: 0.015, lados: 5, gira: [90, 0, 0], centro: true, en: [Math.cos(a + Math.PI / 2) * R * 0.46, R * 0.14 + Math.sin(a + Math.PI / 2) * R * 0.46 - R * 0.03, 0.118], color: '#ffe08a', tinta: false });
  }
  // cinta con el nombre
  p.cartel({ texto: 'FEDERAL BUREAU', tam: [W * 0.98, R * 0.26], fondo: '#fbf4e1', colorTexto: '#15235a', borde: '#15235a', en: [0, -R * 0.93, 0.07] });
  return p.fin();
});
