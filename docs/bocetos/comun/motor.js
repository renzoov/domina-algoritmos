// Motor común: genera los pasos y rellena los huecos. No decide nada del aspecto.
// Cada boceto define window.BOCETO = { html(T), pieza(f, valor, i), alOrdenar?, alPaso?, alCargar?, ritmo?, autoBusca? }.
{
  const D = window.DATOS, B = window.BOCETO, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const idiomas = Object.keys(D.codigo), opciones = idiomas.map((l) => `<option>${l}</option>`).join('');
  const T = {
    rutas: D.rutas.map(([t, s, listo], i) => ({ n: i + 1, t, s, listo })), idiomas,
    temario: `<div class="temario">${D.secciones.map(([n, t], i) => `<details ${i ? '' : 'open'}><summary><i>${n}</i>${t}</summary>${i ? '<p>Próximamente</p>' : `<ol>${D.lecciones.map((l, j) => `<li><a href="#leccion" ${j === 1 ? 'class="actual"' : ''}>${l}</a></li>`).join('')}</ol>`}</details>`).join('')}</div>`,
    idioma: `<select data-idioma aria-label="Tu lenguaje">${opciones}</select>`,
    menu: '<button class="menu" type="button" data-acc="menu" aria-expanded="false">Temario</button>',
    alg: '<select data-alg-sel aria-label="Algoritmo"></select>',
    problema: 'Tienes una lista <strong>ordenada</strong> con un millón de números y buscas uno. Mirarlos de uno en uno puede costarte un millón de pasos. Con esta idea te bastan <strong>veinte</strong>.',
    idea: 'Como la lista está ordenada, mirar el elemento del <strong>medio</strong> te dice en qué mitad puede estar el tuyo. La otra mitad se descarta entera, sin mirarla. Repites con lo que queda.',
    ojo: 'Si la lista no está ordenada, el resultado no sirve: descartarás mitades donde sí podía estar tu número.',
    juarismi: 'Escribió en Bagdad sobre el cálculo con números indios. De su nombre, pasado al latín, viene la palabra «algoritmo».',
    dijkstra: 'Pensó su algoritmo del camino más corto en unos veinte minutos, sin papel, en la terraza de un café de Ámsterdam.',
    mandos: '<div class="mandos"><button type="button" data-acc="ant">Anterior</button><button type="button" data-acc="play" class="principal">Reproducir</button><button type="button" data-acc="sig">Siguiente</button><input type="range" class="x-linea" min="0" value="0" aria-label="Paso"><span class="x-npaso"></span></div>',
    datos: '<form class="datos"><label>Tu lista <input name="lista" value="3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70"></label><label>Buscar <input name="objetivo" value="47" inputmode="numeric"></label><button>Usar mis datos</button><p role="status"></p></form>',
    costos: '<div class="costos"><div><span>Uno por uno, <code>O(n)</code></span><i style="--w:100%"></i><b>1 000 000</b></div><div><span>Binaria, <code>O(log n)</code></span><i style="--w:.6%"></i><b>20</b></div><p>Elementos que miras, en el peor caso, con un millón de datos.</p></div>',
    prueba: '<p>Buscas en 16 elementos ordenados. ¿Cuántos miras como máximo?</p><div class="resp"><button type="button">4</button><button type="button" data-ok>5</button><button type="button">8</button><button type="button">16</button></div><p class="nota" role="status"></p>',
    ordenar: '<button type="button" data-acc="pausa">Pausar</button><button type="button" data-acc="mezclar">Desordenar</button>',
  };
  document.body.insertAdjacentHTML('beforeend', B.html(T));
  const pon = (c, t) => $$(c).forEach((e) => { e.textContent = t; });
  const crear = (fila, v, max) => { fila.style.setProperty('--n', v.length); fila.innerHTML = v.map((x, i) => `<div class="celda" style="--i:${i};--f:${(x / max).toFixed(3)}"><div class="pieza">${B.pieza(x / max, x, i)}</div><span class="num">${x}</span></div>`).join(''); return [...fila.children]; };

  // ---- Ordenamientos: una o varias pistas a la vez, con el mismo desorden inicial
  const ALG = {
    Burbuja: function* (a, menor, cambia) { for (let f = a.length - 1; f > 0; f--) for (let j = 0; j < f; j++) { yield [j, j + 1]; if (menor(j + 1, j)) { cambia(j, j + 1); yield [j, j + 1, 1]; } } },
    Selección: function* (a, menor, cambia) { for (let i = 0; i < a.length - 1; i++) { let m = i; for (let j = i + 1; j < a.length; j++) { yield [m, j]; if (menor(j, m)) m = j; } if (m !== i) { cambia(i, m); yield [i, m, 1]; } } },
    Inserción: function* (a, menor, cambia) { for (let i = 1; i < a.length; i++) for (let j = i; j > 0; j--) { yield [j - 1, j]; if (!menor(j, j - 1)) break; cambia(j, j - 1); yield [j - 1, j, 1]; } },
    Quicksort: function* (a, menor, cambia, lo = 0, hi = a.length - 1) { if (lo >= hi) return; let p = lo; for (let j = lo; j < hi; j++) { yield [j, hi]; if (menor(j, hi)) { if (j !== p) { cambia(j, p); yield [j, p, 1]; } p++; } } if (p !== hi) { cambia(p, hi); yield [p, hi, 1]; } yield* ALG.Quicksort(a, menor, cambia, lo, p - 1); yield* ALG.Quicksort(a, menor, cambia, p + 1, hi); },
  };
  const nombres = Object.keys(ALG), sel = $('[data-alg-sel]'); if (sel) { sel.innerHTML = nombres.map((n) => `<option>${n}</option>`).join(''); sel.selectedIndex = 2; }
  const pistas = $$('[data-barras]').map((el) => { const n = +el.dataset.barras, vals = Array.from({ length: n }, (_, i) => i + 1); return { el, n, vals, cols: +el.dataset.cols || 0, piezas: crear(el, vals, n), info: el.closest('[data-pista]') || document }; });
  let andando = !quieto, reloj, fin = false;
  const nombre = (p) => p.el.dataset.alg || (sel ? sel.value : 'Inserción');
  function pinta(p, e = [], listo) {
    p.orden.forEach((id, i) => { const c = p.piezas[id]; c.style.setProperty('--i', i); if (p.cols) { c.style.setProperty('--x', i % p.cols); c.style.setProperty('--y', Math.floor(i / p.cols)); } c.dataset.e = listo ? 'listo' : i === e[0] || i === e[1] ? (e[2] ? 'moviendo' : 'comparando') : ''; });
    $$('.x-comp', p.info).forEach((x) => { x.textContent = p.comp; }); $$('.x-mov', p.info).forEach((x) => { x.textContent = p.mov; });
    p.info.dataset && (p.info.dataset.listo = listo ? '1' : '');
    B.alOrdenar?.(p, e.length ? [p.vals[p.orden[e[0]]], p.vals[p.orden[e[1]]]] : null, listo);
  }
  function reinicia() {
    fin = false; const base = {};
    pistas.forEach((p) => {
      base[p.n] ??= p.vals.map((_, i) => i).map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      p.orden = [...base[p.n]]; p.comp = p.mov = 0; p.listo = false; const o = p.orden;
      p.paso = ALG[nombre(p)](o, (i, j) => { p.comp++; return p.vals[o[i]] < p.vals[o[j]]; }, (i, j) => { p.mov++; [o[i], o[j]] = [o[j], o[i]]; }); pinta(p);
    });
  }
  function tic() {
    clearTimeout(reloj); let espera = B.ritmo || 190;
    if (pistas.length && andando && !document.hidden && !$('#portada').hidden) {
      if (fin) { if (sel) sel.selectedIndex = (sel.selectedIndex + 1) % nombres.length; reinicia(); espera = 700; }
      else { for (const p of pistas) if (!p.listo) { const r = p.paso.next(); if (r.done) { p.listo = true; pinta(p, [], true); } else pinta(p, r.value); } if (pistas.every((p) => p.listo)) { fin = true; espera = 2600; } }
    }
    reloj = setTimeout(tic, espera);
  }
  const rotulo = () => $$('[data-acc=pausa]').forEach((b) => { b.textContent = andando ? 'Pausar' : 'Reproducir'; });
  if (sel) sel.onchange = reinicia;

  // ---- Búsqueda binaria: pasos únicos para los 9 lenguajes
  function* binaria(l, x) {
    let izq = 0, der = l.length - 1, vistos = 0; const p = (k, frase, medio) => ({ k, frase, izq, der, medio, vistos });
    yield p('inicio', `Buscamos ${x}. Puede estar en cualquiera de las ${l.length} posiciones.`);
    while (izq <= der) {
      const m = Math.floor((izq + der) / 2); vistos++;
      yield p('medio', `El medio entre ${izq} y ${der} es la posición ${m}.`, m);
      yield p('comparar', `¿${l[m]} es igual a ${x}? ${l[m] === x ? 'Sí.' : 'No.'}`, m);
      if (l[m] === x) { yield p('encontrado', `Encontrado en la posición ${m}, mirando ${vistos} de ${l.length} elementos.`, m); return; }
      if (l[m] < x) { izq = m + 1; yield p('subir', `${l[m]} es menor que ${x}: descartamos todo lo que está a la izquierda.`, m); } else { der = m - 1; yield p('bajar', `${l[m]} es mayor que ${x}: descartamos todo lo que está a la derecha.`, m); }
    }
    yield p('noesta', `No queda nada por mirar: ${x} no está en la lista.`);
  }
  let lista, meta, pasos, n = 0, grupos = [], vivo;
  const CLAVES = /\b(def|while|for|if|else|return|function|let|const|static|int|func|fn|mut|as|number|array|usize|i32|std|vector)\b|(\b(?:busqueda_binaria|busquedaBinaria|BusquedaBinaria)\b)|\b(\d+)\b/g;
  const color = (t) => { let r = '', u = 0; for (const m of t.matchAll(CLAVES)) { r += esc(t.slice(u, m.index)) + `<span class="${m[1] ? 'k' : m[2] ? 'f' : 'd'}">${esc(m[0])}</span>`; u = m.index + m[0].length; } return r + esc(t.slice(u)); };
  function codigo(l) {
    $$('[data-idioma]').forEach((s) => { s.value = l; }); pon('.x-lenguaje', l);
    $$('[data-codigo]').forEach((c) => { c.innerHTML = D.codigo[c.dataset.codigo || l].split('\n').map((t) => { const m = t.match(/\s*(?:#|\/\/) @paso (\w+)$/); return `<span class="lin" data-k="${m ? m[1] : ''}">${color(m ? t.slice(0, m.index) : t) || ' '}</span>`; }).join(''); });
    muestra();
  }
  function muestra() {
    const p = pasos[n], act = ['medio', 'comparar', 'encontrado'].includes(p.k);
    const visto = new Set(pasos.slice(0, n + 1).filter((q) => q.medio !== undefined).map((q) => q.medio));
    grupos.forEach((g) => g.forEach((c, i) => { c.dataset.e = p.k === 'encontrado' && i === p.medio ? 'encontrado' : i < p.izq || i > p.der ? 'descartado' : i === p.medio ? 'medio' : ''; c.dataset.visto = visto.has(i) ? '1' : ''; }));
    const pt = {}; if (p.izq <= p.der) { (pt[p.izq] ??= []).push('izq'); (pt[p.der] ??= []).push('der'); } if (act) (pt[p.medio] ??= []).push('medio');
    $$('.punteros').forEach((e) => { e.style.setProperty('--n', lista.length); e.innerHTML = Object.entries(pt).map(([i, t]) => `<span class="puntero" style="--i:${i}">${t.map((x) => `<b class="p-${x}">${x}</b>`).join('')}</span>`).join(''); });
    pon('.x-frase', p.frase); pon('.x-npaso', `Paso ${n + 1} de ${pasos.length}`); pon('.x-izq', p.izq); pon('.x-der', p.der); pon('.x-medio', p.medio ?? '–'); pon('.x-valor', p.medio === undefined ? '–' : lista[p.medio]); pon('.x-objetivo', meta); pon('.x-vistos', p.vistos);
    $$('.x-linea').forEach((e) => { e.max = pasos.length - 1; e.value = n; }); $$('.lin').forEach((l) => l.classList.toggle('viva', l.dataset.k === p.k));
    $$('[data-acc=ant]').forEach((b) => { b.disabled = !n; }); $$('[data-acc=sig]').forEach((b) => { b.disabled = n === pasos.length - 1; });
    B.alPaso?.(p, lista, meta, n, pasos);
  }
  const va = (k) => { n = Math.max(0, Math.min(pasos.length - 1, k)); muestra(); };
  const play = (t) => $$('[data-acc=play]').forEach((b) => { b.textContent = t; });
  const para = () => { clearInterval(vivo); vivo = 0; play('Reproducir'); };
  const arranca = (bucle) => { if (n === pasos.length - 1) va(0); play('Pausar'); vivo = setInterval(() => { if (n < pasos.length - 1) va(n + 1); else if (bucle) va(0); else para(); }, 1300); };
  function carga(l, x) { para(); lista = l; meta = x; pasos = [...binaria(l, x)]; n = 0; grupos = $$('[data-celdas]').map((e) => crear(e, l, Math.max(...l, 1))); B.alCargar?.(pasos, l, (k) => { para(); va(k); }); }
  const ACC = {
    ant: () => { para(); va(n - 1); }, sig: () => { para(); va(n + 1); }, play: () => (vivo ? para() : arranca()),
    pausa: () => { andando = !andando; rotulo(); }, mezclar: reinicia,
    menu: (b) => b.setAttribute('aria-expanded', $('.lateral').classList.toggle('abierto')),
  };
  addEventListener('click', (e) => {
    const b = e.target.closest('[data-acc]'); if (b) return ACC[b.dataset.acc](b);
    const r = e.target.closest('.resp button'); if (r) { const ok = 'ok' in r.dataset; r.className = ok ? 'bien' : 'mal'; pon('.nota', ok ? 'Correcto. 16 → 8 → 4 → 2 → 1: cinco miradas en el peor caso.' : 'No es esa. Cuenta cuántas veces puedes partir 16 por la mitad y suma la última mirada.'); }
  });
  $$('.x-linea').forEach((e) => { e.oninput = () => { para(); va(+e.value); }; });
  addEventListener('keydown', (e) => { if ($('#leccion').hidden || /INPUT|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') ACC.sig(); if (e.key === 'ArrowLeft') ACC.ant(); });
  $$('.datos').forEach((f) => { f.onsubmit = (e) => {
    e.preventDefault(); const c = f.elements, t = c.lista.value.split(/[\s,;]+/).filter(Boolean).map(Number), x = Number(c.objetivo.value), av = $('p', f);
    if (t.length < 2 || t.length > 14 || !c.objetivo.value.trim() || [...t, x].some((v) => !Number.isInteger(v) || v < 0 || v > 999)) { av.textContent = 'Escribe de 2 a 14 números enteros, de 0 a 999.'; return; }
    const o = [...t].sort((a, b) => a - b); av.textContent = o.some((v, i) => v !== t[i]) ? 'Ordenamos tu lista: la búsqueda binaria lo necesita.' : ''; c.lista.value = o.join(', '); carga(o, x); muestra();
  }; });
  $$('[data-idioma]').forEach((s) => { s.onchange = () => codigo(s.value); });
  $$('[data-pon-idioma]').forEach((b) => { b.onclick = () => codigo(b.dataset.ponIdioma); });
  function vista() {
    const l = location.hash === '#leccion'; $('#portada').hidden = l; $('#leccion').hidden = !l; $('.lateral')?.classList.remove('abierto'); document.body.dataset.vista = l ? 'leccion' : 'portada';
    para(); if (l) va(5); else if (B.autoBusca && !quieto) arranca(true);
    if (location.hash === '#rutas') $('#rutas')?.scrollIntoView(); else requestAnimationFrame(() => scrollTo({ top: 0, behavior: 'instant' }));
  }
  if (pistas.length) { reinicia(); rotulo(); tic(); }
  carga([3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70], 47); codigo('Python'); vista(); addEventListener('hashchange', vista);
}
