// museo_parquet — suelo de parquet en cestería (tablillas que alternan de sentido), pegado 1 cm sobre el suelo de la sala.
import { Pieza, registrar, texturaPropia } from '../motor/src/motor.js';

registrar('museo_parquet', { mundo: 'comun', desc: 'Parquet de cestería de `ancho` x `fondo` m, centrado en el origen, 1 cm sobre el suelo.', op: { ancho: 9, fondo: 6, color: '#c07a38' } }, (o) => {
  const p = new Pieza('museo_parquet', { tinta: 'suelo' });
  const t = texturaPropia('museo_parquet:' + o.color, [1.2, 1.2], 512, (c, w, h, r) => {
    c.fillStyle = '#5a3216'; c.fillRect(0, 0, w, h);
    const base = [parseInt(o.color.slice(1, 3), 16), parseInt(o.color.slice(3, 5), 16), parseInt(o.color.slice(5, 7), 16)];
    const tile = w / 2, tab = tile / 3;
    for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) {
      const horiz = (tx + ty) % 2 === 0;
      for (let k = 0; k < 3; k++) {
        const f = 0.82 + r() * 0.3;
        c.fillStyle = `rgb(${Math.min(255, base[0] * f) | 0},${Math.min(255, base[1] * f) | 0},${Math.min(255, base[2] * f) | 0})`;
        const x = tx * tile + (horiz ? 0 : k * tab), y = ty * tile + (horiz ? k * tab : 0);
        c.fillRect(x + 1.5, y + 1.5, (horiz ? tile : tab) - 3, (horiz ? tab : tile) - 3);
        c.strokeStyle = 'rgba(60,30,10,0.35)'; c.lineWidth = 1;
        for (let v = 0; v < 3; v++) { c.beginPath(); const gx = x + 6 + r() * (horiz ? tile - 12 : tab - 12), gy = y + 6 + r() * (horiz ? tab - 12 : tile - 12); c.moveTo(gx, gy); c.lineTo(gx + (horiz ? 28 : 0), gy + (horiz ? 0 : 28)); c.stroke(); }
      }
    }
  });
  p.plano({ suelo: true, tam: [o.ancho, o.fondo], en: [0, 0.012, 0], textura: t, sombra: false });
  return p.fin();
});
