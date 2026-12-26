// @mostrar
const diferencias = (xs: number[]): number[] => xs.map((x, i) => x - (xs[i - 1] ?? 0)); // cada uno, menos el anterior

function rachas(xs: number[]): [number, number][] {
  const sale: [number, number][] = [];
  for (const x of xs) {
    const ultima = sale.at(-1);
    if (ultima?.[0] === x) ultima[1]++;
    else sale.push([x, 1]);
  }
  return sale;
}

function recupera(rs: [number, number][]): number[] { // al revés, sin perder nada
  let va = 0;
  return rs.flatMap(([d, veces]) => Array.from({ length: veces }, () => (va += d)));
}
// @fin

const fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];
console.log(rachas(fila).length);
const rs = rachas(diferencias(fila));
console.log(rs.map(([x, n]) => `${x}x${n}`).join(' '));
if (recupera(rs).join() !== fila.join()) console.log('mal');

export {};
