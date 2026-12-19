/* Mi Sistema de Estudio Inteligente: mascota e ilustraciones.
   Se carga con una sola línea al final de la página y se adapta sola:
   - agrega la perrita arriba de la barra lateral,
   - agrega un dibujo distinto a cada una de las 4 tarjetas del Panel Principal,
   - cambia el mensaje según el dominio promedio.
   Si la página no tiene esos elementos, no hace nada. */
(function () {
  if (window.__mascotaCargada) return;
  window.__mascotaCargada = true;

  var CSS = '\
  .m-fb{fill:var(--m-btn,#8E4B56)} .m-fc{fill:var(--m-card,#FFFDF8)} .m-fa{fill:var(--m-acc,#C8D4B7)} .m-sb{stroke:var(--m-btn,#8E4B56)}\
  .mascota-fila{display:flex;align-items:center;gap:12px;margin:0 0 12px}\
  .mascota-caja{width:76px;height:76px;flex:0 0 76px;border-radius:20px;background:rgba(255,255,255,.55);border:1px solid rgba(56,46,45,.14);display:flex;align-items:center;justify-content:center;overflow:hidden}\
  .m-dog{width:64px;height:auto;max-height:70px;animation:mFloat 3.4s ease-in-out infinite}\
  .mascota-msg{font-size:.76rem;line-height:1.3;font-weight:600;margin:0;color:var(--m-text,inherit)}\
  .m-dog .eye{transform-box:fill-box;transform-origin:center;animation:mBlink 5s infinite}\
  .m-dog .spark{transform-box:fill-box;transform-origin:center;animation:mTwinkle 1.8s ease-in-out infinite}\
  .card-title-wrap{display:flex;align-items:center;gap:12px;min-width:0}\
  .card-art{width:50px;height:50px;flex:0 0 50px}\
  .art-arrow{animation:aPoke 2.6s ease-in-out infinite}\
  .art-minute{transform-origin:46px 46px;animation:aSpin 8s linear infinite}\
  .art-leaf-l{transform-origin:32px 31px;animation:aSway 3.2s ease-in-out infinite}\
  .art-leaf-r{transform-origin:32px 24px;animation:aSway 3.6s ease-in-out infinite reverse}\
  .art-orbit{transform-origin:32px 32px;animation:aSpin 12s linear infinite}\
  @keyframes mFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}\
  @keyframes mBlink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}\
  @keyframes mTwinkle{0%,100%{transform:scale(.7);opacity:.6}50%{transform:scale(1.15);opacity:1}}\
  @keyframes aPoke{0%,100%{transform:translate(0,0)}50%{transform:translate(-3px,3px)}}\
  @keyframes aSpin{to{transform:rotate(360deg)}}\
  @keyframes aSway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}\
  @media (prefers-reduced-motion:reduce){.m-dog,.m-dog *,.card-art *{animation:none!important}}';

var ART = {
  objetivo: `<svg class="card-art" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="29" cy="35" r="24" class="m-fc m-sb" stroke-width="3"/>
    <circle cx="29" cy="35" r="16" class="m-fa"/>
    <circle cx="29" cy="35" r="9" class="m-fb"/>
    <circle cx="29" cy="35" r="3.5" fill="#fff"/>
    <g class="art-arrow">
      <line x1="57" y1="7" x2="31" y2="33" stroke="#6B4A3A" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 12 L61 5 L57 15 Z" fill="#E56B6F"/>
      <path d="M46 18 L55 11 L51 21 Z" fill="#F29A9C"/>
    </g>
  </svg>`,
  fechas: `<svg class="card-art" viewBox="0 0 64 64" aria-hidden="true">
    <rect x="6" y="12" width="42" height="40" rx="7" class="m-fc m-sb" stroke-width="3"/>
    <path d="M6 19 a7 7 0 0 1 7 -7 h28 a7 7 0 0 1 7 7 v5 h-42 Z" class="m-fb"/>
    <rect x="14" y="6" width="4.5" height="12" rx="2.2" class="m-fb"/>
    <rect x="35.5" y="6" width="4.5" height="12" rx="2.2" class="m-fb"/>
    <g class="m-sb" style="opacity:.55">
      <circle cx="15" cy="33" r="2.4" class="m-fb"/><circle cx="27" cy="33" r="2.4" class="m-fb"/><circle cx="39" cy="33" r="2.4" class="m-fb"/>
      <circle cx="15" cy="43" r="2.4" class="m-fb"/><circle cx="27" cy="43" r="2.4" class="m-fb"/>
    </g>
    <circle cx="46" cy="46" r="14" class="m-fa m-sb" stroke-width="3"/>
    <line x1="46" y1="46" x2="50.5" y2="48.5" class="m-sb" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="46" y1="46" x2="46" y2="37.5" class="m-sb art-minute" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="46" cy="46" r="2" class="m-fb"/>
  </svg>`,
  avance: `<svg class="card-art" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 40 C32 31 32 24 32 15" stroke="#4D8A4D" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="art-leaf-l"><path d="M32 31 C22 31 15 25 15 17 C25 17 31 22 32 31 Z" fill="#5FA25A"/></g>
    <g class="art-leaf-r"><path d="M32 24 C42 24 49 18 49 10 C39 10 33 15 32 24 Z" fill="#86C27A"/></g>
    <path d="M19 44 H45 L41.5 60 H22.5 Z" class="m-fb"/>
    <rect x="16.5" y="39.5" width="31" height="7" rx="3.5" class="m-fb" style="filter:brightness(1.12)"/>
    <ellipse cx="32" cy="41" rx="12" ry="1.6" fill="#6B4A3A" opacity=".55"/>
  </svg>`,
  repasos: `<svg class="card-art" viewBox="0 0 64 64" aria-hidden="true">
    <g class="art-orbit">
      <path d="M32 6 A26 26 0 0 1 58 32" fill="none" class="m-sb" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 29 L58 38 L64 29 Z" class="m-fb"/>
      <path d="M32 58 A26 26 0 0 1 6 32" fill="none" class="m-sb" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M0 35 L6 26 L12 35 Z" class="m-fb"/>
    </g>
    <circle cx="32" cy="29" r="12" fill="#FFE08A" class="m-sb" stroke-width="2.5"/>
    <path d="M27.5 31 Q32 24 36.5 31" fill="none" stroke="#E0A526" stroke-width="2" stroke-linecap="round"/>
    <rect x="27" y="40" width="10" height="6" rx="2" class="m-fb"/>
  </svg>`
};

  var SPARK = 'M0 -6 L1.7 -1.7 L6 0 L1.7 1.7 L0 6 L-1.7 1.7 L-6 0 L-1.7 -1.7 Z';
  var HEART = 'M0 5 C-8 -1 -5 -7 -1.5 -5.6 C-0.5 -5.2 0 -4 0 -4 C0 -4 0.5 -5.2 1.5 -5.6 C5 -7 8 -1 0 5 Z';
  function dogSVG(level) {
    var extras = level >= 2
      ? '<g transform="translate(8 22)"><path class="spark" d="' + SPARK + '" fill="#F6C453"/></g>' +
        '<g transform="translate(93 30)"><path class="spark" style="animation-delay:.5s" d="' + HEART + '" fill="#F48FB1"/></g>' +
        '<g transform="translate(94 74)"><path class="spark" style="animation-delay:1s" d="' + SPARK + '" fill="#F6C453"/></g>'
      : '';
    return '<svg class="m-dog" viewBox="0 0 100 120" role="img" aria-label="Mascota: perrita poodle marrón">  <g stroke="#3B2418" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">    <path d="M40.0 98.0 A4.9 4.9 0 0 1 37.4 105.7 A4.6 4.6 0 0 1 30.9 109.8 A4.5 4.5 0 0 1 23.5 108.4 A4.8 4.8 0 0 1 18.7 102.1 A4.9 4.9 0 0 1 18.7 93.9 A4.8 4.8 0 0 1 23.5 87.6 A4.5 4.5 0 0 1 30.9 86.2 A4.6 4.6 0 0 1 37.4 90.3 A4.9 4.9 0 0 1 40.0 98.0 Z" fill="#B98156"/>    <path d="M82.0 98.0 A4.9 4.9 0 0 1 79.4 105.7 A4.6 4.6 0 0 1 72.9 109.8 A4.5 4.5 0 0 1 65.5 108.4 A4.8 4.8 0 0 1 60.7 102.1 A4.9 4.9 0 0 1 60.7 93.9 A4.8 4.8 0 0 1 65.5 87.6 A4.5 4.5 0 0 1 72.9 86.2 A4.6 4.6 0 0 1 79.4 90.3 A4.9 4.9 0 0 1 82.0 98.0 Z" fill="#B98156"/>    <path d="M72.0 83.0 A6.3 6.3 0 0 1 69.1 93.0 A6.5 6.5 0 0 1 61.0 100.3 A6.8 6.8 0 0 1 50.0 103.0 A6.8 6.8 0 0 1 39.0 100.3 A6.5 6.5 0 0 1 30.9 93.0 A6.3 6.3 0 0 1 28.0 83.0 A6.3 6.3 0 0 1 30.9 73.0 A6.5 6.5 0 0 1 39.0 65.7 A6.8 6.8 0 0 1 50.0 63.0 A6.8 6.8 0 0 1 61.0 65.7 A6.5 6.5 0 0 1 69.1 73.0 A6.3 6.3 0 0 1 72.0 83.0 Z" fill="#B98156"/>    <path d="M34.0 50.0 A7.2 7.2 0 0 1 31.9 61.4 A5.9 5.9 0 0 1 26.4 69.1 A4.6 4.6 0 0 1 19.1 70.8 A5.1 5.1 0 0 1 12.5 65.9 A6.6 6.6 0 0 1 8.5 55.9 A7.3 7.3 0 0 1 8.5 44.1 A6.6 6.6 0 0 1 12.5 34.1 A5.1 5.1 0 0 1 19.1 29.2 A4.6 4.6 0 0 1 26.4 30.9 A5.9 5.9 0 0 1 31.9 38.6 A7.2 7.2 0 0 1 34.0 50.0 Z" fill="#B98156"/>    <path d="M92.0 50.0 A7.2 7.2 0 0 1 89.9 61.4 A5.9 5.9 0 0 1 84.4 69.1 A4.6 4.6 0 0 1 77.1 70.8 A5.1 5.1 0 0 1 70.5 65.9 A6.6 6.6 0 0 1 66.5 55.9 A7.3 7.3 0 0 1 66.5 44.1 A6.6 6.6 0 0 1 70.5 34.1 A5.1 5.1 0 0 1 77.1 29.2 A4.6 4.6 0 0 1 84.4 30.9 A5.9 5.9 0 0 1 89.9 38.6 A7.2 7.2 0 0 1 92.0 50.0 Z" fill="#B98156"/>  </g>  <path d="M12 58 Q20 70 28 62 Q27 48 20 44 Q12 48 12 58Z" fill="#9C6742" opacity=".7"/>  <path d="M88 58 Q80 70 72 62 Q73 48 80 44 Q88 48 88 58Z" fill="#9C6742" opacity=".7"/>  <path d="M38 74 Q50 84 62 74 Q60 86 50 88 Q40 86 38 74Z" fill="#9C6742" opacity=".55"/>  <g stroke="#3B2418" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">    <rect x="37" y="85" width="10" height="29" rx="5" fill="#B98156"/>    <rect x="53" y="85" width="10" height="29" rx="5" fill="#B98156"/>    <path d="M40.5 109 L40.5 113 M44 109 L44 113 M56 109 L56 113 M59.5 109 L59.5 113" fill="none" stroke-width="1.8"/>    <path d="M22 108 Q26 114 34 111 M78 108 Q74 114 66 111" fill="none" stroke-width="2"/>  </g>  <g stroke="#3B2418" stroke-width="2.4" stroke-linejoin="round">    <path d="M80.0 38.0 A6.0 6.0 0 0 1 78.0 47.4 A6.2 6.2 0 0 1 72.2 55.5 A6.5 6.5 0 0 1 63.4 61.3 A6.8 6.8 0 0 1 52.8 63.9 A6.8 6.8 0 0 1 41.8 63.0 A6.7 6.7 0 0 1 31.9 58.7 A6.4 6.4 0 0 1 24.5 51.7 A6.1 6.1 0 0 1 20.5 42.8 A5.9 5.9 0 0 1 20.5 33.2 A6.1 6.1 0 0 1 24.5 24.3 A6.4 6.4 0 0 1 31.9 17.3 A6.7 6.7 0 0 1 41.8 13.0 A6.8 6.8 0 0 1 52.8 12.1 A6.8 6.8 0 0 1 63.4 14.7 A6.5 6.5 0 0 1 72.2 20.5 A6.2 6.2 0 0 1 78.0 28.6 A6.0 6.0 0 0 1 80.0 38.0 Z" fill="#B98156"/>  </g>  <path d="M26 36 Q34 28 42 34 Q36 44 26 46Z" fill="#9C6742" opacity=".45"/>  <path d="M74 36 Q66 28 58 34 Q64 44 74 46Z" fill="#9C6742" opacity=".45"/>  <ellipse cx="50" cy="50" rx="17" ry="13" fill="#EBD2B4"/>  <g class="eye"><ellipse cx="38" cy="40" rx="4.4" ry="5" fill="#3B2418"/><circle cx="39.6" cy="38" r="1.7" fill="#fff"/></g>  <g class="eye"><ellipse cx="62" cy="40" rx="4.4" ry="5" fill="#3B2418"/><circle cx="63.6" cy="38" r="1.7" fill="#fff"/></g>  <circle cx="30" cy="49" r="4.2" fill="#F4A6A6" opacity=".6"/><circle cx="70" cy="49" r="4.2" fill="#F4A6A6" opacity=".6"/>  <path d="M45 46.5 Q50 44 55 46.5 Q55 51.5 50 53.6 Q45 51.5 45 46.5Z" fill="#3B2418"/>  <path d="M50 53.6 L50 56.5 M43.5 56.5 Q47 61 50 56.5 Q53 61 56.5 56.5" fill="none" stroke="#3B2418" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>  <g transform="translate(70 12) rotate(16)" stroke="#3B2418" stroke-width="1.8" stroke-linejoin="round">    <path d="M0 0 L-13 -8 Q-16 0 -13 8 Z" fill="#F48FB1"/><path d="M0 0 L13 -8 Q16 0 13 8 Z" fill="#F48FB1"/><circle r="3.8" fill="#EC6A98"/>  </g>' + extras + '</svg>';
  }

  var ART_ = null;
  var MSG = ['¡Vamos de a poco, vos podés!', '¡Vas muy bien, seguí así!', '¡Lo estás dominando! Qué orgullo.'];
  var nivel = -1;

  function pick(names) {
    var cs = getComputedStyle(document.documentElement);
    for (var i = 0; i < names.length; i++) { var v = cs.getPropertyValue(names[i]).trim(); if (v) return v; }
    return '';
  }
  function setVar(name, value) { if (value) document.documentElement.style.setProperty(name, value); }
  function setVars() {
    setVar('--m-btn', pick(['--btn', '--primary', '--color-btn', '--accent-strong']));
    setVar('--m-card', pick(['--card', '--card-bg', '--surface']));
    setVar('--m-acc', pick(['--accent', '--accent-soft', '--sage']));
    setVar('--m-text', pick(['--sidebar-text', '--text-sidebar']));
  }

  function promedio() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf('Dominio real autoevaluado') !== -1 && n.parentElement && n.parentElement.parentElement) {
        var t = n.parentElement.parentElement.textContent || '';
        var i = t.indexOf('Dominio real autoevaluado');
        var m = t.slice(i + 25, i + 90).match(/(\d{1,3})\s*%/);
        if (m) return Math.min(100, parseInt(m[1], 10));
      }
    }
    return null;
  }

  function actualizar() {
    var caja = document.getElementById('mascotaCaja'), msg = document.getElementById('mascotaMsg');
    if (!caja || !msg) return;
    var p = promedio();
    var lvl = p === null ? Math.max(nivel, 0) : (p >= 80 ? 2 : (p >= 50 ? 1 : 0));
    if (lvl === nivel) return;
    nivel = lvl;
    caja.innerHTML = dogSVG(lvl);
    msg.textContent = MSG[lvl];
  }

  function ponerMascota() {
    if (document.getElementById('mascotBox')) return;           // la página ya trae su propia mascota
    if (document.getElementById('mascotaCaja')) { actualizar(); return; }
    var cont = document.querySelector('.brand') || document.querySelector('aside') || document.querySelector('[class*="sidebar"]');
    if (!cont) return;
    var fila = document.createElement('div');
    fila.className = 'mascota-fila';
    fila.innerHTML = '<div class="mascota-caja" id="mascotaCaja"></div><p class="mascota-msg" id="mascotaMsg"></p>';
    cont.insertBefore(fila, cont.firstChild);
    nivel = -1;
    actualizar();
  }

  var TARJETAS = [['mi objetivo de hoy', 'objetivo'], ['fechas de examen', 'fechas'], ['avance de la materia', 'avance'], ['repasos espaciados', 'repasos']];
  function ponerIconos() {
    var hs = document.querySelectorAll('h1,h2,h3,h4,h5,.card-title');
    for (var i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.closest('nav,aside,[class*="sidebar"]')) continue;
      if (h.parentElement && h.parentElement.classList.contains('card-title-wrap')) continue;
      var t = (h.textContent || '').trim();
      if (!/^[1-4][.)]\s/.test(t) || t.length > 60) continue;
      var low = t.toLowerCase();
      for (var k = 0; k < TARJETAS.length; k++) {
        if (low.indexOf(TARJETAS[k][0]) !== -1) {
          var wrap = document.createElement('div');
          wrap.className = 'card-title-wrap';
          h.parentNode.insertBefore(wrap, h);
          wrap.insertAdjacentHTML('afterbegin', ART[TARJETAS[k][1]]);
          wrap.appendChild(h);
          break;
        }
      }
    }
  }

  var pendiente = false;
  var obs = new MutationObserver(function () {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(function () {
      pendiente = false;
      obs.disconnect();
      try { todo(); } catch (e) {}
      obs.observe(document.body, { childList: true, subtree: true });
    });
  });
  function todo() { setVars(); ponerMascota(); ponerIconos(); }
  function iniciar() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    try { todo(); } catch (e) {}
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
