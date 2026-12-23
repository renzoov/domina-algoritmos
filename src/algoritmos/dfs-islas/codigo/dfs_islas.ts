// @mostrar
function islas(mapa: string[]): number {
  const m = mapa.map((fila) => [...fila]); // una copia que se puede cambiar
  const inunda = (f: number, c: number): void => {
    if (m[f]?.[c] !== '#') return; // fuera del mapa, agua o ya inundada
    m[f][c] = '.';
    inunda(f - 1, c);
    inunda(f + 1, c);
    inunda(f, c - 1);
    inunda(f, c + 1);
  };
  let cuantas = 0;
  m.forEach((fila, f) => fila.forEach((x, c) => {
    if (x === '#' && m[f][c] === '#') { // tierra nueva: otra isla
      cuantas++;
      inunda(f, c);
    }
  }));
  return cuantas;
}
// @fin

const m = ['##..#', '#...#', '..#..', '##.##'];
console.log(islas(m));

export {};
