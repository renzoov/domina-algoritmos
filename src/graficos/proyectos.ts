// Gráficos de los proyectos: lo que se ve al acabar cada proyecto.
import { operacion } from './arboles.ts';
import { AMARILLO, CELESTE, LIMA, VIOLETA, svg, type Lamina } from './base.ts';
import type { Dibujo } from './lineales.ts';

const VERDE = '#00e676';

/* Proyecto 2: las barras que dibuja la página del proyecto 2 */
export function barras(cual: string, datos = [5, 2, 4, 1, 3]): Lamina[] {
  const xs = [...datos], l: Lamina[] = []; let c = 0, w = 0;
  const pinta = (frase: string, a: number[] = [], color = VIOLETA) => l.push({ html: svg('0 0 420 190', xs.map((x, i) => `<rect x="${24 + i * 76}" y="${165 - x * 28}" width="68" height="${x * 28}" fill="${a.includes(i) ? color : color === VERDE ? VERDE : VIOLETA}"/><text x="${58 + i * 76}" y="${180}" font-size="15" fill="#fff">${x}</text>`).join(''), 'mapa') + operacion(`comparaciones ${c} · cambios ${w}`), frase });
  const menor = (i: number, j: number) => { c++; const si = xs[i] < xs[j]; pinta(`compara ${i} ${j}: ${xs[i]} ${si ? 'es' : 'no es'} menor que ${xs[j]}.`, [i, j], AMARILLO); return si; }, cambia = (i: number, j: number) => { [xs[i], xs[j]] = [xs[j], xs[i]]; w++; pinta(`cambia ${i} ${j}: el ${xs[j]} y el ${xs[i]} se cambian de sitio.`, [i, j], LIMA); };
  pinta('Cinco datos, cinco barras. Cada línea que escribe tu programa será un paso.');
  if (cual === 'insercion') { for (let i = 1; i < xs.length; i++) for (let j = i; j > 0 && menor(j, j - 1); j--) cambia(j - 1, j); } else for (let i = 0; i < xs.length - 1; i++) { let m = i; for (let j = i + 1; j < xs.length; j++) if (menor(j, m)) m = j; if (m !== i) cambia(i, m); }
  pinta(`Ordenado con ${c} comparaciones y ${w} cambios.`, [], VERDE); return l;
}
/* Proyecto 4: el barrio inventado de extra/barrio.osm */
const CRUCES = Object.fromEntries(Array.from({ length: 20 }, (_, k) => { const f = Math.floor(k / 5), c = k % 5; return [100 + f * 10 + c, [f * 0.0011 + ((f + c) % 3 === 1 ? 0.0002 : 0), c * 0.001 + (f % 2 ? 0.0001 : 0)]]; })) as Record<number, [number, number]>;
const RECTAS: [number[], boolean][] = [[[100, 101, 102, 103, 104], false], [[110, 111, 112, 113, 114], true], [[120, 121, 122, 123], false], [[130, 131, 132, 133, 134], false], [[100, 110, 120, 130], false], [[132, 122, 112, 102], true], [[103, 113], false], [[104, 114, 124, 134], false], [[120, 111], false]];
const recta = (a: number, b: number) => { const g = Math.PI / 180, [x, y] = CRUCES[a], [u, v] = CRUCES[b]; return 6371000 * g * Math.hypot(u - x, (v - y) * Math.cos(12.003 * g)); };
export function mapaRuta(cual: string, a = 114, b = 110): { metros: number; mira: number; laminas: Lamina[] } {
  const sal: Record<number, [number, number][]> = {}; for (const i of Object.keys(CRUCES)) sal[+i] = []; for (const [ids, uno] of RECTAS) ids.slice(1).forEach((y, k) => { const x = ids[k], m = Math.ceil(recta(x, y)); sal[x].push([y, m]); if (!uno) sal[y].push([x, m]); });
  const falta = (i: number) => (cual === 'A*' ? Math.floor(recta(i, b)) : 0), llevo: Record<number, number> = { [a]: 0 }, viene: Record<number, number> = {}, listos: number[] = [], l: Lamina[] = [], X = (i: number) => 40 + CRUCES[i][1] * 82000, Y = (i: number) => 300 - CRUCES[i][0] * 76000;
  const dibuja = (frase: string, ruta: number[] = []) => l.push({ html: svg('0 0 420 330', RECTAS.map(([ids, uno]) => `<polyline points="${ids.map((i) => `${X(i)},${Y(i)}`).join(' ')}" fill="none" stroke="${uno ? '#00d5ff' : '#6d6480'}" stroke-width="4"/>`).join('') + (ruta.length ? `<polyline points="${ruta.map((i) => `${X(i)},${Y(i)}`).join(' ')}" fill="none" stroke="${LIMA}" stroke-width="8"/>` : '') + Object.keys(CRUCES).map((k) => +k).map((i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="${i === a || i === b ? 15 : 12}" fill="${i === a || i === b ? '#ff2fa0' : listos.includes(i) ? AMARILLO : '#1b1426'}" stroke="${VIOLETA}"/><text x="${X(i)}" y="${Y(i)}" font-size="10" fill="${listos.includes(i) && i !== a && i !== b ? '#141f00' : '#fff'}">${i}</text>`).join(''), 'mapa') + operacion(`mira ${listos.length}`), frase });
  dibuja(`De ${a} a ${b}. Las calles celestes tienen un solo sentido: por la de en medio no se puede volver.`); const cola: [number, number][] = [[falta(a), a]];
  while (cola.length) { cola.sort((x, y) => x[0] - y[0] || x[1] - y[1]); const i = cola.shift()![1]; if (listos.includes(i)) continue; listos.push(i); if (i === b) break; for (const [j, m] of sal[i]) if (llevo[i] + m < (llevo[j] ?? Infinity)) { llevo[j] = llevo[i] + m; viene[j] = i; cola.push([llevo[j] + falta(j), j]); } if (listos.length > 1) dibuja(cual === 'A*' ? `Sale ${i}: lleva ${llevo[i]} m y le faltan al menos ${falta(i)}. Suman ${llevo[i] + falta(i)}.` : `Sale ${i}, el más cercano al origen: ${llevo[i]} m.`); }
  const ruta = [b]; while (ruta[0] !== a) ruta.unshift(viene[ruta[0]]); dibuja(`Llega: ${llevo[b]} metros, mirando ${listos.length} cruces.`, ruta); return { metros: llevo[b], mira: listos.length, laminas: l };
}
/* Proyecto 6: la cuadrícula de Myers. Derecha = fuera, abajo = dentro, diagonal = igual */
export function cuadricula(a: string, b: string): { cambios: number; laminas: Lamina[] } {
  const n = a.length, m = b.length, w = 44, X = (x: number) => 50 + x * w, Y = (y: number) => 46 + y * w, l: Lamina[] = [], v: Record<number, number> = { 1: 0 }, hechos: string[] = [], de: Record<string, string> = {};
  const linea = (x: number, y: number, u: number, z: number, color: string, g: number) => `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(z)}" stroke="${color}" stroke-width="${g}"/>`;
  const fondo = [...Array(n + 1).keys()].map((x) => linea(x, 0, x, m, '#3a3148', 1.5)).join('') + [...Array(m + 1).keys()].map((y) => linea(0, y, n, y, '#3a3148', 1.5)).join('') + [...a].map((c, x) => `<text x="${X(x) + w / 2}" y="22" font-size="17" fill="#fff">${c}</text>` + [...b].map((e, y) => (c === e ? linea(x, y, x + 1, y + 1, VIOLETA, 2.5) : '')).join('')).join('') + [...b].map((c, y) => `<text x="22" y="${Y(y) + w / 2}" font-size="17" fill="#fff">${c}</text>`).join('');
  const dibuja = (frase: string, puntas: [number, number][], camino = '') => l.push({ html: svg(`0 0 ${X(n) + 30} ${Y(m) + 30}`, fondo + hechos.join('') + camino + puntas.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${AMARILLO}"/>`).join(''), 'mapa'), frase });
  dibuja(`De «${a}» (arriba) a «${b}» (a la izquierda). A la derecha se quita una letra; hacia abajo se pone. Las diagonales son letras iguales: gratis.`, [[0, 0]]);
  for (let d = 0; ; d++) {
    const puntas: [number, number][] = []; let fin = false;
    for (let k = -d; k <= d && !fin; k += 2) {
      const abajo = k === -d || (k !== d && v[k - 1] < v[k + 1]), px = abajo ? v[k + 1] : v[k - 1], py = px - (abajo ? k + 1 : k - 1); let x = abajo ? px : px + 1, y = x - k;
      if (x > n || y > m) { v[k] = x; continue; }
      if (d > 0) { hechos.push(linea(px, py, x, y, CELESTE, 4)); de[`${x},${y}`] = `${px},${py}`; }
      while (x < n && y < m && a[x] === b[y]) { hechos.push(linea(x, y, x + 1, y + 1, CELESTE, 4)); de[`${x + 1},${y + 1}`] = `${x},${y}`; x++; y++; }
      v[k] = x; puntas.push([x, y]); fin = x >= n && y >= m;
    }
    dibuja(d === 0 ? (puntas[0][0] ? `Con 0 cambios: solo las letras iguales del principio. Se llega a ${puntas[0][0]} letras.` : 'Con 0 cambios no se avanza: las primeras letras ya son distintas.') : `Con ${d} ${d === 1 ? 'cambio' : 'cambios'}: desde cada punta anterior, un paso, y después las diagonales que haya.`, puntas);
    if (fin) { let p = `${n},${m}`, camino = ''; while (de[p]) { const [x, y] = p.split(',').map(Number), [u, z] = de[p].split(',').map(Number); camino += linea(u, z, x, y, LIMA, 7); p = de[p]; } dibuja(`Hemos llegado a la esquina: ${d} cambios es el mínimo. Ese camino es el guion.`, [[n, m]], camino); return { cambios: d, laminas: l }; }
  }
}
/* Proyecto 7: generar un laberinto. Cada color es una zona unida (Kruskal) o el camino abierto (DFS) */
export function laberinto(cual: string, F = 4, C = 6, semilla = 2026): { abiertas: number; laminas: Lamina[] } {
  let s = semilla; const azar = (n: number) => (s = (s * 48271) % 2147483647) % n, N = F * C, w = 46, l: Lamina[] = [], abiertas = new Set<string>(), padre = [...Array(N).keys()], vistas = new Set([0]), pila = [0], TONOS = ['#4b2a7a', '#1d5a68', '#6a1e4f', '#5c5213', '#2d5c23', '#6b3a18', '#27406e', '#5a2a2a'];
  const vecinas = (i: number) => [i >= C ? i - C : -1, i % C < C - 1 ? i + 1 : -1, i < N - C ? i + C : -1, i % C ? i - 1 : -1].filter((j) => j >= 0), jefe = (i: number): number => (padre[i] === i ? i : jefe(padre[i])), linea = (x: number, y: number, u: number, z: number) => `<line x1="${8 + x * w}" y1="${8 + y * w}" x2="${8 + u * w}" y2="${8 + z * w}" stroke="${VIOLETA}" stroke-width="3.5"/>`;
  const cuantas = () => { const n: Record<number, number> = {}; for (let i = 0; i < N; i++) n[jefe(i)] = (n[jefe(i)] ?? 0) + 1; return n; };
  const dibuja = (frase: string, aqui = -1) => { const n = cuantas(); let h = ''; for (let i = 0; i < N; i++) { const f = Math.floor(i / C), c = i % C, color = cual === 'DFS' ? (i === aqui ? '#ff2fa0' : pila.includes(i) ? '#7a6100' : vistas.has(i) ? '#4b2a7a' : '#17121f') : n[jefe(i)] > 1 ? TONOS[jefe(i) % 8] : '#17121f'; h += `<rect x="${8 + c * w}" y="${8 + f * w}" width="${w}" height="${w}" fill="${color}"/>`; } for (let i = 0; i < N; i++) { const f = Math.floor(i / C), c = i % C; if (c === C - 1 || !abiertas.has(`${i} ${i + 1}`)) h += linea(c + 1, f, c + 1, f + 1); if (f === F - 1 || !abiertas.has(`${i} ${i + C}`)) h += linea(c, f + 1, c + 1, f + 1); } l.push({ html: svg(`0 0 ${C * w + 16} ${F * w + 16}`, h + linea(0, 0, C, 0) + linea(0, 0, 0, F), 'mapa') + operacion(`pasillos ${abiertas.size}`), frase }); };
  const abre = (a: number, b: number) => abiertas.add(`${Math.min(a, b)} ${Math.max(a, b)}`);
  if (cual === 'DFS') {
    dibuja('Todas las paredes en pie. Empezamos en la esquina de arriba.', 0); let vuelve = 0;
    while (pila.length) { const i = pila.at(-1)!, libres = vecinas(i).filter((j) => !vistas.has(j)); if (!libres.length) { pila.pop(); vuelve++; continue; } if (vuelve) { dibuja(`Callejón sin salida: retrocede ${vuelve} ${vuelve === 1 ? 'celda' : 'celdas'} hasta una con algo por cavar.`, i); vuelve = 0; } const j = libres[azar(libres.length)]; abre(i, j); vistas.add(j); pila.push(j); dibuja(`${libres.length === 1 ? 'Solo queda una vecina sin visitar' : `Hay ${libres.length} vecinas sin visitar y elige una al azar`}. Tira la pared y entra.`, j); }
    dibuja('Ya no queda ninguna celda sin visitar. El laberinto está listo.');
  } else {
    const p = [...Array(N).keys()].flatMap((i) => vecinas(i).filter((j) => j > i).map((j) => [i, j])); for (let i = p.length - 1; i > 0; i--) { const j = azar(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    dibuja('Todas las paredes en pie, y cada celda es su propia zona. Las paredes se barajan.'); let quedan = 0;
    for (const [a, b] of p) { if (jefe(a) === jefe(b)) { quedan++; continue; } padre[jefe(a)] = jefe(b); abre(a, b); dibuja(quedan ? `${quedan === 1 ? 'Una pared se queda' : `${quedan} paredes se quedan`}: a los dos lados había la misma zona. La siguiente separa dos y se tira.` : 'Esta pared separa dos zonas distintas. Se tira, y ahora son una.'); quedan = 0; }
    dibuja(`Una sola zona con las ${N} celdas y ${N - 1} pasillos.`);
  }
  return { abiertas: abiertas.size, laminas: l };
}
/* Proyecto 9: el barrio de extra/barrio.txt */
const GENTE: Record<string, [number, number]> = { ana: [45, 105], bruno: [115, 45], carla: [115, 165], diego: [185, 105], elena: [265, 105], fabio: [335, 45], gema: [335, 165], hugo: [405, 105], ivan: [60, 245], julia: [150, 245], kike: [105, 305], lola: [270, 270], mario: [370, 270] };
const AMISTADES = ['ana bruno', 'ana carla', 'bruno carla', 'bruno diego', 'carla diego', 'diego elena', 'elena fabio', 'elena gema', 'fabio gema', 'fabio hugo', 'gema hugo', 'ivan julia', 'julia kike', 'ivan kike', 'lola mario'].map((x) => x.split(' '));
export function redSocial(cual: string): Lamina[] {
  const l: Lamina[] = [], de = (a: string) => AMISTADES.filter((p) => p.includes(a)).map(([x, y]) => (x === a ? y : x)).sort();
  const dibuja = (frase: string, color: (a: string) => string, nota: (a: string) => string = () => '', viva: (a: string, b: string) => boolean = () => false) => l.push({ html: svg('0 0 450 340', AMISTADES.map(([a, b]) => `<line x1="${GENTE[a][0]}" y1="${GENTE[a][1]}" x2="${GENTE[b][0]}" y2="${GENTE[b][1]}" stroke="${viva(a, b) || viva(b, a) ? LIMA : '#6d6480'}" stroke-width="${viva(a, b) || viva(b, a) ? 5 : 2.5}"/>`).join('') + Object.entries(GENTE).map(([a, [x, y]]) => { const c = color(a); return `<circle cx="${x}" cy="${y}" r="24" fill="${c || '#1b1426'}" stroke="${VIOLETA}" stroke-width="2"/><text x="${x}" y="${y}" font-size="12" fill="${c === AMARILLO || c === LIMA || c === CELESTE ? '#141f00' : '#fff'}">${a}</text>` + (nota(a) ? `<text x="${x}" y="${y - 33}" font-size="14" fill="${AMARILLO}">${nota(a)}</text>` : ''); }).join(''), 'mapa'), frase });
  if (cual === 'Grados desde ana') {
    const lejos: Record<string, number> = { ana: 0 }; let ola = ['ana']; const pinta = (frase: string) => dibuja(frase, (a) => (a === 'ana' ? '#ff2fa0' : ola.includes(a) ? AMARILLO : a in lejos ? '#4b2a7a' : ''), (a) => (a in lejos ? String(lejos[a]) : ''));
    pinta('Ana está a 0 pasos de sí misma.');
    for (let d = 1; ; d++) { const otra = [...new Set(ola.flatMap(de))].filter((b) => !(b in lejos)); if (!otra.length) break; for (const b of otra) lejos[b] = d; ola = otra; pinta(`A ${d} ${d === 1 ? 'paso' : 'pasos'}: ${otra.join(', ')}. ${d === 1 ? 'Son sus amistades.' : 'Amistades de la ola anterior que no habían salido.'}`); }
    ola = []; pinta('Se acabó: nadie nuevo. A las cinco personas de abajo no se llega.');
  } else if (cual === 'Sugerir a ana') {
    const mias = de('ana'), puntos: Record<string, number> = {}; dibuja(`Las amistades de Ana: ${mias.join(' y ')}.`, (a) => (a === 'ana' ? '#ff2fa0' : mias.includes(a) ? CELESTE : ''));
    for (const m of mias) { for (const z of de(m)) if (z !== 'ana' && !mias.includes(z)) puntos[z] = (puntos[z] ?? 0) + 1; dibuja(`${m[0].toUpperCase() + m.slice(1)} conoce a ${de(m).join(', ')}. Ana y sus amistades no cuentan.`, (a) => (a === 'ana' ? '#ff2fa0' : a in puntos ? AMARILLO : mias.includes(a) ? CELESTE : ''), (a) => String(puntos[a] ?? ''), (a, b) => a === m && b !== 'ana'); }
    dibuja('Diego tiene 2 puntos: dos amistades en común con Ana. Es la sugerencia.', (a) => (a === 'ana' ? '#ff2fa0' : a === 'diego' ? LIMA : mias.includes(a) ? CELESTE : ''), (a) => String(puntos[a] ?? ''));
  } else {
    const jefe = Object.fromEntries(Object.keys(GENTE).map((a) => [a, a])), busca = (a: string): string => (jefe[a] === a ? a : busca(jefe[a])), TONOS = ['#4b2a7a', '#1d5a68', '#6a1e4f', '#5c5213', '#2d5c23', '#6b3a18', '#27406e', '#5a2a2a'], nombres = Object.keys(GENTE), cuantos = () => new Set(nombres.map(busca)).size, tono = (a: string) => (nombres.filter((b) => busca(b) === busca(a)).length > 1 ? TONOS[nombres.indexOf(busca(a)) % 8] : '');
    dibuja('Cada persona empieza sola: 13 grupos.', tono);
    for (const [a, b] of AMISTADES) { const x = busca(a), y = busca(b); jefe[x] = y; dibuja(x === y ? `${a} y ${b} ya estaban en el mismo grupo: no cambia nada.` : `${a} y ${b}: sus dos grupos se juntan. Quedan ${cuantos()}.`, tono, undefined, (c, d) => c === a && d === b); }
    dibuja(`${cuantos()} grupos: de 8, de 3 y de 2 personas.`, tono);
  }
  return l;
}
/* Proyecto 10: el reparto de extra/web.txt */
const WEB: [string, number, string[]][] = [['idea', 4, []], ['textos', 10, ['idea']], ['diseno', 16, ['idea']], ['fotos', 6, ['diseno']], ['maqueta', 20, ['diseno']], ['servidor', 8, ['idea']], ['datos', 12, ['servidor']], ['montar', 15, ['maqueta', 'datos', 'textos']], ['probar', 8, ['montar', 'fotos']], ['publicar', 2, ['probar']]];
export function reparto(personas: number): { fin: number; laminas: Lamina[] } {
  const horas = Object.fromEntries(WEB.map(([t, h]) => [t, h])), antes = Object.fromEntries(WEB.map(([t, , a]) => [t, a])), tarde: Record<string, number> = {}, critica = ['idea', 'diseno', 'maqueta', 'montar', 'probar', 'publicar'], l: Lamina[] = [];
  const acaba = (t: string): number => (tarde[t] ??= Math.min(65, ...WEB.filter(([, , a]) => a.includes(t)).map(([s]) => acaba(s))) - horas[t]); WEB.forEach(([t]) => acaba(t));
  const hechas: Record<string, number> = {}, turnos: { t: string; q: number; h: number }[] = [], total = personas === 1 ? 101 : 65, X = (h: number) => 34 + (h * 480) / total;
  const dibuja = (frase: string, ya: number) => l.push({ html: svg(`0 0 540 ${personas * 52 + 42}`, Array.from({ length: personas }, (_, q) => `<text x="16" y="${q * 52 + 30}" font-size="15" fill="#fff">${q + 1}</text><rect x="34" y="${q * 52 + 8}" width="480" height="44" fill="#17121f" stroke="#3a3148"/>`).join('') + turnos.map(({ t, q, h }) => { const w = X(h + horas[t]) - X(h), largo = w > t.length * 7.4, c = critica.includes(t); return `<rect x="${X(h)}" y="${q * 52 + 8}" width="${w}" height="44" fill="${c ? '#ff2fa0' : '#4b2a7a'}" stroke="#0b090f" stroke-width="2"/><text x="${X(h) + w / 2}" y="${q * 52 + 30}" font-size="11" fill="#fff"${largo ? '' : ` transform="rotate(-90 ${X(h) + w / 2} ${q * 52 + 30})"`}>${largo ? t : t.slice(0, 5)}</text>`; }).join('') + `<line x1="${X(ya)}" y1="4" x2="${X(ya)}" y2="${personas * 52 + 6}" stroke="${AMARILLO}" stroke-width="2.5"/><text x="${X(ya)}" y="${personas * 52 + 24}" font-size="13" fill="${AMARILLO}">${ya} h</text>`, 'mapa'), frase });
  dibuja('Nadie trabaja todavía. En rosa irán las tareas que no pueden retrasarse.', 0);
  let hora = 0; const libre = Array<number>(personas).fill(0), dadas = new Set<string>();
  while (dadas.size < WEB.length) {
    for (;;) { const q = libre.findIndex((h) => h <= hora), listas = WEB.map(([t]) => t).filter((t) => !dadas.has(t) && antes[t].every((a) => hechas[a] <= hora)).sort((a, b) => tarde[a] - tarde[b] || (a < b ? -1 : 1)); if (q < 0 || !listas.length) break; const t = listas[0]; dadas.add(t); turnos.push({ t, q, h: hora }); hechas[t] = libre[q] = hora + horas[t]; dibuja(`Hora ${hora}: la persona ${q + 1} coge «${t}»${listas.length > 1 ? `, la más urgente de ${listas.join(', ')}` : ', la única lista'}. Acaba en la ${hechas[t]}.`, hora); }
    const siguen = Object.values(hechas).filter((h) => h > hora); if (siguen.length) hora = Math.min(...siguen);
  }
  const fin = Math.max(...Object.values(hechas)); dibuja(personas === 1 ? `${fin} horas: con una persona, la suma de todas.` : personas === 2 ? `${fin} horas. No se puede bajar de ahí: es lo que mide la cadena rosa.` : `${fin} horas, igual que con dos. La tercera persona no acorta nada.`, fin); return { fin, laminas: l };
}
export const proyectos: Record<string, Dibujo> = {
  'pro-barras': { nombre: 'De los pasos a las barras', etiqueta: 'Algoritmo', opciones: ['seleccion', 'insercion'], hace: (o) => barras(o) },
  'pro-ruta': { nombre: 'Buscar en el barrio', etiqueta: 'Método', opciones: ['Dijkstra', 'A*'], hace: (o) => mapaRuta(o).laminas },
  'pro-reparto': { nombre: 'Quién hace qué, y cuándo', etiqueta: 'Personas', opciones: ['2', '1', '3'], hace: (o) => reparto(Number(o)).laminas },
  'pro-red': { nombre: 'Un barrio de amistades', etiqueta: 'Pregunta', opciones: ['Grados desde ana', 'Sugerir a ana', 'Los grupos'], hace: (o) => redSocial(o) },
  'pro-laberinto': { nombre: 'Cavar un laberinto', etiqueta: 'Método', opciones: ['DFS', 'Kruskal'], hace: (o) => laberinto(o).laminas },
  'pro-myers': { nombre: 'Un cambio cada vez', etiqueta: 'Palabras', opciones: ['trampa → tropas', 'casa → saca'], hace: (o) => { const [a, b] = o.split(' → '); return cuadricula(a, b).laminas; } },
};
