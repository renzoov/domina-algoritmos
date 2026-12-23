// @mostrar
function une(ratos: number[][]): string[] {
  const unidos: number[][] = [];
  for (const [inicio, fin] of [...ratos].sort((a, b) => a[0] - b[0])) { // por su inicio
    const ultimo = unidos[unidos.length - 1];
    if (ultimo && inicio <= ultimo[1]) ultimo[1] = Math.max(ultimo[1], fin); // se pega al último
    else unidos.push([inicio, fin]); // hay un hueco: rato nuevo
  }
  return unidos.map(([a, b]) => `${a}-${b}`);
}
// @fin

const xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]];
console.log(une(xs).join(' '));

export {};
