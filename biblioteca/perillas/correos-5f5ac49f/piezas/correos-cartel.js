import { Pieza, registrar } from '../motor/src/motor.js';

// Cartel de pared «100 % SEGURO» en dos mitades que se pueden mover/partir por separado (alFotograma).
// Origen en el centro del cartel, trasera en z = 0; mira a +Z. partes.mitad_izq («100 %») y partes.mitad_der («SEGURO»)
// tienen su pivote en su propio centro: rotation.z las inclina, position las mueve (la izq. está en x = -0.55, la der. en x = +0.4).
registrar('correos_cartel', {
  mundo: 'comun',
  desc: 'Cartel de pared de 1,9 x 0,9 m «100 % SEGURO» en dos mitades (partes.mitad_izq, partes.mitad_der). Trasera en z=0, origen en su centro.',
  op: { alto: 0.9, fondo: '#1e5fc8', borde: '#f2c230', colorTexto: '#fff6dc', texto1: '100 %', texto2: 'SEGURO' },
}, (o) => {
  const p = new Pieza('correos_cartel');
  const H = o.alto, trozos = [['mitad_izq', -0.55, 0.8, o.texto1], ['mitad_der', 0.4, 1.1, o.texto2]];
  for (const [nombre, cx, w, texto] of trozos) {
    const m = p.parte(nombre, { en: [cx, 0, 0] });
    m.caja({ tam: [w, H, 0.06], en: [0, 0, 0.03], centro: true, color: o.borde });
    m.cartel({ texto, tam: [w - 0.14, H - 0.14], en: [0, 0, 0.065], fondo: o.fondo, colorTexto: o.colorTexto, borde: o.borde });
  }
  return p.fin();
});
