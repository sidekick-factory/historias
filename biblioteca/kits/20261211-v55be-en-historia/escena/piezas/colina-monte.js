import { Pieza, tex, registrar } from '../motor/src/motor.js';

// Perfil de la meseta: cima casi plana, laderas de pendiente casi constante (unos 0,45 m por metro) y pie suave.
// `u` = distancia normalizada al centro (0 centro, 1 pie). Lo comparte el plató para posar cosas en el terreno.
export function perfilColina(u, alto = 5) {
  const t = Math.min(1, Math.max(0, (u - 0.08) / 0.92));
  const s = 3 * t * t - 2 * t * t * t;
  return alto * (1 - (0.5 * t + 0.5 * s));
}

registrar('colina_monte', {
  mundo: 'comun',
  desc: 'Meseta grande de hierba seca (radio 16 en X, fondo 0,75 de eso en Z, alto 5), cima casi plana y laderas de pendiente casi constante. Sin tinta, como el terreno.',
  op: { radio: 16, alto: 5, color: '#bfae52', fondo: 0.75 },
}, (o) => {
  const p = new Pieza('colina_monte', { tinta: 'suelo' });
  const perfil = [];
  const N = 36;
  for (let i = 0; i <= N; i++) { const u = 1 - i / N; perfil.push([Math.max(0.0001, o.radio * u), perfilColina(u, o.alto) - (i === 0 ? 0.03 : 0)]); }
  p.torno({ perfil, lados: 56, escala: [1, 1, o.fondo], textura: tex.hierba({ color: o.color, metros: 5 }), sombra: false, tinta: false });
  return p.fin();
});
