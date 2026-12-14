// vecino_planta — un piso vecino del edificio visto en corte (arriba o abajo del piso de la pared fina, Ciudad de México,
// actualidad): losas de hormigón, muros de ladrillo a los lados, pared del fondo de color, suelo de tablones y unos muebles.
// Origen en el centro del suelo de ese piso (y = suelo). Solo se ve en los planos muy abiertos (el conjunto, con tele).
import { Pieza, tex, registrar, hacer } from '../motor/src/motor.js';

registrar('vecino_planta', {
  mundo: 'comun',
  desc: 'Piso de edificio en corte (9 × 5 m, `alto` de techo), con losas, muros de ladrillo, pared de color y muebles según `tipo`: "arriba" (dormitorio lila) o "abajo" (comedor menta).',
  op: { tipo: 'arriba', alto: 3, ancho: 9, fondo: 5 },
}, (o) => {
  const p = new Pieza('vecino_planta', { tinta: 'edificio' });
  const W = o.ancho, D = o.fondo, H = o.alto, arriba = o.tipo === 'arriba';
  const hor = tex.hormigon({ color: '#aeb3c0' });
  // losas (suelo y techo) y muros laterales
  p.caja({ tam: [W + 0.5, 0.3, D + 0.5], en: [0, -0.3, 0], textura: hor });
  p.caja({ tam: [W + 0.5, 0.3, D + 0.5], en: [0, H, 0], textura: hor });
  for (const s of [-1, 1]) p.caja({ tam: [0.25, H, D + 0.5], en: [s * (W / 2 + 0.125), 0, 0], textura: tex.ladrillo({ color: '#c5604a' }) });
  const pared = arriba ? '#b79af0' : '#6fd3b2';
  p.plano({ tam: [W, H], en: [0, H / 2, -D / 2 + 0.01], color: pared, sombra: false, tinta: false });
  p.plano({ tam: [W, D], suelo: true, en: [0, 0.012, 0], textura: tex.tablones({ color: arriba ? '#d9a35e' : '#b98250', metros: 1.6 }), sombra: false, tinta: false });
  p.caja({ tam: [W, 0.14, 0.03], en: [0, 0.012, -D / 2 + 0.03], color: '#f6efe2', funde: true });
  const mete = (n, op, en, gira = 0, escala = 1) => p.pon(hacer(n, op), { en, gira, escala });
  const zf = -D / 2 + 0.012;
  if (arriba) {
    mete('cama', { color: '#ff7a59', almohadas: 2 }, [-2.4, 0, -1.4]);
    mete('estanteria', { ancho: 1.2, alto: 2.2, semilla: 4 }, [2.9, 0, zf + 0.16]);
    mete('escritorio', {}, [0.5, 0, -2.0]);
    mete('silla_oficina', { color: '#ffd23f' }, [0.5, 0, -1.2], 160);
    mete('lampara_flexo', { luz: false, color: '#22b8c9' }, [0.0, 0.75, -2.0]);
    mete('lampara', { tipo: 'pie', luz: false, color: '#ffd23f' }, [-4.0, 0, -2.1]);
    mete('planta', { semilla: 9, alto: 1.3 }, [4.0, 0, -1.9]);
    mete('cuadro', { tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#fff6dc', semilla: 3 }, [-0.9, 1.8, zf]);
    mete('alfombra', { ancho: 2.2, largo: 1.6, color: '#ff7a59', borde: '#ffd23f', motivo: '#7a4fd6' }, [-2.4, 0.015, 0.2]);
    // ventana con cielo y rascacielos detrás
    p.plano({ tam: [1.3, 1.3], en: [-2.4, 1.7, zf + 0.004], color: '#9fd0ff', sombra: false, tinta: false });
    for (const [dx, ancho, alto] of [[-0.35, 0.3, 0.7], [0, 0.28, 0.95], [0.34, 0.3, 0.55]]) p.caja({ tam: [ancho, alto, 0.01], en: [-2.4 + dx, 1.05, zf + 0.006], color: '#5d78b8', sombra: false, tinta: false });
    mete('ventana', { ancho: 1.3, alto: 1.3, cortinas: '#ff7a59' }, [-2.4, 1.05, -D / 2 + 0.115]);
    mete('estante', { ancho: 1.2, lleno: true, semilla: 6 }, [1.75, 1.75, zf]);
    mete('reloj_pared', { radio: 0.3, anda: false, hora: 3.3 }, [-0.1, 2.35, zf]);
    mete('lampara', { tipo: 'techo', luz: false, color: '#22b8c9', alto: 0.7 }, [-0.6, H, -0.2]);
    mete('maceta', { alto: 0.9, tipo: 'cactus' }, [3.6, 0, -0.5]);
  } else {
    mete('mesa_simple', { redonda: true, ancho: 1.3, mantel: '#ffd23f' }, [-1.2, 0, -0.5]);
    for (const [x, z, g] of [[-1.2, 0.3, 0], [-2.0, -0.8, 70], [-0.4, -0.8, -70]]) mete('silla', { color: '#d8381f' }, [x, 0, z], g);
    mete('jarron', { alto: 0.35, color: '#ff3da6' }, [-1.2, 0.75, -0.5]);
    mete('estanteria', { ancho: 1.4, alto: 2.0, semilla: 8, color: '#f6efe2' }, [3.2, 0, zf + 0.16]);
    mete('maceta', { alto: 1.4 }, [-4.0, 0, -2.0]);
    mete('reloj_pared', { radio: 0.32, anda: false, hora: 7.5 }, [1.4, 2.0, zf]);
    mete('cuadro', { tipo: 'mapa', ancho: 1.2, alto: 0.9, marco: '#1c1a24' }, [-3.2, 1.9, zf]);
    mete('lampara', { tipo: 'techo', luz: false, color: '#ff7a59', alto: 0.6 }, [-1.2, H, -0.5]);
    mete('alfombra', { ancho: 3, largo: 2.2, color: '#ffd23f', borde: '#d8381f', motivo: '#3d7fd9', redonda: false }, [-1.2, 0.015, -0.3]);
    mete('televisor', { ancho: 1.1, pantalla: 'texto', texto: '', pie: false, luz: false }, [0.4, 1.0, 0]);
  }
  return p.fin();
});
