// Une la estructura de la familia con la escena de cada boceto. ESCENA(fondo) devuelve { paso(), dibuja(x, w, h), texto(), toca?(x, y) }.
{
  const B = window.BOCETO, ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  B.pieza = (f, v) => v;
  B.alPaso = () => { const l = document.querySelector('.x-lenguaje').textContent; document.querySelectorAll('.lenguas button').forEach((b) => b.classList.toggle('on', b.dataset.ponIdioma === l)); };
  B.html = (T) => `<canvas id="fondo" aria-hidden="true"></canvas><aside class="lateral"><a class="marca" href="#portada">${B.logo}<span>domina<b>.algoritmos</b><small>${B.lema}</small></span></a>
  <div class="busca">${'Buscar un tema…'}<kbd>/</kbd></div><p class="lat-t">Ruta 4 · Buscar y ordenar</p><p class="lat-n">1 de 41 lecciones estudiadas</p><div class="avance"><i></i></div>
  <ul class="secs">${DATOS.secciones.map(([n, t], i) => `<li class="sec ${i ? '' : 'on'}"><i class="nodo"></i><div><span>${n}</span><span>${t}</span><span>${i ? 0 : 1}/${[8, 6, 6, 8, 5, 8][i]}</span></div>${i ? '' : `<ol>${DATOS.lecciones.map((l, j) => `<li><a href="#leccion" ${j === 1 ? 'class="actual"' : ''}>${l}</a></li>`).join('')}</ol>`}</li>`).join('')}</ul>
  <div class="camino"><p>Para el camino</p><a>${ic('M4 5h16M4 12h16M4 19h9')}Tabla de costos</a><a>${ic('M5 4h11l3 3v13H5zM9 11h6M9 15h6')}Diccionario</a><a>${ic('M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z')}Problemas</a><a>${ic('M4 20V10M10 20V4M16 20v-7M21 20H3')}Mi progreso</a></div></aside>
  <div><header class="top">${T.menu}<a class="rt">3 · Estructuras lineales</a><a class="rt on">4 · Buscar y ordenar</a><a class="rt">5 · Árboles</a><a class="rt" href="#rutas">Todas (12)</a>${T.idioma}</header>
  <main id="portada"><section class="hero"><div><h1>${B.titular}</h1><p class="ba">${B.bajada}</p><div class="acciones"><a class="boton" href="#leccion">Empezar a aprender</a><a class="boton dos" href="#rutas">Ver las 12 rutas</a></div><p class="no">592 lecciones en 9 lenguajes, gratis y sin cuentas.</p></div>
  <div class="panel"><header>${B.panel}<span id="cuenta"></span></header><canvas id="viva" role="img" aria-label="${B.panel}"></canvas><footer><p id="dice"></p><button type="button" id="para">Pausar</button><button type="button" id="otra">Otra vez</button></footer></div></section>
  <section class="blo" id="rutas"><h2>Doce rutas, un solo camino</h2><p>Del primer algoritmo a la entrevista técnica. Síguelas en orden o entra por la que necesites.</p><div class="rutas">${T.rutas.map((r) => `<a class="ru ${r.listo ? '' : 'pr'}" ${r.listo ? 'href="#leccion"' : ''}><i>${r.n}</i><b>${r.t}</b><span>${r.s} secciones</span><span>${r.listo || 'Próximamente'}</span></a>`).join('')}</div></section>
  <section class="blo"><h2>Míralo en tu lenguaje</h2><p>El mismo paso, resaltado en el código que tú usas.</p><div class="muestra"><div><div class="fila celdas" data-celdas></div><div class="fila punteros"></div><p class="x-frase"></p>${T.mandos}</div><div class="der"><div class="lenguas">${T.idiomas.map((l) => `<button type="button" data-pon-idioma="${l}">${l}</button>`).join('')}</div><pre data-codigo></pre></div></div></section>
  <section class="blo"><h2>De dónde vienen</h2><p>Los algoritmos son mucho más antiguos que las computadoras.</p><div class="dequien"><article><span>Siglo IX</span><h3>Al-Juarismi</h3><p>${T.juarismi}</p></article><article><span>1956</span><h3>Edsger Dijkstra</h3><p>${T.dijkstra}</p></article></div></section></main>
  <main id="leccion" hidden><div class="lec"><article><div class="migas">Sección 18 · Búsqueda ${DATOS.lecciones.map((_, i) => `<i ${i === 1 ? 'class="on"' : ''}></i>`).join('')} Lección 2 de 8</div><h1>Búsqueda binaria</h1><div class="creo"><b>1946</b><span>John Mauchly la describe en las lecciones de la Moore School. <em>Por verificar</em></span></div><h2>El problema</h2><p>${T.problema}</p>
  <h2>Míralo paso a paso</h2><section class="visor"><div><div class="fila celdas" data-celdas></div><div class="fila punteros"></div><p class="x-frase"></p>${T.mandos}</div><div class="co"><div>${T.idioma}<span>izquierda <b class="x-izq"></b></span><span>derecha <b class="x-der"></b></span><span>medio <b class="x-medio"></b></span><span class="x-lenguaje" hidden></span></div><pre data-codigo></pre></div><div style="border-top:1px solid var(--borde)">${T.datos}</div></section>
  <h2>La idea</h2><p>${T.idea}</p><h2>Cuánto cuesta</h2>${T.costos}<div class="ojo"><b>Ojo con esto.</b> ${T.ojo}</div></article><aside class="practica"><h2>¡A practicar!</h2><ol><li>1</li><li>2</li><li>3</li></ol>${T.prueba}</aside></div></main><footer class="pie"><span>Tu progreso se guarda solo en este navegador.</span><span>Creado por <b>@renzoov</b></span></footer></div>`;
  addEventListener('DOMContentLoaded', () => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; let anda = !quieto; const est = getComputedStyle(document.documentElement);
    window.COL = [1, 2, 3, 4].map((i) => est.getPropertyValue('--a' + i).trim()); window.NEGRO = est.getPropertyValue('--fondo').trim();
    const lienzo = (el, fondo) => {
      const x = el.getContext('2d'); let e = B.escena(fondo), w = 0, h = 0, antes = 0;
      const pinta = () => { x.clearRect(0, 0, w, h); x.save(); e.dibuja(x, w, h); x.restore(); if (!fondo) { document.querySelector('#dice').textContent = e.texto(); document.querySelector('#cuenta').textContent = e.cuenta?.() ?? ''; } };
      new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2), r = el.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; el.width = w * d; el.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); pinta(); }).observe(el);
      const nueva = () => { e = B.escena(fondo); if (quieto) for (let i = 0; i < 60; i++) e.paso(); pinta(); };
      if (quieto) for (let i = 0; i < 60; i++) e.paso();
      const ms = (B.ms || 90) * (fondo ? 3 : 1);
      const bucle = (t) => { requestAnimationFrame(bucle); if (!anda || !w || document.hidden || t - antes < ms || (!fondo && document.querySelector('#portada').hidden)) return; antes = t; if (e.paso() === 'fin') { e.pausa = (e.pausa || 0) + 1; if (e.pausa * ms > 2600) e = B.escena(fondo); } pinta(); };
      requestAnimationFrame(bucle); el.onclick = (v) => { const r = el.getBoundingClientRect(); if (e.toca) { e.toca((v.clientX - r.left) / w, (v.clientY - r.top) / h); pinta(); } }; return nueva;
    };
    lienzo(document.querySelector('#fondo'), true); const nueva = lienzo(document.querySelector('#viva'), false), p = document.querySelector('#para'); p.textContent = anda ? 'Pausar' : 'Reproducir';
    p.onclick = () => { anda = !anda; p.textContent = anda ? 'Pausar' : 'Reproducir'; }; document.querySelector('#otra').onclick = nueva;
  });
}
