// El reparto (planos.md § El reparto). La protagonista es la única de fucsia.
const juez = { cuerpo: 'tunica', ropa: { color: '#c0392b', color2: '#f6f3ea', patron: 'banda' }, sombrero: 'birrete', barba: 'corta', colorBarba: '#eeeae2' };
const abogado = { cuerpo: 'tunica', ropa: { color: '#2b2b3a', color2: '#f6f3ea', patron: 'banda' }, sombrero: 'bonete' };
export default {
  ella: { cuerpo: 'tunica', ropa: { color: '#e0338f', color2: '#f6c32c', patron: 'banda' }, pelo: 'mono', colorPelo: '#3a2418', pestanas: true },
  banquero: { cuerpo: 'tubo', ropa: { color: '#3d5fa8', patron: 'traje', corbata: '#d42a2a' }, sombrero: 'chistera', bigote: 'grande', colorBarba: '#4a3020', gafas: 'redondas' },
  sobrino1: { cuerpo: 'tubo', ropa: { color: '#e07b24', color2: '#f6eedb', patron: 'chaleco' }, sombrero: 'sombrero', bigote: 'grande', colorBarba: '#5a3a22' },
  sobrino2: { cuerpo: 'tubo', ropa: { color: '#2e9e5b', color2: '#f6eedb', patron: 'chaleco' }, sombrero: 'sombrero', bigote: 'fino', colorBarba: '#5a3a22' },
  juez, juez1: juez, juez2: juez, juez3: juez,
  abogado1: abogado, abogado2: abogado,
  cerrajero: { cuerpo: 'tubo', ropa: { color: '#8a5a33', color2: '#4f7fd9', patron: 'peto' }, sombrero: 'gorra' },
  primero: { cuerpo: 'tubo', ropa: { color: '#8f9aa8', patron: 'traje', corbata: '#2b3558' }, sombrero: 'chistera', bigote: 'fino' },
  segundo: { cuerpo: 'tubo', ropa: { color: '#8a5a33', patron: 'traje', corbata: '#f2c230' }, sombrero: 'boina', barba: 'corta' },
  nino1: { cuerpo: 'tubo', altura: 1.2, ropa: { color: '#3d7fd9' }, pelo: 'corto', colorPelo: '#4a3020' },
  nino2: { cuerpo: 'tubo', altura: 1.2, ropa: { color: '#f2c230' }, pelo: 'coleta', colorPelo: '#8a4b2a' },
};
