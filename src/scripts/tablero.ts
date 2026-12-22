// Tablero de la portada: un ordenamiento por mezcla de verdad, dibujado con puntos.
import { ESCALA, prepara, punto, quieto } from './puntos';
const N = 46, FILAS = 25, MS = 60;
const caja = document.querySelector<HTMLElement>('[data-tablero]')!;
const cv = caja.querySelector('canvas')!, dice = caja.querySelector('[data-dice]')!, cuenta = caja.querySelector('[data-cuenta]')!, boton = caja.querySelector<HTMLElement>('[data-para]')!;
let a: number[] = [], rango = [0, N - 1], actual = -1, comparaciones = 0, listo = false, paso: Generator<void>;

function* mezcla(l: number, h: number): Generator<void> {
  if (l >= h) return;
  const m = (l + h) >> 1;
  yield* mezcla(l, m);
  yield* mezcla(m + 1, h);
  const t = a.slice(l, h + 1);
  let i = 0, j = m + 1 - l;
  for (let k = l; k <= h; k++) {
    const izquierda = j > h - l || (i <= m - l && (comparaciones++, t[i] <= t[j]));
    a[k] = izquierda ? t[i++] : t[j++];
    rango = [l, h]; actual = k;
    yield;
  }
}
function nueva() {
  a = Array.from({ length: N }, (_, i) => 1 + Math.round((i / (N - 1)) * (FILAS - 2)));
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  comparaciones = 0; listo = false; actual = -1; rango = [0, N - 1]; paso = mezcla(0, N - 1);
}
function pinta() {
  const { x, w, h } = prepara(cv), s = Math.min((w - 20) / N, (h - 16) / FILAS), ox = (w - s * N) / 2, oy = (h + s * FILAS) / 2;
  for (let i = 0; i < N; i++) for (let y = 0; y < FILAS; y++) {
    const on = y < a[i], dentro = i >= rango[0] && i <= rango[1];
    const color = !on ? 'rgba(255,255,255,.1)' : !listo && i === actual ? '#b6ff00' : !listo && dentro ? '#ffffff' : ESCALA[Math.min(5, Math.floor(((a[i] - 1) / (FILAS - 1)) * 6))];
    punto(x, ox + (i + 0.5) * s, oy - (y + 0.5) * s, s * (on ? 0.4 : 0.2), color);
  }
  dice.textContent = listo ? 'Todas las mitades quedaron mezcladas en orden.' : `Mezcla las posiciones ${rango[0]} a ${rango[1]}, que ya venían ordenadas por mitades.`;
  cuenta.textContent = `${comparaciones} comparaciones`;
}
const avanza = () => { if (paso.next().done) { listo = true; } pinta(); };
let anda = !quieto(), visible = false, antes = 0;
const rotula = () => { boton.textContent = anda ? 'Pausar' : 'Reproducir'; };
const bucle = (t: number) => {
  if (!visible || !anda) return;
  requestAnimationFrame(bucle);
  if (t - antes < (listo ? 2600 : MS)) return;
  antes = t;
  if (listo) { nueva(); pinta(); } else avanza();
};
nueva();
if (!anda) for (let i = 0; i < 60; i++) paso!.next();
new ResizeObserver(pinta).observe(cv);
new IntersectionObserver(([e]) => { const antesVisible = visible; visible = e.isIntersecting; if (visible && !antesVisible) requestAnimationFrame(bucle); }).observe(cv);
boton.onclick = () => { anda = !anda; rotula(); if (anda) requestAnimationFrame(bucle); };
caja.querySelector<HTMLElement>('[data-otra]')!.onclick = () => { nueva(); pinta(); };
rotula();
