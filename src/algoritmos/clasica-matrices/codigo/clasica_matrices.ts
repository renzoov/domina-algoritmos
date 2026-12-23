// @mostrar
function menosCuentas(lados: number[]): number { // la matriz i mide lados[i] × lados[i + 1]
  const n = lados.length - 1;
  const d: number[][] = Array.from({ length: n }, () => Array(n).fill(0)); // d[i][j]: multiplicar de la i a la j
  for (let largo = 2; largo <= n; largo++) { // primero los tramos cortos
    for (let i = 0; i + largo <= n; i++) {
      const j = i + largo - 1;
      d[i][j] = Infinity;
      for (let k = i; k < j; k++) { // k: dónde va la última multiplicación
        const cuentas = d[i][k] + d[k + 1][j] + lados[i] * lados[k + 1] * lados[j + 1];
        d[i][j] = Math.min(d[i][j], cuentas);
      }
    }
  }
  return d[0][n - 1];
}
// @fin

const ls = [10, 20, 5, 30, 6];
console.log(menosCuentas(ls));

export {};
