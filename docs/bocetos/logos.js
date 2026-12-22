// Logos en matriz de puntos: cada cifra es un color de la paleta (1 a 4) y el punto es una luz apagada.
const LOGOS = [
  ['Escalera', 'Datos ya ordenados, de menor a mayor. Es el del boceto.', ['....1', '...11', '..111', '.1111', '11111']],
  ['Letra A', 'La A de algoritmos, con el travesaño encendido en otro color.', ['.111.', '1...1', '1...1', '12221', '1...1', '1...1']],
  ['Árbol', 'Un árbol binario: cada nivel duplica al anterior.', ['...1...', '.......', '.3...3.', '.......', '2.2.2.2']],
  ['Mitades', 'Búsqueda binaria: 7 datos, luego 3, luego 1.', ['2222222', '.......', '..333..', '.......', '...1...']],
  ['Intercambio', 'Dos flechas opuestas: el gesto de casi todo ordenamiento.', ['...1..', '11111.', '...1..', '..3...', '.33333', '..3...']],
  ['Camino', 'Una ruta que rodea los obstáculos de la cuadrícula.', ['3.111', '1.1.1', '1.1.1', '1.1.1', '111.2']],
  ['Espiral', 'El recorrido en espiral de una matriz, un clásico de entrevista.', ['1111111', '1.....1', '1.111.1', '1.1.3.1', '1.1...1', '1.11111', '1......']],
  ['O grande', 'La O de O(n), con un dato que la recorre.', ['.1111.', '1....1', '1....1', '1....3', '1....1', '.1111.']],
  ['Mezcla', 'Dos mitades ordenadas que se intercalan en una sola.', ['....2', '...12', '..212', '.1212', '21212']],
  ['Corchetes', 'Un arreglo con un dato dentro.', ['11...11', '1.....1', '1..3..1', '1.333.1', '1..3..1', '1.....1', '11...11']],
];
const PALETAS = [
  ['A', 'Rojo original', '#ff4b2b', '#ffffff', '#ffb02e', '#9fd6ff', '#2a0500', 'Casi igual a domina-arquitectura'],
  ['B', 'Lima eléctrica', '#d2ff3c', '#ff6f59', '#6fd3ff', '#ffffff', '#1a2200', 'Lima, coral y celeste'],
  ['C', 'Azul cobalto', '#5b86ff', '#ffd83d', '#ff7466', '#7af0c8', '#020c2e', 'Azul, amarillo y coral'],
  ['D', 'Rosa chicle', '#ff6fae', '#ffe04f', '#66d9ff', '#b9f56b', '#33000f', 'Rosa, amarillo y celeste'],
  ['E', 'Amarillo tablero', '#ffd60a', '#ff6242', '#62c9ff', '#ffffff', '#241c00', 'Amarillo, bermellón y celeste'],
  ['F', 'Turquesa', '#22e3c6', '#ff8262', '#ffe169', '#b3adff', '#002420', 'Turquesa, coral y crema'],
];
function dibujaLogo(m, { apagados = true, anima = false } = {}) {
  const w = m[0].length, h = m.length, L = Math.max(w, h), ox = (L - w) / 2, oy = (L - h) / 2; let s = '', k = 0;
  for (let x = 0; x < w; x++) for (let y = h - 1; y >= 0; y--) {
    const c = m[y][x], cx = ox + x + 0.5, cy = oy + y + 0.5;
    if (c === '.') { if (apagados) s += `<circle cx="${cx}" cy="${cy}" r=".15" fill="#fff" opacity=".3"/>`; }
    else s += `<circle cx="${cx}" cy="${cy}" r=".45" style="fill:var(--a${c})${anima ? `;animation-delay:${k++ * 45}ms` : ''}"${anima ? ' class="luz"' : ''}/>`;
  }
  return `<svg viewBox="0 0 ${L} ${L}" aria-hidden="true">${s}</svg>`;
}
function ponPaleta(p) { ['--a1', '--a2', '--a3', '--a4', '--sobre'].forEach((v, i) => document.documentElement.style.setProperty(v, p[i + 2])); }
