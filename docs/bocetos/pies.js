// Firmas y adornos del pie, hechos con puntos. Cada firma recibe p (avance de 0 a 1) y dice dónde y de qué color va cada punto.
const ESCALA = ['#5a14ff', '#8a2cff', '#c41fff', '#ff2fa0', '#ffd500', '#b6ff00'], LIMA = '#b6ff00', VIOLETA = '#a550ff', FUCSIA = '#ff2fa0', CELESTE = '#00d5ff';
const esc = (v) => ESCALA[Math.max(0, Math.min(5, Math.floor(v * 6)))], suave = (v) => { v = Math.max(0, Math.min(1, v)); return 1 - (1 - v) ** 3; }, azar = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const G = { '@': '01110 10001 10111 10101 10111 10000 01110', r: '00000 00000 10110 11001 10000 10000 10000', e: '00000 00000 01110 10001 11111 10000 01110', n: '00000 00000 10110 11001 10001 10001 10001', z: '00000 00000 11111 00010 00100 01000 11111', o: '00000 00000 01110 10001 10001 10001 01110', v: '00000 00000 10001 10001 10001 01010 00100' };
const PUNTOS = [...'@renzoov'].flatMap((l, i) => G[l].split(' ').flatMap((f, r) => [...f].flatMap((b, c) => (b === '1' ? [{ i, c: i * 6 + c, r }] : [])))), AN = 47, AL = 7;
// Inserción real sobre el orden de las letras
const PASOS = (() => { const a = [5, 2, 7, 0, 4, 1, 6, 3], s = [[...a]]; for (let i = 1; i < 8; i++) for (let j = i; j > 0 && a[j] < a[j - 1]; j--) { [a[j], a[j - 1]] = [a[j - 1], a[j]]; s.push([...a]); } return s; })();
const ZIG = new Map([...PUNTOS].sort((a, b) => a.r - b.r || (a.r % 2 ? b.c - a.c : a.c - b.c)).map((d, i) => [d, i]));
const RANGOS = [[0, 7, 3], [4, 7, 5], [4, 4, 4]];
const PIES = [
  { n: 'Se ordena sola', d: 'Las letras empiezan revueltas y un ordenamiento por inserción las pone en su sitio.', s: 3.4,
    firma(d, p) { const t = p * (PASOS.length - 1), k = Math.min(PASOS.length - 2, Math.floor(t)), q = suave(t - k), a = PASOS[k].indexOf(d.i), b = PASOS[k + 1].indexOf(d.i), m = a !== b && p < 1; return { x: d.c + ((a + (b - a) * q) - d.i) * 6, y: d.r + (m ? Math.sin(q * Math.PI) * (b > a ? 2.2 : -2.2) : 0), c: m ? (b > a ? VIOLETA : FUCSIA) : LIMA }; },
    adorno(c, r, C, R, t) { const k = ((t * 0.12) % 1.25) * C, v = c < k ? c / C : azar(c + 3), h = 1 + Math.round(v * (R - 1)); return r >= R - h ? esc(v) : null; } },
  { n: 'Tablero encendido', d: 'El nombre se enciende columna por columna y termina con los colores de la paleta.', s: 1.8,
    firma(d, p) { const k = p * (AN + 2); return d.c > k ? null : { x: d.c, y: d.r, c: p < 1 && k - d.c < 2 ? '#fff' : esc(d.c / AN) }; },
    adorno(c, r, C, R, t) { return r !== R - 1 && r !== R - 2 ? null : azar(c * 7 + r + Math.floor(t * 3 + azar(c) * 9)) > 0.25 ? esc(c / C) : null; } },
  { n: 'Letrero luminoso', d: 'Entra desplazándose desde la derecha, como el letrero de un bus.', s: 2.6,
    firma(d, p) { const x = d.c + Math.round((1 - p) * AN); return x >= AN ? null : { x, y: d.r, c: LIMA }; },
    adorno(c, r, C, R, t) { const v = (c + Math.floor(t * 9) * -1 - (r < 3 ? r : 5 - r)) % 12; return ((v % 12) + 12) % 12 < 3 ? esc(c / C) : null; } },
  { n: 'Búsqueda binaria', d: 'Descarta mitades hasta encontrar la letra z y entonces se enciende todo.', s: 3,
    firma(d, p) { if (p > 0.86) return { x: d.c, y: d.r, c: LIMA }; const [a, b, m] = RANGOS[Math.min(2, Math.floor(p / 0.287))]; return { x: d.c, y: d.r, c: d.i === m ? (a === b ? LIMA : FUCSIA) : d.i >= a && d.i <= b ? VIOLETA : '#3a3050' }; },
    adorno(c, r, C, R, t) { let a = 0, b = C; const f = (t * 0.45) % 1, k = Math.floor(f * 7), o = Math.floor(t * 0.45); for (let i = 0; i < Math.min(k, r); i++) { const m = (a + b) / 2; if (azar(o * 9 + i) > 0.5) a = m; else b = m; } return r <= k && c >= Math.floor(a) && c < Math.max(Math.ceil(b), Math.floor(a) + 1) ? ESCALA[r] : null; } },
  { n: 'El camino', d: 'Una luz recorre el nombre en zigzag, como el logo, y va dejando su rastro.', s: 3.2,
    firma(d, p) { const k = p * (PUNTOS.length + 9), v = k - ZIG.get(d); return v < 0 ? null : { x: d.c, y: d.r, c: p < 1 && v < 9 ? (v < 2 ? '#fff' : FUCSIA) : LIMA }; },
    adorno(c, r, C, R, t) { const m = c % 4, e = m === 0 || (m === 1 && r === R - 1) || m === 2 || (m === 3 && r === 0); if (!e) return null; const b = Math.floor(c / 4) * 14, o = b + (m === 0 ? r : m === 1 ? 6 : m === 2 ? 12 - r : 13), T = (C / 4) * 14, h = (t * 90) % (T * 1.25); return o <= h ? (h - o < 10 ? '#fff' : esc(o / T)) : null; } },
  { n: 'Onda BFS', d: 'Una onda sale del centro y enciende cada punto que toca.', s: 2,
    firma(d, p) { const v = p * 28 - Math.hypot(d.c - 23, (d.r - 3) * 1.6); return v < 0 ? null : { x: d.c, y: d.r, c: p < 1 && v < 3 ? FUCSIA : p < 1 && v < 7 ? VIOLETA : LIMA }; },
    adorno(c, r, C, R, t) { const v = Math.hypot(c - C / 2, (r - R / 2) * 1.5) - t * 11, k = ((v % 24) + 24) % 24; return k < 6 ? ESCALA[Math.floor(k)] : null; } },
  { n: 'Lluvia de puntos', d: 'Los puntos caen desde arriba y se acomodan hasta formar el nombre.', s: 2.6,
    firma(d, p) { const e = azar(d.c * 13 + d.r) * 0.35 + (6 - d.r) * 0.04, q = suave((p - e) / 0.4); return p < e ? null : { x: d.c, y: d.r - (1 - q) * 11, c: q < 1 ? esc(azar(d.c + d.r * 5)) : LIMA }; },
    adorno(c, r, C, R, t) { if (r === R - 1) return esc(c / C); const v = Math.floor(t * (4 + azar(c) * 6) + azar(c + 50) * 30) % 14; return r === v ? esc(c / C) : null; } },
  { n: 'Mezcla', d: 'Dos grupos de letras, uno arriba y otro abajo, se intercalan como en el ordenamiento de la portada.', s: 2.4,
    firma(d, p) { const q = suave((p - d.i * 0.09) / 0.32), u = d.i % 2; return { x: d.c, y: d.r + (u ? 1 : -1) * (1 - q) * 9, c: q >= 1 ? LIMA : u ? FUCSIA : VIOLETA }; },
    adorno(c, r, C, R, t) { const u = c % 2, k = (Math.sin(t * 1.2) + 1) / 2, h = Math.round(1 + k * (R - 1)); return u ? (r < h ? FUCSIA : null) : r >= R - h ? VIOLETA : null; } },
  { n: 'Ecualizador', d: 'Las barras bailan con todos los colores y de pronto se convierten en el nombre.', s: 3,
    libre(p, t) { if (p >= 0.72) return null; const o = []; for (let c = 0; c < AN; c++) { const h = 1 + Math.round((Math.sin(t * 7 + c * 0.55) * Math.sin(t * 3.1 + c * 0.21) + 1) / 2 * 6); for (let y = 0; y < h; y++) o.push({ x: c, y: 6 - y, c: esc(h / 7.01) }); } return o; },
    firma(d, p) { return p < 0.72 ? null : { x: d.c, y: d.r, c: p < 0.8 ? '#fff' : LIMA }; },
    adorno(c, r, C, R, t) { const v = (Math.sin(t * 2.2 + c * 0.33) * Math.sin(t * 1.3 + c * 0.11) + 1) / 2, h = 1 + Math.round(v * (R - 1)); return r >= R - h ? esc((R - 1 - r) / (R - 1) * 0.99) : null; } },
  { n: 'Lupa', d: 'Una lupa recorre el nombre: agranda cada letra y la deja encendida.', s: 2.6,
    firma(d, p) { const h = p * (AN + 14) - 7, v = Math.abs(d.c - h); return { x: d.c, y: d.r, g: p < 1 && v < 5 ? 1.7 - v * 0.14 : 1, c: p < 1 && v < 5 ? FUCSIA : d.c < h ? LIMA : '#54308a' }; },
    adorno(c, r, C, R, t) { const h = (t * 26) % (C * 1.3), v = h - c; return r === 3 ? (v >= 0 && v < 18 ? '#fff' : c < h ? esc(c / C) : '#3a3050') : v >= 0 && v < 8 && Math.abs(r - 3) <= 2 - v / 4 ? FUCSIA : null; } },
];
function montaPie(caja, P) {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches, [ca, cf] = caja.querySelectorAll('canvas'), R = 6; let visto = false, t0 = 0;
  const lienzo = (cv) => { const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; };
  const pt = (x, a, b, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  const pinta = (t) => {
    let [x, w, h] = lienzo(ca); const s = h / R, C = Math.floor(w / s); for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) { const k = P.adorno(c, r, C, R, t); pt(x, (c + 0.5) * s, (r + 0.5) * s, k ? s * 0.38 : s * 0.12, k || '#4a4358'); }
    [x, w, h] = lienzo(cf); const u = w / (AN + 2), oy = (h - AL * u) / 2, p = quieto ? 1 : Math.min(1, (t % (P.s + 3.2)) / P.s), l = P.libre?.(p, t);
    for (let c = 0; c < AN; c++) for (let r = 0; r < AL; r++) pt(x, (c + 1.5) * u, oy + (r + 0.5) * u, u * 0.1, '#5b5468');
    if (l) l.forEach((o) => pt(x, (o.x + 1.5) * u, oy + (o.y + 0.5) * u, u * 0.44, o.c)); else for (const d of PUNTOS) { const o = P.firma(d, p); if (o) pt(x, (o.x + 1.5) * u, oy + (o.y + 0.5) * u, u * 0.44 * (o.g || 1), o.c); }
  };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !visto) { t0 = performance.now(); visto = true; pinta(quieto ? 3 : 0); if (!quieto) requestAnimationFrame(b); } else if (!e.isIntersecting) visto = false; }).observe(caja);
  const b = (t) => { if (!visto) return; pinta(Math.max(0, t - t0) / 1000); requestAnimationFrame(b); }; new ResizeObserver(() => quieto && pinta(3)).observe(caja);
}
// Elegido el 2026-12-21: la firma 7 (Lluvia de puntos), más pequeña, con la franja 3 (Letrero luminoso)
const PIE_ELEGIDO = { ...PIES[6], adorno: PIES[2].adorno };
const pieHTML = () => `<footer class="pie-pt"><canvas class="franja" aria-hidden="true"></canvas><div class="pp-filas"><div><p class="pp-lema"><b>domina<em>.algoritmos</em></b> · Algoritmos y estructuras de datos en español, gratis y paso a paso. Tu progreso se guarda solo en este navegador.</p><p class="pp-lic">Código con licencia <a>MIT</a> · contenido con licencia <a>CC BY 4.0</a></p><p class="pp-autor">Creado por <canvas class="pp-firma" role="img" aria-label="@renzoov"></canvas><a class="pp-gh" title="Código en GitHub"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a></p></div><nav aria-label="Enlaces del pie"><a>Tabla de costos</a><a>Diccionario</a><a>Problemas</a><a>Mi progreso</a><a>Buscar</a><a>Reportar un problema</a></nav></div></footer>`;
