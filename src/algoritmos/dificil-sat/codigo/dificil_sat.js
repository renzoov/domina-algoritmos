// @mostrar
const cumple = (formula, valores) => // cada grupo necesita al menos un acierto
  formula.every((grupo) => grupo.some((x) => valores[Math.abs(x) - 1] === x > 0));

function resuelve(n, formula) {
  for (let m = 0; m < 2 ** n; m++) { // todas las combinaciones de sí y no
    const valores = Array.from({ length: n }, (_, i) => ((m >> i) & 1) === 1);
    if (cumple(formula, valores)) return valores;
  }
  return null;
}
// @fin

console.log(resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]]).map(Number).join(' '));
console.log(resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) ? 'si' : 'no');
