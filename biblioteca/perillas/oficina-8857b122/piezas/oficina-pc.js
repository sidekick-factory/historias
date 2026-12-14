// Ordenador de 1994: monitor CRT beige (con fondo, no plano), torre de sobremesa, teclado grande y ratón con alfombrilla.
// Pantalla con la ecuación y el resultado; marca roja (x) o verde (ok) dibujada en la pantalla. Dos pantallas intercambiables:
// partes.pant_a (la de siempre) y partes.pant_b (otro resultado, oculta de entrada si `resultado2` existe):
// alFotograma puede cambiar `partes.pant_a.visible` / `partes.pant_b.visible`.
import { Pieza, tex, texturaPropia, util, registrar } from '../motor/src/motor.js';
const { tono } = util;

function pantalla(ecuacion, resultado, marca, fondo) {
  return texturaPropia('oficina_pc:' + JSON.stringify([ecuacion, resultado, marca, fondo]), null, [512, 384], (g, w, h) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1c3fd0'; g.fillRect(0, 0, w, 40);
    g.fillStyle = '#ffffff'; g.font = '900 26px Nunito, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText('C:\\PRIMOS> DIV.EXE', 14, 21);
    g.textAlign = 'center';
    let t = 54; g.font = `900 ${t}px Nunito, sans-serif`;
    while (g.measureText(ecuacion).width > w - 40 && t > 16) { t -= 2; g.font = `900 ${t}px Nunito, sans-serif`; }
    g.fillStyle = '#f4f4ff'; g.fillText(ecuacion, w / 2, 112);
    t = 120; g.font = `900 ${t}px Nunito, sans-serif`;
    while (g.measureText(resultado).width > w - 40 && t > 16) { t -= 4; g.font = `900 ${t}px Nunito, sans-serif`; }
    g.fillStyle = '#ffe14a'; g.fillText(resultado, w / 2, 228);
    if (marca) {
      g.lineCap = 'round'; g.lineJoin = 'round';
      const cx = w / 2, cy = 322;
      for (const [ancho, col] of [[34, '#101030'], [22, marca === 'x' ? '#ff2a2a' : '#35ff6e']]) {
        g.strokeStyle = col; g.lineWidth = ancho; g.beginPath();
        if (marca === 'x') { g.moveTo(cx - 40, cy - 34); g.lineTo(cx + 40, cy + 34); g.moveTo(cx + 40, cy - 34); g.lineTo(cx - 40, cy + 34); }
        else { g.moveTo(cx - 48, cy); g.lineTo(cx - 14, cy + 34); g.lineTo(cx + 48, cy - 36); }
        g.stroke();
      }
    } else {
      g.fillStyle = '#9fb4ff'; g.textAlign = 'left'; g.font = '900 28px Nunito, sans-serif'; g.fillText('C:\\> _', 16, 350);
    }
    // franjas de barrido de tubo
    g.fillStyle = 'rgba(0,0,0,0.10)'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
  });
}

registrar('oficina_pc', { mundo: 'actual', desc: 'Ordenador de 1994 SOBRE una mesa (y = tablero): monitor CRT beige, torre a la derecha, teclado y ratón. Pantalla en 2 líneas con marca x/ok; partes.pant_a y partes.pant_b.', op: {
  color: '#e0d2a2', ecuacion: '4195835 / 3145727', resultado: '= 1.33373', marca: 'x', ecuacion2: null, resultado2: null, marca2: 'ok', estado: 'a',
  fondo: '#0a1670', etiqueta: 'PENTIUM', luz: false } }, (o) => {
  const p = new Pieza('oficina_pc');
  const c = o.color, osc = tono(c, 0.72), claro = tono(c, 1.12), negro = '#2a2a33';
  // pie giratorio
  p.cilindro({ radio: 0.13, alto: 0.025, lados: 14, color: osc });
  p.caja({ tam: [0.22, 0.06, 0.2], en: [0, 0.025, 0.0], color: osc, funde: true });
  // monitor: cuerpo delantero, culata de tubo y bisel oscuro
  p.caja({ tam: [0.52, 0.44, 0.08], en: [0, 0.085, 0.1], color: c });
  p.caja({ tam: [0.40, 0.34, 0.22], en: [0, 0.14, -0.14], color: tono(c, 0.9) });
  p.caja({ tam: [0.26, 0.22, 0.16], en: [0, 0.19, -0.34], color: tono(c, 0.8) });
  p.caja({ tam: [0.46, 0.35, 0.03], en: [0, 0.125, 0.12], color: negro });
  const pw = 0.40, ph = 0.30, cy = 0.125 + 0.175;
  const crear = (nombre, ecu, res, marca) => {
    const t = p.parte(nombre, { en: [0, 0, 0] });
    t.plano({ tam: [pw, ph], en: [0, cy, 0.1395], textura: pantalla(ecu, res, marca, o.fondo), emite: true, fuerza: 1.8 });
    return t;
  };
  crear('pant_a', o.ecuacion, o.resultado, o.marca);
  if (o.resultado2) crear('pant_b', o.ecuacion2 || o.ecuacion, o.resultado2, o.marca2);
  // mandos del monitor
  p.caja({ tam: [0.012, 0.012, 0.012], en: [0.2, 0.1, 0.143], emite: '#49ff7a', fuerza: 3, funde: true, sombra: false });
  for (const x of [0.15, 0.115]) p.cilindro({ radio: 0.011, alto: 0.01, centro: true, gira: [90, 0, 0], lados: 8, en: [x, 0.105, 0.142], color: osc });
  // teclado
  p.caja({ tam: [0.50, 0.025, 0.17], en: [-0.02, 0, 0.3], gira: [5, 0, 0], color: claro });
  for (let f = 0; f < 4; f++) p.caja({ tam: [0.45, 0.012, 0.026], en: [-0.02, 0.022, 0.25 + f * 0.034], gira: [5, 0, 0], color: f % 2 ? '#8a7d58' : '#f6efd2', funde: true });
  p.caja({ tam: [0.2, 0.012, 0.024], en: [-0.04, 0.026, 0.385], gira: [5, 0, 0], color: '#8a7d58', funde: true });
  // ratón
  p.caja({ tam: [0.22, 0.006, 0.2], en: [0.4, 0, 0.32], color: '#c8242b' });
  p.esfera({ radio: 0.032, achata: 0.5, lados: 10, en: [0.4, 0.02, 0.32], escala: [0.8, 1, 1.35], color: claro });
  // torre
  const tx = 0.5;
  p.caja({ tam: [0.2, 0.52, 0.46], en: [tx, 0, -0.02], color: c });
  p.caja({ tam: [0.17, 0.52 - 0.03, 0.01], en: [tx, 0.015, 0.215], color: claro, funde: true });
  for (let i = 0; i < 2; i++) p.caja({ tam: [0.15, 0.03, 0.012], en: [tx, 0.36 + i * 0.065, 0.222], color: negro, funde: true });
  p.caja({ tam: [0.1, 0.012, 0.012], en: [tx - 0.02, 0.29, 0.222], color: negro, funde: true });
  p.caja({ tam: [0.03, 0.022, 0.012], en: [tx + 0.055, 0.285, 0.222], color: '#6a6a74', funde: true });
  p.caja({ tam: [0.012, 0.012, 0.012], en: [tx + 0.05, 0.12, 0.222], emite: '#49ff7a', fuerza: 3.4, funde: true, sombra: false });
  p.caja({ tam: [0.012, 0.012, 0.012], en: [tx + 0.025, 0.12, 0.222], emite: '#ff5a2a', fuerza: 3, funde: true, sombra: false });
  p.cartel({ texto: o.etiqueta, tam: [0.15, 0.04], en: [tx, 0.22, 0.2225], fondo: '#1c3fd0', colorTexto: '#ffffff', borde: '#101840' });
  if (o.luz) p.luz({ en: [0, 0.4, 0.7], color: '#9fc0ff', fuerza: 1.2, alcance: 3.5 });
  const g = p.fin();
  if (o.resultado2 && o.estado !== 'b') g.userData.partes.pant_b.visible = false;
  if (o.resultado2 && o.estado === 'b') g.userData.partes.pant_a.visible = false;
  return g;
});
