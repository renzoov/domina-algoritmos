// Armazón común de los bocetos: portada y lección, con algoritmos reales detrás de cada dibujo.
// Cada boceto define window.BOCETO = { logo, titular, bajada, pieza(f, valor, i), barras? } y su propio CSS.
{
  const D = window.DATOS, B = window.BOCETO;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idiomas = Object.keys(D.codigo);
  const opciones = idiomas.map((l) => `<option>${l}</option>`).join('');

  document.body.insertAdjacentHTML('beforeend', `
  <aside class="lateral" id="lateral">
    <a class="marca" href="#portada">${B.logo}<span>domina<b>algoritmos</b></span></a>
    <p class="lat-ruta">Ruta 4 · Buscar y ordenar</p>
    <nav aria-label="Secciones">${D.secciones.map(([n, t], i) => `
      <details ${i ? '' : 'open'}><summary><i>${n}</i><span>${t}</span></summary>
      ${i ? '<p class="pronto">Próximamente</p>' : `<ol>${D.lecciones.map((l, j) => `<li><a href="#leccion" class="${j === 1 ? 'actual' : ''}">${j === 0 ? '<em aria-label="estudiada">✓</em>' : ''}${l}</a></li>`).join('')}</ol>`}</details>`).join('')}
    </nav>
    <div class="lat-extra"><a>Diccionario</a><a>Tabla de costos</a><a>Mi progreso</a><a>Buscar</a></div>
  </aside>
  <div class="pagina">
    <header class="cabecera">
      <button class="menu" type="button" aria-expanded="false" aria-controls="lateral">Temario</button>
      <span class="cab-ruta">Ruta <b>4</b> de 12</span>
      <nav aria-label="Principal"><a>Rutas</a><a>Problemas</a><a>Proyectos</a></nav>
      <label class="idioma">Tu lenguaje <select data-idioma id="idioma-cab">${opciones}</select></label>
    </header>

    <main id="portada" class="vista">
      <section class="hero">
        <div class="hero-texto"><h1>${B.titular}</h1><p>${B.bajada}</p>
          <p class="acciones"><a class="boton" href="#leccion">Ver la búsqueda binaria</a><a class="boton segundo" href="#rutas-mapa">Las 12 rutas</a></p></div>
        <div class="hero-arte"><div class="fila barras" id="barras" aria-hidden="true"></div></div>
        <div class="hero-pie"><label>Algoritmo <select id="algoritmo"></select></label>
          <span class="cuenta"><b id="nc">0</b> comparaciones</span><span class="cuenta"><b id="nm">0</b> movimientos</span>
          <button type="button" id="pausa">Pausar</button><button type="button" id="mezclar">Desordenar</button></div>
      </section>
      <section class="bloque" id="rutas-mapa"><h2>Doce rutas, del primer paso a la entrevista</h2>
        <div class="mapa">${D.rutas.map(([t, s, listo], i) => `
          <a class="ruta ${listo ? 'lista' : 'prox'}" ${listo ? 'href="#leccion"' : ''} style="--k:${i};--s:${s}"><span class="r-n">${i + 1}</span><span class="r-t">${t}</span>
          <span class="r-u" aria-hidden="true">${'<i></i>'.repeat(s)}</span><span class="r-s">${s} secciones<br>${listo ? `Disponible: ${listo}` : 'Próximamente'}</span></a>`).join('')}</div>
      </section>
      <section class="bloque origen"><h2>De dónde vienen</h2><div class="personas">
        <article><span class="anio">Siglo IX</span><h3>Al-Juarismi</h3><p>Escribió en Bagdad sobre el cálculo con números indios. De su nombre, pasado al latín, viene la palabra «algoritmo».</p></article>
        <article><span class="anio">1956</span><h3>Edsger Dijkstra</h3><p>Pensó su algoritmo del camino más corto en unos veinte minutos, sin papel, en la terraza de un café de Ámsterdam.</p></article></div>
      </section>
    </main>

    <main id="leccion" class="vista" hidden>
      <article class="leccion">
        <p class="migas">18. Búsqueda · Lección 2 de 8</p>
        <h1>Búsqueda binaria</h1>
        <p class="creo"><b>1946</b> John Mauchly la describe en las lecciones de la Moore School. <i>Dato por verificar</i></p>
        <h2>El problema</h2>
        <p>Tienes una lista <strong>ordenada</strong> con un millón de números y buscas uno. Mirarlos de uno en uno puede costarte un millón de pasos. Con esta idea te bastan <strong>veinte</strong>.</p>
        <h2>Míralo paso a paso</h2>
        <section class="visor" aria-label="Visualizador de búsqueda binaria">
          <div class="escena"><div class="fila celdas" id="celdas"></div><div class="fila punteros" id="punteros"></div></div>
          <p class="frase" id="frase" aria-live="polite"></p>
          <div class="mandos"><button type="button" id="ant">Anterior</button><button type="button" id="play" class="principal">Reproducir</button><button type="button" id="sig">Siguiente</button>
            <input type="range" id="linea" min="0" value="0" aria-label="Paso"><span id="npaso"></span></div>
          <div class="codigo"><div class="cod-cab"><select data-idioma id="idioma-cod" aria-label="Lenguaje del código">${opciones}</select><span id="vars"></span></div><pre id="codigo"></pre></div>
          <form class="datos" id="datos"><label>Tu lista <input id="lista" value="3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70"></label><label>Buscar <input id="objetivo" value="47" inputmode="numeric"></label><button>Usar mis datos</button><p id="aviso" role="status"></p></form>
        </section>
        <h2>La idea</h2>
        <p>Como la lista está ordenada, mirar el elemento del <strong>medio</strong> te dice en qué mitad puede estar el tuyo. La otra mitad se descarta entera, sin mirarla. Repites con lo que queda.</p>
        <h2>Cuánto cuesta</h2>
        <div class="costos"><div><span>Uno por uno, <code>O(n)</code></span><i style="--w:100%"></i><b>1 000 000</b></div><div><span>Binaria, <code>O(log n)</code></span><i style="--w:.6%"></i><b>20</b></div><p>Elementos que miras, en el peor caso, con un millón de datos.</p></div>
        <aside class="ojo"><h3>Ojo con esto</h3><p>Si la lista no está ordenada, el resultado no sirve: descartarás mitades donde sí podía estar tu número.</p></aside>
      </article>
      <aside class="prueba"><h2>Ponte a prueba</h2><p>Buscas en 16 elementos ordenados. ¿Cuántos miras como máximo?</p>
        <div id="resp"><button type="button">4</button><button type="button" data-ok>5</button><button type="button">8</button><button type="button">16</button></div><p id="nota" role="status"></p></aside>
    </main>
    <footer class="pie"><p>Tu progreso se guarda solo en este navegador.</p><p>Creado por <b>@renzoov</b></p></footer>
  </div>`);

  // ---- Dibujo compartido: cada valor es una pieza con identidad, para que al ordenar se mueva de verdad
  function crear(fila, valores, max) {
    fila.style.setProperty('--n', valores.length);
    fila.innerHTML = valores.map((v, i) => `<div class="celda" style="--i:${i};--f:${(v / max).toFixed(3)};--c:${i % 6}"><div class="pieza">${B.pieza(v / max, v, i)}</div><span class="num">${v}</span></div>`).join('');
    return [...fila.children];
  }

  // ---- Portada: ordenamientos reales, paso a paso
  const ALG = {
    Burbuja: function* (a, menor, cambia) { for (let f = a.length - 1; f > 0; f--) for (let j = 0; j < f; j++) { yield [j, j + 1]; if (menor(j + 1, j)) { cambia(j, j + 1); yield [j, j + 1, 1]; } } },
    Selección: function* (a, menor, cambia) { for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) { yield [m, j]; if (menor(j, m)) m = j; } if (m !== i) { cambia(i, m); yield [i, m, 1]; } } },
    Inserción: function* (a, menor, cambia) { for (let i = 1; i < a.length; i++) for (let j = i; j > 0; j--) { yield [j - 1, j]; if (!menor(j, j - 1)) break; cambia(j, j - 1); yield [j - 1, j, 1]; } },
    Quicksort: function* (a, menor, cambia, lo = 0, hi = a.length - 1) {
      if (lo >= hi) return; let p = lo;
      for (let j = lo; j < hi; j++) { yield [j, hi]; if (menor(j, hi)) { if (j !== p) { cambia(j, p); yield [j, p, 1]; } p++; } }
      if (p !== hi) { cambia(p, hi); yield [p, hi, 1]; }
      yield* ALG.Quicksort(a, menor, cambia, lo, p - 1); yield* ALG.Quicksort(a, menor, cambia, p + 1, hi);
    },
  };
  const nombres = Object.keys(ALG), N = B.barras || 14;
  $('#algoritmo').innerHTML = nombres.map((n) => `<option>${n}</option>`).join('');
  const vals = Array.from({ length: N }, (_, i) => i + 1);
  const azar = () => { const a = vals.map((_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const piezas = crear($('#barras'), vals, N);
  let orden, paso, comp, mov, andando = !quieto, reloj;
  function pinta(e = [], fin) {
    orden.forEach((id, i) => { piezas[id].style.setProperty('--i', i); piezas[id].dataset.e = fin ? 'listo' : i === e[0] || i === e[1] ? (e[2] ? 'moviendo' : 'comparando') : ''; });
    $('#nc').textContent = comp; $('#nm').textContent = mov;
  }
  function reinicia() {
    orden = azar(); comp = mov = 0;
    paso = ALG[$('#algoritmo').value](orden, (i, j) => { comp++; return vals[orden[i]] < vals[orden[j]]; }, (i, j) => { mov++; [orden[i], orden[j]] = [orden[j], orden[i]]; });
    pinta();
  }
  function tic() {
    clearTimeout(reloj); let espera = 170;
    if (andando && !document.hidden && !$('#portada').hidden) {
      if (paso === null) { const s = $('#algoritmo'); s.selectedIndex = (s.selectedIndex + 1) % nombres.length; reinicia(); espera = 700; }
      else { const r = paso.next(); if (r.done) { pinta([], true); paso = null; espera = 2200; } else pinta(r.value); }
    }
    reloj = setTimeout(tic, espera);
  }
  const rotulo = () => { $('#pausa').textContent = andando ? 'Pausar' : 'Reproducir'; };
  $('#algoritmo').selectedIndex = 2;
  $('#algoritmo').onchange = reinicia; $('#mezclar').onclick = reinicia;
  $('#pausa').onclick = () => { andando = !andando; rotulo(); };
  reinicia(); rotulo(); tic();

  // ---- Lección: la búsqueda binaria genera sus pasos una sola vez, para los 9 lenguajes
  function* binaria(l, x) {
    let izq = 0, der = l.length - 1, vistos = 0;
    const p = (k, frase, medio) => ({ k, frase, izq, der, medio, vistos });
    yield p('inicio', `Buscamos ${x}. Puede estar en cualquiera de las ${l.length} posiciones.`);
    while (izq <= der) {
      const m = Math.floor((izq + der) / 2); vistos++;
      yield p('medio', `El medio entre ${izq} y ${der} es la posición ${m}.`, m);
      yield p('comparar', `¿${l[m]} es igual a ${x}? ${l[m] === x ? 'Sí.' : 'No.'}`, m);
      if (l[m] === x) { yield p('encontrado', `Encontrado en la posición ${m}, mirando ${vistos} de ${l.length} elementos.`, m); return; }
      if (l[m] < x) { izq = m + 1; yield p('subir', `${l[m]} es menor que ${x}: descartamos todo lo que está a la izquierda.`, m); }
      else { der = m - 1; yield p('bajar', `${l[m]} es mayor que ${x}: descartamos todo lo que está a la derecha.`, m); }
    }
    yield p('noesta', `No queda nada por mirar: ${x} no está en la lista.`);
  }
  let lista, pasos, n = 0, celdas, vivo;
  const CLAVES = /(\/\/.*|#(?!\[).*$)|\b(def|while|for|if|else|return|function|let|const|static|int|func|fn|mut|as|number|array|usize|i32|std|vector)\b|(\$?\b(?:busqueda_binaria|busquedaBinaria|BusquedaBinaria)\b)|\b(\d+)\b/g;
  const color = (t) => { let r = '', u = 0; for (const m of t.matchAll(CLAVES)) { r += esc(t.slice(u, m.index)) + `<span class="${m[1] ? 'c' : m[2] ? 'k' : m[3] ? 'f' : 'd'}">${esc(m[0])}</span>`; u = m.index + m[0].length; } return r + esc(t.slice(u)); };
  function codigo(l) {
    $$('[data-idioma]').forEach((s) => { s.value = l; });
    $('#codigo').innerHTML = D.codigo[l].split('\n').map((t) => { const m = t.match(/\s*(?:#|\/\/) @paso (\w+)$/); return `<span class="lin" data-k="${m ? m[1] : ''}">${color(m ? t.slice(0, m.index) : t) || ' '}</span>`; }).join('');
    muestra();
  }
  function muestra() {
    const p = pasos[n];
    celdas.forEach((c, i) => { c.dataset.e = p.k === 'encontrado' && i === p.medio ? 'encontrado' : i < p.izq || i > p.der ? 'descartado' : i === p.medio ? 'medio' : ''; });
    const pt = {}; if (p.izq <= p.der) { (pt[p.izq] ??= []).push('izq'); (pt[p.der] ??= []).push('der'); } if (['medio', 'comparar', 'encontrado'].includes(p.k)) (pt[p.medio] ??= []).push('medio');
    $('#punteros').innerHTML = Object.entries(pt).map(([i, t]) => `<span class="puntero" style="--i:${i}">${t.map((x) => `<b class="p-${x}">${x}</b>`).join('')}</span>`).join('');
    $('#frase').textContent = p.frase; $('#npaso').textContent = `Paso ${n + 1} de ${pasos.length}`; $('#linea').value = n;
    $('#vars').textContent = `izquierda = ${p.izq}   derecha = ${p.der}   medio = ${p.medio ?? '–'}`;
    $$('.lin').forEach((l) => l.classList.toggle('viva', l.dataset.k === p.k));
    $('#ant').disabled = n === 0; $('#sig').disabled = n === pasos.length - 1;
  }
  const va = (k) => { n = Math.max(0, Math.min(pasos.length - 1, k)); muestra(); };
  const para = () => { clearInterval(vivo); vivo = 0; $('#play').textContent = 'Reproducir'; };
  function carga(l, x) { para(); lista = l; pasos = [...binaria(l, x)]; n = 0; celdas = crear($('#celdas'), l, Math.max(...l, 1)); $('#punteros').style.setProperty('--n', l.length); $('#linea').max = pasos.length - 1; }
  $('#ant').onclick = () => { para(); va(n - 1); }; $('#sig').onclick = () => { para(); va(n + 1); };
  $('#linea').oninput = (e) => { para(); va(+e.target.value); };
  $('#play').onclick = () => { if (vivo) return para(); if (n === pasos.length - 1) va(0); $('#play').textContent = 'Pausar'; vivo = setInterval(() => { if (n >= pasos.length - 1) para(); else va(n + 1); }, 1300); };
  addEventListener('keydown', (e) => { if ($('#leccion').hidden || /INPUT|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') $('#sig').click(); if (e.key === 'ArrowLeft') $('#ant').click(); });
  $('#datos').onsubmit = (e) => {
    e.preventDefault();
    const t = $('#lista').value.split(/[\s,;]+/).filter(Boolean).map(Number), x = Number($('#objetivo').value), av = $('#aviso');
    if (t.length < 2 || t.length > 14 || !$('#objetivo').value.trim() || [...t, x].some((v) => !Number.isInteger(v) || v < 0 || v > 999)) { av.textContent = 'Escribe de 2 a 14 números enteros, de 0 a 999.'; return; }
    const o = [...t].sort((a, b) => a - b); av.textContent = o.some((v, i) => v !== t[i]) ? 'Ordenamos tu lista: la búsqueda binaria lo necesita.' : '';
    $('#lista').value = o.join(', '); carga(o, x); muestra();
  };
  $$('[data-idioma]').forEach((s) => { s.onchange = () => codigo(s.value); });
  carga([3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70], 47); n = 5; codigo('Python');

  $('#resp').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const ok = 'ok' in b.dataset; b.className = ok ? 'bien' : 'mal'; $('#nota').textContent = ok ? 'Correcto. 16 → 8 → 4 → 2 → 1: cinco miradas en el peor caso.' : 'No es esa. Cuenta cuántas veces puedes partir 16 por la mitad, y suma la última mirada.'; };
  $('.menu').onclick = (e) => { const a = $('#lateral').classList.toggle('abierto'); e.target.setAttribute('aria-expanded', a); };
  function vista() {
    const l = location.hash === '#leccion'; $('#portada').hidden = l; $('#leccion').hidden = !l; $('#lateral').classList.remove('abierto');
    document.body.dataset.vista = l ? 'leccion' : 'portada'; if (location.hash === '#rutas-mapa') $('#rutas-mapa').scrollIntoView(); else scrollTo(0, 0);
  }
  addEventListener('hashchange', vista); vista();
}
