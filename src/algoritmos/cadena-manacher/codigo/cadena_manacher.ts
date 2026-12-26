// @mostrar
function palindromoMasLargo(texto: string): string {
  const t = `|${[...texto].join('|')}|`; // con separadores, todos tienen una letra en el centro
  const r: number[] = Array(t.length).fill(0); // r[i]: cuánto crece desde i hacia cada lado
  let centro = 0, der = 0, m = 0; // centro y der: el palíndromo que llega más a la derecha
  for (let i = 0; i < t.length; i++) {
    if (i < der) r[i] = Math.min(der - i, r[2 * centro - i]); // lo que dice su espejo
    while (i - r[i] > 0 && i + r[i] + 1 < t.length && t[i - r[i] - 1] === t[i + r[i] + 1]) r[i]++;
    if (i + r[i] > der) { centro = i; der = i + r[i]; }
    if (r[i] > r[m]) m = i; // el mejor hasta ahora
  }
  return texto.slice((m - r[m]) / 2, (m + r[m]) / 2);
}
// @fin

console.log(palindromoMasLargo('bananas'));
console.log(palindromoMasLargo('xnoonz'));

export {};
