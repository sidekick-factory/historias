// Mapa mural de Europa (despacho): océano azul, países de colores, Balcanes y Grecia en rojo (piezas aparte con id).
import { Pieza, texturaPropia, registrar } from '../motor/src/motor.js';

const W = 1024, H = 768;
// Polígonos del mapa en píxeles del lienzo (desplazados 90 px a la derecha al pintar, para que Grecia caiga a la derecha del centro).
const DX = 60, S = 1.18;
const T = (x, y) => [(x - 520) * S + 520 + DX, (y - 400) * S + 400];
const TIERRAS = [
  ['#e8c36a', [[60, 430], [70, 380], [130, 370], [210, 385], [225, 430], [200, 490], [130, 500], [75, 480]]],            // Iberia
  ['#e48a8a', [[210, 385], [215, 310], [270, 290], [335, 300], [340, 360], [310, 410], [260, 440], [225, 430]]],          // Francia
  ['#b8d878', [[170, 230], [200, 190], [240, 200], [245, 250], [220, 285], [185, 280]]],                                  // Gran Bretaña
  ['#b8d878', [[110, 235], [140, 225], [145, 260], [115, 270]]],                                                          // Irlanda
  ['#9ac7e8', [[330, 150], [350, 90], [400, 30], [470, 50], [480, 100], [440, 140], [410, 200], [380, 215], [370, 170], [345, 190]]],                         // Escandinavia
  ['#c4a6e0', [[470, 70], [540, 60], [560, 150], [500, 190], [450, 150]]],                                                // Finlandia
  ['#e8a765', [[335, 300], [345, 245], [420, 238], [435, 290], [410, 340], [340, 345]]],                                  // Alemania
  ['#d7d88a', [[420, 238], [500, 225], [540, 300], [520, 350], [440, 345], [435, 290]]],                                  // Polonia
  ['#8fcf9a', [[500, 225], [560, 150], [800, 120], [1000, 200], [1000, 420], [820, 400], [700, 380], [600, 350], [540, 300]]], // Rusia
  ['#e0c0a0', [[345, 345], [395, 335], [415, 365], [432, 400], [455, 435], [482, 470], [505, 505], [488, 520], [462, 495], [435, 462], [410, 430], [385, 405], [360, 395], [345, 385]]], // Italia
  ['#e0c0a0', [[430, 545], [470, 540], [465, 568], [435, 568]]],                                                          // Sicilia
  ['#e0c0a0', [[360, 470], [385, 465], [385, 510], [360, 510]]],                                                          // Cerdeña
  ['#e8d98a', [[455, 350], [520, 345], [610, 355], [620, 410], [580, 440], [545, 452], [520, 500], [505, 480], [490, 450], [470, 415], [460, 385]]], // Balcanes
  ['#f0e0a0', [[520, 500], [545, 452], [585, 452], [592, 485], [570, 520], [560, 585], [545, 565], [535, 520]]],          // Grecia
  ['#d6a57a', [[600, 450], [620, 410], [700, 420], [900, 440], [900, 500], [700, 520], [620, 500]]],                      // Turquía
  ['#f0d28a', [[60, 640], [400, 590], [600, 600], [1000, 580], [1000, 768], [60, 768]]],                                  // África del norte
];
// En metros respecto al centro del mapa (ancho aw × alto ah).
const aM = (px, py, aw, ah) => { const [X, Y] = T(px, py); return [(X - W / 2) / W * aw, (H / 2 - Y) / H * ah]; };
export const FORMAS = { balcanes: TIERRAS[12][1], grecia: TIERRAS[13][1] };

registrar('despacho_mapa', { mundo: 'comun', desc: 'Gran mapa mural de Europa (3,6 × 2,7 m), trasera en z=0 y origen en su centro; Grecia y los Balcanes van en despacho_marca.', op: { ancho: 3.6, alto: 2.7, marco: '#6a3a1e' } }, (o) => {
  const p = new Pieza('despacho_mapa');
  const A = o.ancho, B = o.alto, g = 0.14;
  p.caja({ tam: [A + g * 2, B + g * 2, 0.08], en: [0, 0, 0.04], centro: true, color: o.marco });
  p.caja({ tam: [A + g * 0.7, B + g * 0.7, 0.03], en: [0, 0, 0.085], centro: true, color: '#c9962f', funde: true });
  const t = texturaPropia('despacho-mapa-europa', null, [W, H], (c, w, h, r) => {
    const mar = c.createLinearGradient(0, 0, 0, h); mar.addColorStop(0, '#2f78c4'); mar.addColorStop(1, '#1f5aa0');
    c.fillStyle = mar; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 2;
    for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y < h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.lineJoin = 'round';
    for (const [col, pts] of TIERRAS) {
      c.beginPath(); pts.forEach(([x, y], i) => { const [X, Y] = T(x, y); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.closePath();
      c.fillStyle = col; c.fill(); c.strokeStyle = '#4a2b17'; c.lineWidth = 6; c.stroke();
    }
    // fronteras interiores y ciudades
    c.fillStyle = '#4a2b17';
    for (const [x, y] of [[270, 350], [380, 290], [500, 300], [470, 395], [560, 410], [740, 280], [215, 245]]) { c.beginPath(); c.arc(...T(x, y), 8, 0, 7); c.fill(); }
    // rosa de los vientos
    c.save(); c.translate(130, 100); c.fillStyle = '#fff3d0'; c.strokeStyle = '#4a2b17'; c.lineWidth = 4;
    c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(0, -48); c.lineTo(12, 0); c.lineTo(-12, 0); c.closePath(); c.fill();
    c.fillStyle = '#4a2b17'; c.beginPath(); c.moveTo(0, 48); c.lineTo(12, 0); c.lineTo(-12, 0); c.closePath(); c.fill();
    c.restore();
    c.fillStyle = '#fff3d0'; c.fillRect(70, 650, 340, 90); c.strokeStyle = '#4a2b17'; c.lineWidth = 6; c.strokeRect(70, 650, 340, 90);
    c.fillStyle = '#4a2b17'; c.font = '900 56px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('EUROPA 1943', 240, 714);
  });
  p.plano({ tam: [A, B], en: [0, 0, 0.11], textura: t, funde: true });
  return p.fin();
});

registrar('despacho_marca', { mundo: 'comun', desc: 'Marca roja sobre el mapa mural (misma ancho/alto que despacho_mapa; origen = centro del mapa, ponla 1 cm delante). forma: "balcanes" | "grecia".', op: { forma: 'balcanes', ancho: 3.6, alto: 2.7 } }, (o) => {
  const p = new Pieza('despacho_marca');
  const pts = FORMAS[o.forma].map(([x, y]) => aM(x, y, o.ancho, o.alto));
  if (o.forma === 'balcanes') {
    p.extrusion({ forma: pts, fondo: 0.03, en: [0, 0, 0], color: '#d4262a' });
  } else {
    p.extrusion({ forma: pts, fondo: 0.03, en: [0, 0, 0.03], color: '#ff2b1f', emite: '#ff3a2a', fuerza: 0.9 });
    // anillo de aviso alrededor de Grecia
    const [cx, cy] = aM(555, 510, o.ancho, o.alto);
    const ring = []; for (let k = 0; k <= 20; k++) ring.push([cx + Math.cos(k / 20 * 6.2832) * 0.3, cy + Math.sin(k / 20 * 6.2832) * 0.3, 0.075]);
    p.tubo({ puntos: ring, radio: 0.016, color: '#fff2c0', cerrado: false, curva: false, tinta: false, sombra: false });
  }
  return p.fin();
});
