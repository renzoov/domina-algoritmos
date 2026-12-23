// Gráficos de la sección 0. Cada función calcula de verdad los pasos y devuelve una lámina por paso.
// Aquí no se toca la página: así se prueban en pruebas/historia.test.ts. Los muestra src/scripts/laminas.ts.
import { AMARILLO, CELESTE, FUCSIA, LIMA, VIOLETA, celdas, svg, type Lamina } from './base.ts';

const COLORES = [VIOLETA, FUCSIA, CELESTE, AMARILLO];

/* 0.1 · Euclides: cubrir un rectángulo con los cuadrados más grandes que caben */
export function euclides(a: number, b: number): Lamina[] {
  if (a < b) [a, b] = [b, a];
  const w0 = a, h0 = b, borde = a / 260;
  const dibujo = (dentro: string) => svg(`${-borde} ${-borde} ${w0 + 2 * borde} ${h0 + 2 * borde}`, `<rect width="${w0}" height="${h0}" fill="#1a1524" stroke="#fff" stroke-width="${borde}"/>${dentro}`, 'ancho');
  const laminas: Lamina[] = [{ html: dibujo(''), frase: `Un rectángulo de ${a} por ${b}. ¿Cuál es el cuadrado más grande que lo cubre entero, sin huecos?` }];
  let x = 0, y = 0, w = a, h = b, hechos = '';
  for (let k = 0; w > 0 && h > 0; k++) {
    const largo = Math.max(w, h), lado = Math.min(w, h), q = Math.floor(largo / lado), resto = largo % lado;
    for (let i = 0; i < q; i++) {
      hechos += `<rect x="${x}" y="${y}" width="${lado}" height="${lado}" fill="${COLORES[k % 4]}" fill-opacity=".55" stroke="#060508" stroke-width="${borde}"/>`;
      if (lado > w0 / 16) hechos += `<text x="${x + lado / 2}" y="${y + lado / 2}" font-size="${Math.min(lado / 2.6, w0 / 14)}">${lado}</text>`;
      if (w >= h) { x += lado; w -= lado; } else { y += lado; h -= lado; }
    }
    const caben = q === 1 ? `Cabe 1 cuadrado de ${lado}` : `Caben ${q} cuadrados de ${lado}`;
    laminas.push({ html: dibujo(hechos), frase: resto ? `${largo} = ${q} × ${lado} + ${resto}. ${caben} y sobra una franja de ${resto}.` : `${largo} = ${q} × ${lado}. ${caben} y no sobra nada: aquí termina.` });
    if (!resto) {
      const trama = `<defs><pattern id="cuadricula" width="${lado}" height="${lado}" patternUnits="userSpaceOnUse"><rect width="${lado}" height="${lado}" fill="${LIMA}" stroke="#060508" stroke-width="${Math.min(borde * 2, lado / 5)}"/></pattern></defs><rect width="${w0}" height="${h0}" fill="url(#cuadricula)"/>`;
      laminas.push({ html: dibujo(trama), frase: lado === 1 ? `El máximo común divisor de ${a} y ${b} es 1: no comparten ningún divisor mayor.` : `El máximo común divisor de ${a} y ${b} es ${lado}: con cuadrados de ${lado} se cubre todo el rectángulo.` });
    }
  }
  return laminas;
}

/* 0.2 · Al-Juarismi: completar el cuadrado en x² + bx = c, con b par */
export function completarCuadrado(b: number, c: number): Lamina[] {
  const m = b / 2, lado = Math.sqrt(c + m * m), x = lado - m;
  const an = x + b, al = lado, f = an / 17;
  const r = (px: number, py: number, w: number, h: number, color: string, t: string, extra = '') => `<rect x="${px}" y="${py}" width="${w}" height="${h}" fill="${color}" fill-opacity=".5" stroke="${color}" stroke-width="${an / 220}" ${extra}/><text x="${px + w / 2}" y="${py + h / 2}" font-size="${f}">${t}</text>`;
  const d = (dentro: string, ancho = al) => svg(`${(ancho - an) / 2 - .2} -.2 ${an + .4} ${al + .4}`, dentro, 'ancho');
  const base = r(0, 0, x, x, LIMA, 'x²') + r(x, 0, m, x, VIOLETA, `${m}x`) + r(0, x, x, m, VIOLETA, `${m}x`);
  return [
    { html: d(r(0, 0, x, x, LIMA, 'x²') + r(x, 0, b, x, VIOLETA, `${b}x`), an), frase: `El problema: un cuadrado y ${b} de sus raíces suman ${c}. Es decir, x² + ${b}x = ${c}.` },
    { html: d(base), frase: `Parte en dos el rectángulo: quedan dos de ${m}x. Pon uno a la derecha y otro abajo. El área sigue siendo ${c}.` },
    { html: d(base + r(x, x, m, m, FUCSIA, '?', `stroke-dasharray="${an / 40}"`)), frase: `Falta una esquina para tener un cuadrado completo. Mide ${m} por ${m}.` },
    { html: d(base + r(x, x, m, m, AMARILLO, String(m * m))), frase: `Agrega esa esquina: ${m} × ${m} = ${m * m}. Ahora el área total es ${c} + ${m * m} = ${c + m * m}.` },
    { html: d(r(0, 0, lado, lado, LIMA, `${lado} × ${lado}`)), frase: `Un cuadrado de área ${c + m * m} tiene ${lado} de lado.` },
    { html: d(r(0, 0, x, x, LIMA, `x = ${x}`) + r(x, 0, m, x, VIOLETA, '') + r(0, x, x, m, VIOLETA, '') + r(x, x, m, m, AMARILLO, '')), frase: `Ese lado es x + ${m}, así que x = ${lado} − ${m} = ${x}. Compruébalo: ${x * x} + ${b * x} = ${c}.` },
  ];
}

/* 0.3 · Las primeras siete operaciones del programa de Ada Lovelace, con la división en el orden correcto */
export function notaG(n: number): Lamina[] {
  const v: Record<string, string> = { V1: '1', V2: '2', V3: String(n), V4: '0', V5: '0', V6: '0', V10: '0', V11: '0', V13: '0' };
  const mcd = (a: number, b: number): number => (b ? mcd(b, a % b) : a);
  const fr = (a: number, b: number) => { const g = mcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}`; };
  const ops: [string, string[], string, string][] = [
    ['V2 × V3', ['V4', 'V5', 'V6'], String(2 * n), `Multiplica 2 por n y guarda ${2 * n} en tres columnas a la vez.`],
    ['V4 − V1', ['V4'], String(2 * n - 1), `Resta 1 a la primera copia: queda ${2 * n - 1}.`],
    ['V5 + V1', ['V5'], String(2 * n + 1), `Suma 1 a la segunda copia: queda ${2 * n + 1}.`],
    ['V4 ÷ V5', ['V11'], fr(2 * n - 1, 2 * n + 1), `Divide las dos. En la tabla impresa en 1843, esta división aparece al revés: V5 ÷ V4.`],
    ['V11 ÷ V2', ['V11'], fr(2 * n - 1, 2 * (2 * n + 1)), 'Divide el resultado entre 2 y lo guarda en la misma columna.'],
    ['V13 − V11', ['V13'], `−${fr(2 * n - 1, 2 * (2 * n + 1))}`, 'Lo resta de la columna donde se acumula la suma, que empezó en 0.'],
    ['V3 − V1', ['V10'], String(n - 1), `Calcula cuántas vueltas faltan: ${n - 1}. Con ese contador, la máquina decide si repite.`],
  ];
  const pinta = (op: string, cambian: string[]) => `<p class="operacion">${op}</p><div class="columnas">${Object.entries(v).map(([k, x]) => `<span data-e="${cambian.includes(k) ? 'actual' : ''}"><small>${k}</small>${x}</span>`).join('')}</div>`;
  const laminas: Lamina[] = [{ html: pinta('Al empezar', []), frase: `Cada columna de la máquina guarda un número. Empezamos con 1, 2 y n = ${n}.` }];
  ops.forEach(([op, destino, valor, frase], i) => {
    destino.forEach((k) => { v[k] = valor; });
    laminas.push({ html: pinta(`${i + 1}. ${op} → ${destino.join(', ')}`, destino), frase });
  });
  return laminas;
}

/* 0.4 · Máquina de Turing que suma 1 a un número binario */
export function sumaUno(binario: string): Lamina[] {
  const cinta = ['', ...binario, ''], laminas: Lamina[] = [];
  let i = 1, estado = 'buscar';
  const foto = (frase: string) => laminas.push({
    html: `<p class="operacion">Estado: ${estado}</p>${celdas(cinta.map((t, j) => ({ t: t || '␣', e: j === i ? (estado === 'fin' ? 'encontrado' : 'actual') : t ? '' : 'vacia' })), 'cinta')}`, frase });
  foto(`La cinta tiene ${binario} y el cabezal mira la primera cifra. Primero hay que llegar al final.`);
  while (cinta[i]) { i++; foto(cinta[i] ? `Lee ${cinta[i - 1]}: no cambia nada y avanza.` : `Lee ${cinta[i - 1]} y avanza. Ahora la casilla está vacía: el número terminó.`); }
  estado = 'sumar'; i--;
  foto('Pasa al estado «sumar» y retrocede una casilla.');
  while (cinta[i] === '1') { cinta[i] = '0'; i--; foto('Había un 1: escribe 0, se lleva 1 y retrocede.'); }
  const vacia = !cinta[i];
  cinta[i] = '1'; estado = 'fin';
  foto(`${vacia ? 'La casilla está vacía' : 'Hay un 0'}: escribe 1 y se detiene. ${parseInt(binario, 2)} + 1 = ${parseInt(cinta.join(''), 2)}.`);
  return laminas;
}

/* 0.5 · Von Neumann: mezclar dos listas ya ordenadas */
export function mezclar(a: number[], b: number[]): Lamina[] {
  const salida: number[] = [], laminas: Lamina[] = [];
  let i = 0, j = 0;
  const foto = (frase: string) => laminas.push({
    html: `<div class="mezcla"><b>A</b>${celdas(a.map((t, k) => ({ t, e: k < i ? 'descartado' : k === i && j < b.length ? 'actual' : '' })))}<b>B</b>${celdas(b.map((t, k) => ({ t, e: k < j ? 'descartado' : k === j && i < a.length ? 'actual' : '' })))}<b>Salida</b>${celdas(Array.from({ length: a.length + b.length }, (_, k) => ({ t: salida[k] ?? '·', e: k < salida.length ? 'encontrado' : 'vacia' })))}</div>`, frase });
  foto('Dos listas, cada una ya ordenada. Solo hace falta comparar los primeros de cada una.');
  while (i < a.length && j < b.length) {
    const [x, y] = [a[i], b[j]], deA = x <= y;
    salida.push(deA ? a[i++] : b[j++]);
    foto(`¿${x} o ${y}? ${x === y ? 'Son iguales: pasa el de A' : `Pasa el ${Math.min(x, y)}, que es menor`}.`);
  }
  const quedan = i < a.length ? a.slice(i) : b.slice(j), cual = i < a.length ? 'A' : 'B';
  const comparaciones = salida.length;
  salida.push(...quedan); i = a.length; j = b.length;
  foto(`La otra lista se acabó: lo que queda de ${cual} pasa entero, porque ya está ordenado. Fueron ${comparaciones} comparaciones para ${salida.length} números.`);
  return laminas;
}

/* 0.6 · Dijkstra en un mapa pequeño */
const LUGARES: Record<string, [number, number]> = { A: [40, 110], B: [150, 40], C: [150, 180], D: [290, 40], E: [290, 180], F: [400, 110] };
const CALLES: [string, string, number][] = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 7], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]];
export function dijkstra(origen = 'A', destino = 'F'): Lamina[] {
  const dist: Record<string, number> = Object.fromEntries(Object.keys(LUGARES).map((k) => [k, k === origen ? 0 : Infinity]));
  const antes: Record<string, string> = {}, listos = new Set<string>(), laminas: Lamina[] = [];
  const foto = (frase: string, actual = '', camino: string[] = []) => {
    const enCamino = (a: string, b: string) => camino.some((x, i) => (x === a && camino[i + 1] === b) || (x === b && camino[i + 1] === a));
    const lineas = CALLES.map(([a, b, km]) => { const [x1, y1] = LUGARES[a], [x2, y2] = LUGARES[b], si = enCamino(a, b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${si ? LIMA : '#6d6480'}" stroke-width="${si ? 6 : 2.5}"/><circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="11" fill="#0b090f"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2}" font-size="14">${km}</text>`; }).join('');
    const nodos = Object.entries(LUGARES).map(([k, [x, y]]) => { const relleno = camino.includes(k) || k === actual ? LIMA : listos.has(k) ? '#4a2a78' : '#0b090f'; return `<circle cx="${x}" cy="${y}" r="20" fill="${relleno}" stroke="${listos.has(k) ? LIMA : VIOLETA}" stroke-width="2.5"/><text x="${x}" y="${y}" font-size="17" fill="${relleno === LIMA ? '#141f00' : '#fff'}">${k}</text><text x="${x}" y="${y + (y < 150 ? -31 : 32)}" font-size="15" fill="${AMARILLO}">${dist[k] === Infinity ? '?' : dist[k]}</text>`; }).join('');
    laminas.push({ html: svg('5 -8 430 236', lineas + nodos, 'mapa'), frase });
  };
  foto(`Queremos ir de ${origen} a ${destino}. El número de cada calle son kilómetros; el amarillo, lo mejor que sabemos hasta ahora.`);
  while (!listos.has(destino)) {
    const u = Object.keys(dist).filter((k) => !listos.has(k)).sort((a, b) => dist[a] - dist[b])[0];
    listos.add(u);
    const mejoras: string[] = [];
    if (u !== destino) for (const [a, b, km] of CALLES) {
      const v = a === u ? b : b === u ? a : '';
      if (v && !listos.has(v) && dist[u] + km < dist[v]) { mejoras.push(dist[v] === Infinity ? `${v} queda en ${dist[u] + km}` : `${v} baja de ${dist[v]} a ${dist[u] + km}`); dist[v] = dist[u] + km; antes[v] = u; }
    }
    if (u === destino) break;
    foto(`El más cercano sin visitar es ${u}, a ${dist[u]}. Desde ahí, ${mejoras.length ? mejoras.join(' y ') : 'nada mejora'}.`, u);
  }
  const camino = [destino];
  while (camino[0] !== origen) camino.unshift(antes[camino[0]]);
  foto(`${destino} es el más cercano que queda, a ${dist[destino]}: ya no puede mejorar. El camino es ${camino.join(' → ')}.`, '', camino);
  return laminas;
}

/* 0.7 · Knuth: ¿cuántas veces cambia el máximo al recorrer una lista? */
export function cambiosDeMaximo(lista: number[]): number[] {
  const donde: number[] = [];
  let mayor = lista[0];
  for (let i = 1; i < lista.length; i++) if (lista[i] > mayor) { mayor = lista[i]; donde.push(i); }
  return donde;
}
/** Promedio exacto con n números distintos en un orden al azar: 1/2 + 1/3 + … + 1/n */
export const cambiosEsperados = (n: number) => Array.from({ length: n - 1 }, (_, i) => 1 / (i + 2)).reduce((a, b) => a + b, 0);

/* 0.8 · P contra NP: elegir números que sumen exactamente la meta */
export function buscaSuma(numeros: number[], meta: number): { intentos: number; elegidos: boolean[] | null } {
  const total = 2 ** numeros.length;
  for (let m = 0; m < total; m++) {
    const elegidos = numeros.map((_, i) => Boolean((m >> i) & 1));
    if (numeros.reduce((a, x, i) => a + (elegidos[i] ? x : 0), 0) === meta) return { intentos: m + 1, elegidos };
  }
  return { intentos: total, elegidos: null };
}
export function duracion(segundos: number): string {
  if (segundos < 1) return 'menos de un segundo';
  const unidades: [number, string, string][] = [[31_557_600, 'año', 'años'], [86_400, 'día', 'días'], [3_600, 'hora', 'horas'], [60, 'minuto', 'minutos'], [1, 'segundo', 'segundos']];
  const [u, uno, varios] = unidades.find(([x]) => segundos >= x)!, n = Math.round(segundos / u);
  if (n >= 1e6) { const m = Math.round(n / 1e6); return m === 1 ? '1 millón de años' : `${String(m).replace(/\B(?=(\d{3})+$)/g, ' ')} millones de años`; }
  return `${String(n).replace(/\B(?=(\d{3})+$)/g, ' ')} ${n === 1 ? uno : varios}`;
}

/* 0.9 · PageRank en una web de cuatro páginas */
const ENLACES: Record<string, string[]> = { A: ['B', 'C'], B: ['C'], C: ['A'], D: ['C'] };
export function pagerank(vueltas = 12, d = .85): { valores: Record<string, number>; laminas: Lamina[] } {
  const ks = Object.keys(ENLACES), lugar: Record<string, [number, number]> = { A: [70, 60], B: [350, 60], C: [210, 130], D: [350, 215] };
  let pr: Record<string, number> = Object.fromEntries(ks.map((k) => [k, 1 / ks.length]));
  const laminas: Lamina[] = [];
  const radio = (k: string) => 14 + 52 * pr[k];
  const foto = (frase: string) => {
    const flechas = ks.flatMap((a) => ENLACES[a].map((b) => { const [x1, y1] = lugar[a], [x2, y2] = lugar[b], l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, s = 7, f = radio(b) + 11; return `<line x1="${x1 + ux * radio(a) - uy * s}" y1="${y1 + uy * radio(a) + ux * s}" x2="${x2 - ux * f - uy * s}" y2="${y2 - uy * f + ux * s}" stroke="#a89cc0" stroke-width="2" marker-end="url(#punta)"/>`; })).join('');
    const nodos = ks.map((k) => { const [x, y] = lugar[k], primera = ks.every((o) => pr[o] <= pr[k]) && ks.some((o) => pr[o] < pr[k]); return `<circle cx="${x}" cy="${y}" r="${radio(k)}" fill="${primera ? LIMA : '#4a2a78'}"/><text x="${x}" y="${y}" font-size="17" fill="${primera ? '#141f00' : '#fff'}">${k}</text><text x="${x + (x > 300 ? 1 : -1) * (radio(k) + 26) * (k === 'C' ? 0 : 1)}" y="${y + (k === 'C' ? radio(k) + 16 : 0)}" font-size="15" fill="${AMARILLO}">${Math.round(pr[k] * 100)} %</text>`; }).join('');
    laminas.push({ html: svg('-10 0 440 250', `<defs><marker id="punta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#a89cc0"/></marker></defs>${flechas}${nodos}`, 'mapa'), frase });
  };
  foto('Cuatro páginas con la misma importancia: 25 % cada una. Las flechas son enlaces.');
  for (let v = 1; v <= vueltas; v++) {
    const nuevo: Record<string, number> = Object.fromEntries(ks.map((k) => [k, (1 - d) / ks.length]));
    for (const a of ks) for (const b of ENLACES[a]) nuevo[b] += (d * pr[a]) / ENLACES[a].length;
    pr = nuevo;
    if (v <= 4) foto(v === 1 ? 'Vuelta 1: cada página reparte su importancia entre las que enlaza. A C la enlazan tres.' : v === 2 ? 'Vuelta 2: A sube, y solo la enlaza C. Es que un enlace de una página importante vale más.' : `Vuelta ${v}: se vuelve a repartir y los números se van asentando.`);
  }
  foto(`Tras ${vueltas} vueltas casi no cambian. C es la más importante; a D nadie la enlaza y queda última.`);
  return { valores: pr, laminas };
}

/* 0.10 · Una entrevista de 45 minutos. El reparto es orientativo */
export const ETAPAS = [
  { nombre: 'Presentarse', minutos: 5, frase: 'Saludos y una charla breve. Sirve para bajar los nervios.' },
  { nombre: 'Entender', minutos: 5, frase: 'Lee el problema, repítelo con tus palabras y pregunta: ¿puede estar vacío?, ¿hay repetidos?, ¿qué tamaño tiene?' },
  { nombre: 'Pensar', minutos: 10, frase: 'Resuelve un ejemplo a mano. Di una primera solución, aunque sea lenta, y cuánto cuesta. Después, mejórala.' },
  { nombre: 'Programar', minutos: 15, frase: 'Escribe el código contando lo que haces. Usa nombres claros y funciones cortas.' },
  { nombre: 'Probar', minutos: 5, frase: 'Recorre tu código con un ejemplo y con los casos borde, antes de que te lo pidan.' },
  { nombre: 'Preguntar', minutos: 5, frase: 'Ahora preguntas tú: por el equipo, el trabajo diario o lo que quieras saber.' },
];
export function entrevista(): Lamina[] {
  let desde = 0;
  return ETAPAS.map((e, i) => {
    const html = `<p class="operacion">Minuto ${desde} a ${desde + e.minutos}: ${e.nombre}</p><div class="minutos">${ETAPAS.map((x, j) => `<span style="flex:${x.minutos}">${Array.from({ length: x.minutos }, () => `<i data-e="${j === i ? 'actual' : j < i ? 'hecho' : ''}"></i>`).join('')}</span>`).join('')}</div>`;
    desde += e.minutos;
    return { html, frase: e.frase };
  });
}
