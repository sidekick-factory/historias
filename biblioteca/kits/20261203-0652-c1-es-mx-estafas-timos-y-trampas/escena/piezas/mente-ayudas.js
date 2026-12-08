// Ayudas del plató «mente» para alFotograma (no registra piezas).
//   import { inclinaBalanza, disparaRatonera } from '../piezas/mente-ayudas.js';
import { THREE } from '../motor/src/motor.js';

const H = 3.6;                    // alto de la balanza del plató (alto: 3.6)
const FONDO_PLATO = -0.45 * H - 0.02 * H + 0.01;   // y del fondo del plato respecto a su pivote (-1.70)

/**
 * Inclina la balanza `grados` (positivo = baja el plato DERECHO, el de los fajos), mantiene los platos colgando rectos y
 * lleva con ellos la moneda (`moneda1`, plato izquierdo) y la montaña (`montana`, plato derecho, si está visible).
 * `caida` = metros extra de altura de la montaña sobre el plato (para hacerla caer: caida > 0 y bajando a 0).
 */
export function inclinaBalanza(piezas, grados, { caida = 0 } = {}) {
  const b = piezas.balanza, P = b.userData.partes, r = (grados * Math.PI) / 180;
  P.brazo.rotation.z = -r; P.platoIzq.rotation.z = r; P.platoDer.rotation.z = r;
  b.updateMatrixWorld(true);
  const v = new THREE.Vector3();
  const lleva = (pieza, plato, dy) => { if (!pieza) return; v.set(0, FONDO_PLATO + dy, 0); P[plato].localToWorld(v); pieza.position.copy(v); };
  lleva(piezas.moneda1, 'platoIzq', 0);
  if (piezas.montana && piezas.montana.visible) lleva(piezas.montana, 'platoDer', caida);
}

/** Dispara la ratonera: k de 0 (armada) a 1 (cerrada de golpe, el arco cae sobre el lado derecho de la base). */
export function disparaRatonera(piezas, k) {
  const a = piezas.ratonera.userData.partes.arco;
  const ini = (-32 * Math.PI) / 180;
  a.rotation.z = ini + (-Math.PI - ini) * Math.max(0, Math.min(1, k));
}
