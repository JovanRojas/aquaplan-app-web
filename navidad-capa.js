/*
 * CAPA NAVIDEÑA — AQUAPLAN MX (app.aquaplan.mx)
 * ------------------------------------------------------------------
 * Archivo aparte que SOLO dibuja adornos encima de la app publicada.
 * No cambia el código de la app (los bundles de /_expo quedan igual).
 *
 * CÓMO APAGARLA (cualquiera de las dos):
 *   1) Cambiar TEMA_NAVIDAD a false aquí abajo y volver a subir este archivo.
 *   2) Quitar de index.html la línea:
 *        <script src="/navidad-capa.js" defer></script>
 *
 * Archivos de la capa: /navidad-capa.js y /navidad-capa-icono.png
 * Ojo: si se vuelve a publicar la app completa, revisar que index.html
 * siga trayendo la línea del script (la publicación nueva podría quitarla).
 */
(function () {
  'use strict';

  var TEMA_NAVIDAD = true; // <- en false no dibuja nada

  if (!TEMA_NAVIDAD) return;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__navidadCapa) return;
  window.__navidadCapa = true;

  var ICONO = '/navidad-capa-icono.png';
  var NS = 'http://www.w3.org/2000/svg';
  var FOCOS = ['#ff3b30', '#ffd60a', '#3ec6ff', '#7cdb4a', '#ff9f0a'];
  var VERDE = '#1f7a38', VERDE_MEDIO = '#2f9a4b', VERDE_CLARO = '#67c86e';
  var ROJO = '#e0232c', ROJO_TEXTO = '#d01224';

  var NIEVE = {
    mucha: [[3, 8, 15, .95, 8], [12, 36, 6, .7, 0], [20, 12, 9, .55, 20], [31, 6, 12, .8, -12], [40, 30, 7, .5, 0], [48, 10, 16, .9, 16], [57, 26, 6, .6, 0], [64, 8, 11, .75, -8], [73, 22, 18, .92, 14], [82, 8, 8, .65, 0], [93, 82, 13, .85, -18], [96, 10, 6, .55, 0], [7, 62, 10, .7, 22], [26, 72, 7, .45, 0], [68, 68, 12, .6, -10], [88, 74, 8, .5, 12], [46, 58, 5, .4, 0]],
    poca: [[5, 16, 12, .85, 10], [18, 58, 7, .5, 0], [62, 12, 14, .8, -8], [78, 42, 8, .55, 16], [90, 14, 10, .7, 0], [40, 70, 6, .4, 0]]
  };

  // ---------- estilos (style-src permite 'unsafe-inline') ----------
  var CSS = [
    '.nvd{pointer-events:none!important;user-select:none;-webkit-user-select:none;box-sizing:border-box}',
    '.nvd *{pointer-events:none!important}',
    '.nvd-nieve{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;z-index:0}',
    '.nvd-copo{position:absolute;display:block}',
    '.nvd-abs{position:absolute;z-index:6}',
    '.nvd-gorro{position:absolute;z-index:7}',
    '.nvd-pastilla{display:inline-flex;flex-direction:row;align-items:center;gap:4px;background:#fff;border:1.5px solid ' + ROJO + ';border-radius:999px;white-space:nowrap;font-family:Outfit_700Bold,Outfit,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-weight:700;color:' + ROJO_TEXTO + ';letter-spacing:.1px;line-height:1}',
    '.nvd-pastilla.g{height:32px;padding:0 11px 0 6px;font-size:13.5px}',
    '.nvd-pastilla.c{height:28px;padding:0 9px 0 6px;font-size:12px}',
    '.nvd-fila{position:absolute;left:16px;right:16px;display:flex;flex-direction:row;align-items:center;justify-content:space-between;z-index:6}',
    '.nvd-icono{position:relative;width:30px;height:30px;flex:0 0 auto}',
    '.nvd-icono img{width:30px;height:30px;border-radius:8px;display:block}',
    '.nvd-guirnalda{position:absolute;left:0;z-index:8;overflow:visible}'
  ].join('\n');

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

  // ---------- dibujos (mismos trazos que Navidad.tsx) ----------
  function svgCopo(t, giro) {
    if (t <= 7) return '<svg width="' + t + '" height="' + t + '"><circle cx="' + t / 2 + '" cy="' + t / 2 + '" r="' + t / 2 + '" fill="#fff"/></svg>';
    return '<svg width="' + t + '" height="' + t + '" viewBox="0 0 24 24"><g transform="rotate(' + giro + ' 12 12)" stroke="#fff" stroke-width="1.7" stroke-linecap="round" fill="none">' +
      '<path d="M12 1.2v21.6"/><path d="M2.6 6.6 21.4 17.4"/><path d="M2.6 17.4 21.4 6.6"/><path d="M12 5.2 10 2.6M12 5.2 14 2.6"/><path d="M12 18.8 10 21.4M12 18.8 14 21.4"/>' +
      '<path d="M6.4 8.6 4.2 6.4M6.4 8.6 5.2 10.8"/><path d="M17.6 15.4 19.8 17.6M17.6 15.4 18.8 13.2"/><path d="M6.4 15.4 4.2 17.6M6.4 15.4 5.2 13.2"/><path d="M17.6 8.6 19.8 6.4M17.6 8.6 18.8 10.8"/>' +
      '<circle cx="12" cy="12" r="1.35" fill="#fff" stroke="none"/></g></svg>';
  }
  var gid = 0;
  function svgGorro(w, h) {
    var id = 'nvdGorro' + (++gid);
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 100 78"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a5a"/><stop offset=".45" stop-color="#e0232c"/><stop offset="1" stop-color="#b1121c"/></linearGradient></defs>' +
      '<circle cx="16" cy="22" r="11" fill="#fff"/><circle cx="13" cy="19" r="4" fill="#eef2f5"/>' +
      '<path d="M24 26c8-16 30-22 48-12 12 7 16 22 8 32l-40 8c-10-2-14-14-16-28z" fill="url(#' + id + ')"/>' +
      '<path d="M28 24c8-10 24-12 38-4-10-4-24 0-32 10-2 3-4 1-6-6z" fill="#fff" opacity=".28"/>' +
      '<path d="M18 48c6-8 52-12 66-2 4 5-6 16-36 17C24 64 12 56 18 48z" fill="#fff"/>' +
      '<circle cx="26" cy="50" r="4.5" fill="#fff"/><circle cx="42" cy="55" r="5" fill="#fff"/><circle cx="58" cy="56" r="4.5" fill="#fff"/><circle cx="74" cy="50" r="4.5" fill="#fff"/></svg>';
  }
  function svgAcebo(t) {
    return '<svg width="' + t + '" height="' + t + '" viewBox="0 0 22 20">' +
      '<path d="M11 3.2C8.2 5.4 5.2 4.2 3.2 7.4c2 .6 3.4 3.2 4.6 5.2C6.6 9.6 8.6 6.2 11 5.2 9.4 6.8 8.4 9.6 8.2 12.2 9.6 9.2 11 6 11 3.2z" fill="#146b30"/>' +
      '<path d="M11 3.2C13.8 5.4 16.8 4.2 18.8 7.4c-2 .6-3.4 3.2-4.6 5.2 1.2-3 3.2-6.4 4.6-7.4C17.4 6.8 16.4 9.6 16.2 12.2 14.4 9.2 13 6 11 3.2z" fill="#1f8a3e"/>' +
      '<path d="M11 4.2c-1.2 2-2.2 4.2-2.4 6.4 1.2-1.6 2.4-2.6 2.4-4.2 0 1.6 1.2 2.6 2.4 4.2C13.2 8.4 12.2 6.2 11 4.2z" fill="' + VERDE_CLARO + '" opacity=".9"/>' +
      '<circle cx="8.1" cy="13.6" r="2.15" fill="#c41622"/><circle cx="13.9" cy="13.6" r="2.15" fill="#e0232c"/><circle cx="11" cy="11.5" r="2.35" fill="#ff3b3b"/><circle cx="10.2" cy="10.7" r=".7" fill="#ffe4e6"/></svg>';
  }
  var ALTO_G = 84;
  function yGuia(w, x) { return 18 + Math.sin((w <= 0 ? 0 : x / w) * Math.PI) * 8; }
  function svgGuirnalda(w) {
    var n = Math.max(18, Math.round(w / 16)), puffs = [], s = '', i, c;
    for (c = 0; c < 2; c++) {
      var pasos = c === 0 ? n : n + 1;
      for (i = 0; i < pasos; i++) {
        var x = c === 0 ? ((i + .5) / n) * w : (i / n) * w;
        puffs.push({ x: x, y: yGuia(w, x) + (c === 0 ? 4 : -2), s: (c === 0 ? 15 : 12) + (i % 3), c: c });
      }
    }
    puffs.forEach(function (p) { if (p.c === 0) s += '<ellipse cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" rx="' + p.s + '" ry="' + (p.s * .72).toFixed(1) + '" fill="#145c28"/>'; });
    puffs.forEach(function (p) {
      s += '<ellipse cx="' + (p.x - p.s * .28).toFixed(1) + '" cy="' + (p.y - 1).toFixed(1) + '" rx="' + (p.s * .72).toFixed(1) + '" ry="' + (p.s * .5).toFixed(1) + '" fill="' + (p.c === 0 ? VERDE : VERDE_MEDIO) + '"/>' +
        '<ellipse cx="' + (p.x + p.s * .22).toFixed(1) + '" cy="' + (p.y + 2).toFixed(1) + '" rx="' + (p.s * .58).toFixed(1) + '" ry="' + (p.s * .42).toFixed(1) + '" fill="' + (p.c === 0 ? VERDE_MEDIO : '#3cb85c') + '"/>' +
        '<ellipse cx="' + p.x.toFixed(1) + '" cy="' + (p.y - p.s * .22).toFixed(1) + '" rx="' + (p.s * .34).toFixed(1) + '" ry="' + (p.s * .22).toFixed(1) + '" fill="' + VERDE_CLARO + '" opacity=".8"/>';
    });
    puffs.forEach(function (p, k) { if (k % 5 === 2) s += '<circle cx="' + p.x.toFixed(1) + '" cy="' + (p.y + p.s * .45).toFixed(1) + '" r="3.1" fill="#e0232c"/>'; });
    var cable = '';
    for (i = 0; i <= 24; i++) { var cx = (i / 24) * w; cable += (i ? 'L' : 'M') + cx.toFixed(1) + ' ' + yGuia(w, cx).toFixed(1); }
    s += '<path d="' + cable + '" stroke="#5a3a18" stroke-width="1.4" fill="none"/>';
    var nf = Math.max(8, Math.round(w / 28));
    for (i = 0; i < nf; i++) {
      var fx = ((i + .5) / nf) * w;
      if (Math.abs(fx - w / 2) < 32) continue;
      var fy = yGuia(w, fx) + 2;
      s += '<path d="M' + (fx - 1.4).toFixed(1) + ' ' + (fy - 7).toFixed(1) + ' h2.8 v3.2 h-2.8 z" fill="#5a3a18"/><circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="4.3" fill="' + FOCOS[i % FOCOS.length] + '"/><circle cx="' + (fx - 1.2).toFixed(1) + '" cy="' + (fy - 1.3).toFixed(1) + '" r="1.35" fill="#fff" opacity=".75"/>';
    }
    s += '<g transform="translate(' + (w / 2 - 46 * .82).toFixed(1) + ',7) scale(.82)">' +
      '<path d="M46 28C44 14 16 4 6 20 1 30 8 46 26 43 36 41 43 34 46 28z" fill="#c41622"/><path d="M46 28C44 18 24 12 14 24 10 31 16 40 30 37 38 35 44 32 46 28z" fill="#ff5a62" opacity=".55"/>' +
      '<path d="M46 28C48 14 76 4 86 20 91 30 84 46 66 43 56 41 49 34 46 28z" fill="#d01224"/><path d="M46 28C48 18 68 12 78 24 82 31 76 40 62 37 54 35 48 32 46 28z" fill="#ff6b72" opacity=".4"/>' +
      '<path d="M42 32 22 76 34 64 44 78z" fill="#b1121c"/><path d="M50 32 70 76 58 64 48 78z" fill="#e0232c"/><ellipse cx="46" cy="31" rx="8" ry="7" fill="#9d1018"/><ellipse cx="45" cy="29" rx="3.2" ry="2.4" fill="#ff8d92"/></g>';
    return '<svg width="' + w + '" height="' + ALTO_G + '" viewBox="0 0 ' + w + ' ' + ALTO_G + '">' + s + '</svg>';
  }

  // ---------- piezas ----------
  function capaNieve(nivel) {
    var d = el('div', 'nvd nvd-nieve'); d.setAttribute('aria-hidden', 'true'); d.setAttribute('data-nvd', 'nieve');
    NIEVE[nivel].forEach(function (c) {
      var k = el('span', 'nvd-copo', svgCopo(c[2], c[4]));
      k.style.left = c[0] + '%'; k.style.top = c[1] + '%'; k.style.opacity = c[3];
      d.appendChild(k);
    });
    return d;
  }
  function pastilla(grande) {
    var p = el('div', 'nvd nvd-pastilla ' + (grande ? 'g' : 'c'));
    p.setAttribute('aria-hidden', 'true');
    p.innerHTML = svgAcebo(grande ? 18 : 16) + '<span class="nvd-txt"></span>';
    return p;
  }
  function iconoConGorro() {
    var d = el('div', 'nvd nvd-icono');
    d.innerHTML = '<img alt="" src="' + ICONO + '">';
    var g = el('div', 'nvd-gorro', svgGorro(35, 25)); // gorro chico: 1.15x, 0.84x de 30
    g.style.left = '-7px'; g.style.top = '-13px';
    d.appendChild(g);
    return d;
  }
  function filaChica() {
    var f = el('div', 'nvd nvd-fila'); f.setAttribute('aria-hidden', 'true');
    f.appendChild(iconoConGorro());
    f.appendChild(pastilla(false));
    return f;
  }

  // ---------- utilidades ----------
  function visible(e) {
    if (!e || !e.isConnected) return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > -50 && r.top < (window.innerHeight || 900) && e.getClientRects().length > 0;
  }
  function conGradiente(e) { return e && getComputedStyle(e).backgroundImage.indexOf('gradient') >= 0; }
  function subirHasta(e, cond, max) { for (var i = 0; e && i < (max || 8); i++) { if (cond(e)) return e; e = e.parentElement; } return null; }
  function hijo(cont, tipo) { for (var i = 0; i < cont.children.length; i++) if (cont.children[i].getAttribute('data-nvd') === tipo) return cont.children[i]; return null; }

  // Reglas de "empuje" propias (padding/margen) por elemento marcado; no tocan el estilo de la app.
  var reglas = {}, estiloReglas = null, nId = 0;
  function empujar(e, prop, extra) {
    if (!e.getAttribute('data-nvd-id')) e.setAttribute('data-nvd-id', String(++nId));
    var id = e.getAttribute('data-nvd-id'), key = id + prop;
    if (!(key in reglas)) {
      var base = parseFloat(getComputedStyle(e)[prop === 'padding-top' ? 'paddingTop' : prop === 'padding-bottom' ? 'paddingBottom' : prop === 'margin-right' ? 'marginRight' : 'marginTop']) || 0;
      reglas[key] = '[data-nvd-id="' + id + '"]{' + prop + ':' + (base + extra) + 'px!important}';
      estiloReglas.textContent = Object.keys(reglas).map(function (k) { return reglas[k]; }).join('\n');
    }
  }

  function idioma() {
    try {
      var tabs = document.querySelectorAll('[role="button"][aria-label], button[aria-label]');
      for (var i = 0; i < tabs.length; i++) {
        var a = tabs[i].getAttribute('aria-label');
        if (a === 'Home' || a === 'My pools') return 'en';
        if (a === 'Inicio' || a === 'Mis albercas') return 'es';
      }
    } catch (e) { }
    try { var v = window.localStorage.getItem('idioma'); if (v === 'en' || v === 'es') return v; } catch (e) { }
    try { if (/^en/i.test(navigator.language || '')) return 'en'; } catch (e) { }
    return 'es';
  }
  function textoPastillas() {
    var t = idioma() === 'en' ? 'Happy holidays' : 'Felices fiestas';
    var xs = document.querySelectorAll('.nvd-pastilla .nvd-txt');
    for (var i = 0; i < xs.length; i++) if (xs[i].textContent !== t) xs[i].textContent = t;
  }

  function pantalla() {
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (p === '/' || p === '/index') return 'inicio';
    if (p === '/comprar') return 'comprar';
    if (p === '/alberca') return 'albercas';
    if (p === '/pedidos') return 'pedidos';
    if (p === '/perfil') return 'perfil';
    return null;
  }

  // ---------- Inicio ----------
  function decorarInicio() {
    var imgs = document.querySelectorAll('img[src*="/icon."]'), img = null, cab = null;
    for (var i = 0; i < imgs.length; i++) {
      if (!visible(imgs[i])) continue;
      var c = subirHasta(imgs[i], conGradiente, 6);
      if (c && c.querySelector('input')) { img = imgs[i]; cab = c; break; }
    }
    if (!cab) return;
    var marco = img.parentElement; // contenedor del ícono (overflow hidden)
    var fila = subirHasta(marco.parentElement, function (e) { return e.parentElement === cab; }, 4);
    var carrito = fila && fila.querySelector('[aria-label^="Carrito"],[aria-label^="Cart"]');
    if (!carrito && fila) { var bs = fila.querySelectorAll('[role="button"],button'); carrito = bs[bs.length - 1]; }

    // espacio para guirnalda: un poco más de azul abajo y el contenido baja
    empujar(cab, 'padding-top', 6);
    empujar(cab, 'padding-bottom', 18);
    var sig = cab.nextElementSibling;
    if (sig && !sig.classList.contains('nvd')) empujar(sig, 'margin-top', 30);

    if (!hijo(cab, 'nieve')) cab.insertBefore(capaNieve('mucha'), cab.firstChild);

    var rc = cab.getBoundingClientRect(), ri = marco.getBoundingClientRect();
    var tam = ri.width || 36;
    var gorro = hijo(cab, 'gorro-grande');
    if (!gorro) {
      gorro = el('div', 'nvd nvd-gorro'); gorro.setAttribute('data-nvd', 'gorro-grande'); gorro.setAttribute('aria-hidden', 'true');
      cab.appendChild(gorro);
    }
    var gw = Math.round(tam * 1.55), gh = Math.round(tam * 1.12);
    if (gorro.getAttribute('data-w') !== String(gw)) { gorro.innerHTML = svgGorro(gw, gh); gorro.setAttribute('data-w', String(gw)); }
    pos(gorro, ri.left - rc.left - Math.round(tam * .32), ri.top - rc.top - Math.round(tam * .58));

    if (carrito) {
      var pas = hijo(cab, 'pastilla');
      if (!pas) { pas = pastilla(true); pas.classList.add('nvd-abs'); pas.setAttribute('data-nvd', 'pastilla'); cab.appendChild(pas); textoPastillas(); }
      var rk = carrito.getBoundingClientRect(), rp = pas.getBoundingClientRect();
      pos(pas, rk.left - rc.left - rp.width - 4, rk.top - rc.top + (rk.height - rp.height) / 2);
      // el saludo ("Hola, nombre") no se mete debajo de la pastilla
      var saludo = marco.parentElement && marco.parentElement.nextElementSibling;
      if (saludo && saludo !== carrito && fila && fila.contains(saludo)) empujar(saludo, 'margin-right', Math.ceil(rp.width) + 6);
    }

    var g = hijo(cab, 'guirnalda'), w = Math.round(rc.width);
    if (!g) { g = el('div', 'nvd nvd-guirnalda'); g.setAttribute('data-nvd', 'guirnalda'); g.setAttribute('aria-hidden', 'true'); cab.appendChild(g); }
    if (g.getAttribute('data-w') !== String(w)) { g.innerHTML = svgGuirnalda(w); g.setAttribute('data-w', String(w)); }
    var top = Math.round(rc.height - 30);
    if (g.style.top !== top + 'px') g.style.top = top + 'px';
  }
  function pos(e, x, y) {
    var l = Math.round(x) + 'px', t = Math.round(y) + 'px';
    if (e.style.left !== l) e.style.left = l;
    if (e.style.top !== t) e.style.top = t;
  }

  // ---------- Comprar ----------
  function decorarComprar() {
    var ins = document.querySelectorAll('input'), cab = null;
    for (var i = 0; i < ins.length; i++) {
      if (!visible(ins[i])) continue;
      var c = subirHasta(ins[i], conGradiente, 5);
      if (c && !c.querySelector('img[src*="/icon."]')) { cab = c; break; }
    }
    if (!cab) return;
    empujar(cab, 'padding-top', 40);
    if (!hijo(cab, 'nieve')) cab.insertBefore(capaNieve('poca'), cab.firstChild);
    if (!hijo(cab, 'fila')) {
      var f = filaChica(); f.setAttribute('data-nvd', 'fila'); f.style.top = '14px'; cab.appendChild(f); textoPastillas();
    }
  }

  // ---------- Mis albercas / Pedidos / Perfil (pantallas blancas) ----------
  var TITULOS = { albercas: ['Mis albercas', 'My pools'], pedidos: ['Pedidos', 'Orders'], perfil: ['Perfil', 'Profile'] };
  function decorarBlanca(cual) {
    var ts = TITULOS[cual], cand = document.querySelectorAll('div[dir="auto"], [role="heading"], h1, h2, span'), tit = null;
    for (var i = 0; i < cand.length; i++) {
      var e = cand[i];
      if (e.children.length) continue;
      var t = (e.textContent || '').trim();
      if (ts.indexOf(t) < 0 || !visible(e)) continue;
      if (parseFloat(getComputedStyle(e).fontSize) < 20) continue;
      if (e.getBoundingClientRect().top > 260) continue;
      tit = e; break;
    }
    if (!tit) return;
    var cont = tit.parentElement;
    if (!cont) return;
    empujar(cont, 'padding-top', 40);
    if (!hijo(cont, 'fila')) {
      var f = filaChica(); f.setAttribute('data-nvd', 'fila');
      cont.appendChild(f); textoPastillas();
    }
    // la fila va 38px arriba del título, siempre dentro del espacio agregado
    var f2 = hijo(cont, 'fila'), rc = cont.getBoundingClientRect(), rt = tit.getBoundingClientRect();
    var top = Math.max(14, Math.round(rt.top - rc.top - 50)) + 'px';
    if (f2.style.top !== top) f2.style.top = top;
  }

  // ---------- ciclo ----------
  var pendiente = false;
  function tick() {
    pendiente = false;
    try {
      if (!estiloReglas) {
        var st = el('style'); st.id = 'navidad-capa-css'; st.textContent = CSS; document.head.appendChild(st);
        estiloReglas = el('style'); estiloReglas.id = 'navidad-capa-empujes'; document.head.appendChild(estiloReglas);
      }
      var p = pantalla();
      if (p === 'inicio') decorarInicio();
      else if (p === 'comprar') decorarComprar();
      else if (p) decorarBlanca(p);
      textoPastillas();
    } catch (e) {
      // la capa nunca debe romper la app
      if (window.console && console.warn) console.warn('navidad-capa:', e);
    }
  }
  function pedir() { if (!pendiente) { pendiente = true; (window.requestAnimationFrame || setTimeout)(tick); } }

  function iniciar() {
    var root = document.getElementById('root') || document.body;
    try { new MutationObserver(pedir).observe(root, { childList: true, subtree: true }); } catch (e) { }
    window.addEventListener('resize', pedir);
    window.addEventListener('popstate', pedir);
    window.addEventListener('storage', pedir);
    setInterval(pedir, 700);
    pedir();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
