// @mostrar
function area(figura: [number, number][]): number {
  let doble = 0;
  let [ax, ay] = figura.at(-1)!;
  for (const [bx, by] of figura) {
    doble += ax * by - ay * bx; // el triángulo con el origen, con su signo
    [ax, ay] = [bx, by];
  }
  return Math.abs(doble) / 2;
}
// @fin

console.log(area([[0, 0], [5, 1], [3, 4], [1, 4]]));

export {};
