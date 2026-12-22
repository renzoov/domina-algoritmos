// Dibujos hechos con puntos: la lluvia del fondo, la firma del pie y el tablero de la portada.
export const ESCALA = ['#5a14ff', '#8a2cff', '#c41fff', '#ff2fa0', '#ffd500', '#b6ff00'];
const LIMA = '#b6ff00';
export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const tono = (v: number) => ESCALA[Math.max(0, Math.min(5, Math.floor(v * 6)))];
const azar = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

/** Ajusta el lienzo a la pantalla y devuelve su contexto y su tamaño en píxeles de CSS */
export function prepara(cv: HTMLCanvasElement) {
  const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  const x = cv.getContext('2d')!;
  x.setTransform(d, 0, 0, d, 0, 0);
  x.clearRect(0, 0, w, h);
  return { x, w, h };
}
export const punto = (x: CanvasRenderingContext2D, a: number, b: number, r: number, c: string) => { if (r <= 0) return; x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };

/** Brillo máximo de cada color de ESCALA en el fondo, para que cualquier texto encima conserve un contraste de 4,5 */
const BRILLO = [0.22, 0.17, 0.15, 0.13, 0.07, 0.06];
export function lluvia(cv: HTMLCanvasElement) {
  const S = 26;
  const pinta = (t: number) => {
    const { x, w, h } = prepara(cv), C = Math.ceil(w / S), R = Math.ceil(h / S);
    for (let c = 0; c < C; c++) {
      if (azar(c + 90) <= 0.45) continue;
      const cabeza = (t * (3 + azar(c) * 6) + azar(c + 40) * 60) % (R + 24);
      for (let r = Math.max(0, Math.ceil(cabeza - 8)); r <= Math.min(R - 1, cabeza); r++) {
        const v = cabeza - r;
        x.globalAlpha = BRILLO[Math.min(5, Math.floor((c / C) * 6))] * Math.max(0, 1 - v / 8);
        punto(x, (c + 0.5) * S, (r + 0.5) * S, (0.3 - v * 0.02) * S, tono(c / C));
      }
    }
    x.globalAlpha = 1;
  };
  anima(cv, pinta, 33);
}

/** Repite `pinta` mientras el lienzo se ve. Con «reducir movimiento», lo pinta una sola vez */
function anima(cv: HTMLElement, pinta: (t: number) => void, cada: number) {
  if (quieto()) { new ResizeObserver(() => pinta(4)).observe(cv); return; }
  let id = 0, inicio = 0, antes = 0;
  const bucle = (t: number) => { id = requestAnimationFrame(bucle); if (t - antes < cada) return; antes = t; pinta(Math.max(0, t - inicio) / 1000); };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(id); if (e.isIntersecting) { inicio = performance.now(); id = requestAnimationFrame(bucle); } }).observe(cv);
}

const LETRAS: Record<string, string> = { '@': '01110 10001 10111 10101 10111 10000 01110', r: '00000 00000 10110 11001 10000 10000 10000', e: '00000 00000 01110 10001 11111 10000 01110', n: '00000 00000 10110 11001 10001 10001 10001', z: '00000 00000 11111 00010 00100 01000 11111', o: '00000 00000 01110 10001 10001 10001 01110', v: '00000 00000 10001 10001 10001 01010 00100' };
const FIRMA = [...'@renzoov'].flatMap((l, i) => LETRAS[l].split(' ').flatMap((f, r) => [...f].flatMap((b, c) => (b === '1' ? [{ c: i * 6 + c, r }] : []))));

/** Firma del pie: los puntos caen y se acomodan hasta formar el nombre */
export function firma(cv: HTMLCanvasElement) {
  const ANCHO = 47, ALTO = 7, DURA = 2.6;
  anima(cv, (t) => {
    const { x, w, h } = prepara(cv), u = w / (ANCHO + 2), oy = (h - ALTO * u) / 2, p = quieto() ? 1 : Math.min(1, (t % (DURA + 3.2)) / DURA);
    for (let c = 0; c < ANCHO; c++) for (let r = 0; r < ALTO; r++) punto(x, (c + 1.5) * u, oy + (r + 0.5) * u, u * 0.1, '#5b5468');
    for (const d of FIRMA) {
      const e = azar(d.c * 13 + d.r) * 0.35 + (6 - d.r) * 0.04;
      if (p < e) continue;
      const q = 1 - (1 - Math.min(1, (p - e) / 0.4)) ** 3;
      punto(x, (d.c + 1.5) * u, oy + (d.r - (1 - q) * 11 + 0.5) * u, u * 0.44, q < 1 ? tono(azar(d.c + d.r * 5)) : LIMA);
    }
  }, 16);
}

/** Franja del pie: un letrero luminoso con flechas que avanzan */
export function letrero(cv: HTMLCanvasElement) {
  const R = 6;
  anima(cv, (t) => {
    const { x, w, h } = prepara(cv), s = h / R, C = Math.floor(w / s);
    for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) {
      const v = (((c - Math.floor(t * 9) - (r < 3 ? r : 5 - r)) % 12) + 12) % 12;
      punto(x, (c + 0.5) * s, (r + 0.5) * s, s * (v < 3 ? 0.38 : 0.12), v < 3 ? tono(c / C) : '#4a4358');
    }
  }, 33);
}
