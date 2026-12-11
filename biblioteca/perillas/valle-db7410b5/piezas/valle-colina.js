import { Pieza, registrar, tex } from '../motor/src/motor.js';

// Colina grande cuya cima asoma sobre la niebla: igual que la `colina` del kit, pero su niebla depende de la ALTURA
// (todo lo que está por debajo de `bruma` m es niebla pura; por encima de `cima` m, color de hierba seca), no de la distancia.
// Así se ve la cumbre dorada desde el suelo del valle aunque esté a 30 m de la cámara.
registrar('valle_colina', {
  mundo: 'naturaleza',
  desc: 'Colina grande de hierba seca cuya cima asoma sobre la niebla (la niebla se mide en altura: `bruma` m abajo, `cima` m arriba). Sin tinta.',
  op: { radio: 16, alto: 5, color: '#c9b457', fondo: 1, bruma: 1.6, cima: 4.4 },
}, (o) => {
  const p = new Pieza('valle_colina', { tinta: 'suelo' });
  p.esfera({ radio: o.radio, en: [0, -0.02, 0], escala: [1, o.alto / o.radio, o.fondo], media: true, lados: 32, textura: tex.hierba({ color: o.color }), sombra: false, tinta: false });
  const g = p.fin();
  g.traverse((m) => {
    if (!m.isMesh) return;
    const orig = m.material, mat = orig.clone();
    mat.fog = true;
    mat.onBeforeCompile = (sh) => {
      if (orig.onBeforeCompile) orig.onBeforeCompile(sh);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vAltoMundo;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvAltoMundo = ( modelMatrix * vec4( transformed, 1.0 ) ).y;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vAltoMundo;')
        .replace('#include <fog_fragment>', `
          #ifdef USE_FOG
            float fogAlto = 1.0 - smoothstep( ${o.bruma.toFixed(2)}, ${o.cima.toFixed(2)}, vAltoMundo );
            gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, clamp( max( fogAlto, 0.0 ), 0.0, 1.0 ) );
          #endif`);
    };
    mat.customProgramCacheKey = () => `valle-colina-${o.bruma}-${o.cima}`;
    m.material = mat;
  });
  return g;
});
