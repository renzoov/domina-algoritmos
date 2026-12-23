// @mostrar
function palindromo(s: string): number {
  const n = s.length;
  const d: number[][] = Array.from({ length: n }, () => Array(n).fill(0)); // d[i][j]: el mejor entre i y j
  for (let i = n - 1; i >= 0; i--) { // de abajo arriba: lo de dentro ya está
    d[i][i] = 1;
    for (let j = i + 1; j < n; j++) {
      if (s[i] === s[j]) d[i][j] = d[i + 1][j - 1] + 2; // los dos extremos sirven
      else d[i][j] = Math.max(d[i + 1][j], d[i][j - 1]); // sobra uno
    }
  }
  return d[0][n - 1];
}
// @fin

console.log(palindromo('CARACOL'));

export {};
