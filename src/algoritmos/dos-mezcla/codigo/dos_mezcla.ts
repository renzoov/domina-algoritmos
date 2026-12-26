// @mostrar
function mezcla(a: number[], n: number, b: number[]): void { // a tiene n datos, y detrás hueco para b
  let i = n - 1, j = b.length - 1;
  for (let k = a.length - 1; j >= 0; k--) { // desde el final, mientras quede algo en b
    a[k] = i >= 0 && a[i] > b[j] ? a[i--] : b[j--];
  }
}
// @fin

const a = [1, 4, 7, 0, 0, 0];
mezcla(a, 3, [2, 5, 6]);
console.log(a.join(' '));

export {};
