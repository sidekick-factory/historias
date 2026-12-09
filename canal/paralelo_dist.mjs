// Dibujo en paralelo (9-dic-2026): usa el render distribuido oficial de HyperFrames (@hyperframes/producer/distributed).
//   node paralelo_dist.mjs plan <escena> <plandir> <pedazos>        -> imprime JSON {chunkCount,totalFrames,planHash}
//   node paralelo_dist.mjs pedazo <plandir> <indice> <salida.mp4>  -> dibuja SOLO ese pedazo (cuadros exactos por tiempo)
//   node paralelo_dist.mjs pegar <plandir> <salida.mp4> <p0> <p1>...  -> une los pedazos sin recodificar la imagen
// Cada cuadro se calcula por su tiempo absoluto (frame/fps): el cuadro 300 sale igual lo dibuje la maquina 1 o la 5.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { plan, renderChunk, assemble, resolvePlanAudioPath } from '@hyperframes/producer/distributed';
const [orden, ...a] = process.argv.slice(2);
function medidas(escena) {
  const h = readFileSync(join(escena, 'index.html'), 'utf8');
  const num = (k, d) => { const m = h.match(new RegExp(`data-${k}="(\\d+)"`)); return m ? Number(m[1]) : d; };
  return { width: num('width', 1080), height: num('height', 1920), fps: [24, 30, 60].includes(num('fps', 30)) ? num('fps', 30) : 30 };
}
if (orden === 'plan') {
  const [escena, planDir, n] = a;
  const m = medidas(escena);
  // misma calidad que el render de siempre («looks» = standard con CRF 16)
  const p = await plan(escena, { ...m, format: 'mp4', quality: 'standard', crf: 16, maxParallelChunks: Number(n), runtimeCap: 'none' }, planDir);
  console.log(JSON.stringify({ chunkCount: p.chunkCount, planHash: p.planHash, planDir: p.planDir || planDir }));
} else if (orden === 'pedazo') {
  const [planDir, i, salida] = a;
  const r = await renderChunk(planDir, Number(i), salida);
  console.log(JSON.stringify({ salida: r.outputPath, cuadros: r.framesEncoded, ms: r.durationMs, modo: r.captureMode, workers: r.workers }));
} else if (orden === 'pegar') {
  const [planDir, salida, ...pedazos] = a;
  const r = await assemble(planDir, pedazos, resolvePlanAudioPath(planDir), salida);
  console.log(JSON.stringify({ salida: r.outputPath, cuadros: r.framesEncoded, bytes: r.fileSize, ms: r.durationMs }));
} else {
  console.error('orden: plan | pedazo | pegar'); process.exit(2);
}
