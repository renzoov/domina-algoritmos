// @mostrar
function mitades(xs: number[]): boolean {
  const total = xs.reduce((a, b) => a + b, 0);
  if (total % 2) return false; // impar: imposible
  const meta = total / 2;
  const sePuede = [true, ...Array(meta).fill(false)]; // al principio, solo la suma 0
  for (const x of xs) {
    for (let s = meta; s >= x; s--) { // de derecha a izquierda
      if (sePuede[s - x]) sePuede[s] = true;
    }
  }
  return sePuede[meta];
}
// @fin

const xs = [7, 5, 4, 2];
const ys = [7, 5, 4];
console.log(mitades(xs) ? 'si' : 'no');
console.log(mitades(ys) ? 'si' : 'no');

export {};
