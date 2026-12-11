// ACTO 4 (planos 15–20, p135–p188): la pregunta y el mecanismo. En la puerta de un club, el móvil gigante es el teléfono
// y el portero es el sistema que se fía de la lista.
import { T, suave, pulso, entre, rampa } from '../ayudas.js';
import '../piezas/club-dedo.js';

export default [
  // 15 · «Wait, how can a phone listen before you answer?» — Grant y Mom ante el móvil gigante; la cámara baja a él.
  {
    plato: 'club', de: 'p135', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: [-2.0, 0.9, 1.0], alto: 4.6, altura: 4, focal: 28, apunta: 0, desplaza: [0, 0.12], empuje: 0.04 },
      { t: 'p141', a: 'movil_gigante', alto: 4.2, altura: 0, lado: 0, focal: 30, apunta: 0.45, mov: 'suave', dur: 1.2, empuje: 0.04 },
    ],
    actores: {
      grant: { en: 'grant', mira: 'der', pose: 'abajo', expresion: 'pensativo', habla: false,
        acciones: [{ t: 'p139', pose: 'pensar' }, { t: 'p141', miraA: 'mom', expresion: 'sorpresa' }] },
      mom: { en: 'mom', mira: 'der', pose: 'cruzados', expresion: 'sospecha',
        acciones: [{ t: 'p140', expresion: 'serio' }, { t: 'p142', mira: 'der', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'grant', t: 'p137' },
      { tipo: 'interrogacion', sobre: 'mom', t: 'p139+0.15', escala: 0.8 },
    ],
  },

  // 16 · «You see, adding someone to a call» — primer plano de la pantalla CALLING…; el botón «+ ADD» se pulsa en p148.
  {
    plato: 'club', de: 'p144', luz: 'noche', transicion: 'corte',
    camara: [
      { a: [-1.0, 0.75, 0.3], alto: 2.0, apunta: 0, focal: 40, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: 'boton_add', t: 'p148+0.1', dur: 0.8, desplaza: [0, 0, 0.25], escala: 1.0 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      if (!piezas.dedo) { const d = plato.pon(['club_dedo', { id: 'dedo' }]); plato.reposo(d, { visible: false }); }
      const dd = piezas.dedo;
      const bajada = suave(t, 'p145+0.2', 'p148-0.02'), subida = suave(t, 'p148+0.15', 'p149+0.2');
      const h = 1.1 * (1 - bajada) + 0.7 * subida;
      dd.visible = t >= T('p145+0.2') && t < T('p149+0.25');
      dd.position.set(-1.0, 0.62 + h, 0.5);
      dd.rotation.set(0.25, 0, 0); dd.scale.setScalar(0.6);
      const m = piezas.movil_gigante.userData.partes;
      // el botón se hunde (se encoge) como si lo pulsaran en p148 y vuelve; antes, un latido de invitación
      const hund = pulso(t, 'p148-0.05', 'p148+0.35');
      const espera = entre(t, 'p144', 'p148-0.05') ? 0.04 * Math.sin(t * 9) : 0;
      m.boton_add.scale.setScalar(1 - 0.22 * hund + espera);
      // «CALLING…» respira
      m.cara_calling.scale.setScalar(1 + 0.008 * Math.sin(t * 6));
    },
  },

  // 17 · «tricked the phone into thinking a group call was already running» — GROUP CALL, ráfaga atrás, bombilla.
  {
    plato: 'club', de: 'p151', luz: 'noche', transicion: 'corte',
    camara: [
      { a: [-1.0, 0.85, 0.3], alto: 1.9, apunta: 0, focal: 40, empuje: 0.05 },
      { t: 'p153', a: [-1.0, 1.3, 0.4], alto: 4.0, apunta: 0, focal: 35, dur: 0.35, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'destello', en: 'pantalla', t: 'p153', dur: 0.3, desplaza: [0, 0, 0.3], escala: 0.5 },
      { tipo: 'bombilla', en: [-1.0, 1.95, 0.5], t: 'p154', dur: 1.2, escala: 1.3 },
      { tipo: 'brillos', en: [-1.0, 1.0, 0.45], t: 'p156', dur: 1.0, escala: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      const m = piezas.movil_gigante.userData.partes;
      const grupo = t >= (T('p153'));
      m.cara_calling.visible = !grupo;
      m.cara_group.visible = grupo;
      m.boton_add.visible = !grupo;
      // el móvil «se lo cree»: un pequeño bote al cambiar la pantalla y una vibración al acabar
      const bote = pulso(t, 'p153', 'p153+0.4');
      piezas.movil_gigante.scale.setScalar(1 + 0.04 * bote);
      if (grupo) m.cara_group.scale.setScalar(1 + 0.01 * Math.sin(t * 10));
    },
  },

  // 18 · «So it opened the microphone,» — el micro se enciende (piloto rojo) sobre el móvil; ondas en p165.
  {
    plato: 'club', de: 'p162', luz: 'noche', transicion: 'corte',
    camara: [
      { a: [-1.0, 2.45, 0.2], alto: 2.5, apunta: 0, focal: 40, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'destello', en: [-1.0, 2.55, 0.5], t: 'p162+0.15', dur: 0.3, escala: 0.6, color: '#ff5a5a' },
      { tipo: 'onda', en: [-1.0, 2.55, 0.6], t: 'p165', dur: 1.0, escala: 0.9, color: '#ff6a6a' },
      { tipo: 'onda', en: [-1.0, 2.55, 0.6], t: 'p165+0.35', dur: 1.0, escala: 0.9, color: '#ff6a6a' },
    ],
    alFotograma(_, { t, piezas }) {
      const mic = piezas.micro;
      mic.visible = true;
      const m = piezas.movil_gigante.userData.partes;
      m.cara_calling.visible = false; m.cara_group.visible = false; m.boton_add.visible = false;
      const piloto = mic.userData.partes.piloto;
      if (piloto) piloto.visible = t >= T('p162+0.12') && (t > T('p163+0.5') || Math.floor(t * 12) % 2 === 0);
      // el micro «sube» al encenderse
      const k = suave(t, 'p162', 'p162+0.25');
      mic.scale.setScalar(0.9 + 0.1 * k);
    },
  },

  // 19 · «like a bouncer who waves you in because your name is on the guest list» — el portero levanta la cuerda, pasa el
  // intruso; ráfaga a la lista en p174; brillos sobre «ME» en p178.
  {
    plato: 'club', de: 'p167', luz: 'noche', transicion: 'corte',
    camara: [
      { a: [1.95, 1.05, -0.9], alto: 4.4, altura: 8, lado: -4, focal: 35, apunta: 0, empuje: 0.03 },
      { t: 'p174', a: 'lista', alto: 1.6, altura: 24, lado: -12, focal: 38, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      bouncer: { en: [2.0, 0, -1.2], mira: 'izq', pose: 'cruzados', expresion: 'serio',
        acciones: [{ t: 'p170', pose: 'abrir', expresion: 'pillo' }, { t: 'p179', pose: 'cruzados', expresion: 'serio' }] },
      intruso: { en: [0.25, 0, 0.1], mira: 'der', pose: 'alto', expresion: 'pillo',
        acciones: [
          { t: 'p169', anda: [0.5, 0, -0.1], dur: 1.1 },
          { t: 'p172', anda: [0.4, 0, -1.9], dur: 1.5, mira: 'izq' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', en: 'lista', t: 'p178', dur: 1.0, desplaza: [-0.02, -0.17, 0.2], escala: 1.0 },
    ],
    alFotograma(_, { t, piezas }) {
      // la cuerda: el portero la levanta en p171 y la deja caer al acabar de pasar
      const sube = suave(t, 'p170+0.2', 'p171+0.4') - suave(t, 'p178', 'p179+0.3');
      piezas.cuerda.userData.partes.soga.rotation.z = 0.55 * sube;
      // la lista se mueve un poco al hablar de ella
      piezas.lista.userData.partes.tablero.rotation.x += 0.03 * pulso(t, 'p173', 'p175');
    },
  },

  // 20 · «And nobody checked who wrote the list.» — el portero se encoge de hombros mirando la lista; el intruso guiña.
  {
    plato: 'club', de: 'p182', luz: 'noche', transicion: 'corte',
    camara: [
      { a: [1.25, 0.9, -1.5], alto: 4.9, altura: 16, focal: 35, apunta: 0, lado: -8, empuje: 0.04 },
    ],
    actores: {
      bouncer: { en: [2.0, 0, -1.2], mira: 'izq', pose: 'encoger', expresion: 'neutro',
        acciones: [{ t: 'p185', expresion: 'sospecha' }] },
      intruso: { en: [0.4, 0, -1.9], mira: 'izq', pose: 'alto', expresion: 'pillo',
        acciones: [{ t: 'p184', expresion: 'guino' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'bouncer', t: 'p186' },
      { tipo: 'brillos', en: 'lista', t: 'p183', dur: 0.8, desplaza: [-0.02, -0.17, 0.2], escala: 0.8 },
    ],
  },
];
