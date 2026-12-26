// @mostrar
function diff(a: string[], b: string[]): string[] {
  // largo[i][j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
  const largo: number[][] = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      largo[i][j] = a[i] === b[j] ? 1 + largo[i + 1][j + 1] : Math.max(largo[i + 1][j], largo[i][j + 1]);
    }
  }
  let i = 0, j = 0;
  const sale: string[] = [];
  while (i < a.length || j < b.length) {
    if (i < a.length && a[i] === b[j]) {
      sale.push(`= ${a[i++]}`);
      j++;
    } else if (j === b.length || (i < a.length && largo[i + 1][j] >= largo[i][j + 1])) {
      sale.push(`- ${a[i++]}`); // quitarla no pierde nada común
    } else sale.push(`+ ${b[j++]}`);
  }
  return sale;
}
// @fin

console.log(diff('pan leche huevos cafe'.split(' '), 'pan huevos te cafe'.split(' ')).join('\n'));

export {};
