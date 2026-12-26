// @mostrar
function porFrecuencia(texto: string): string {
  const veces = new Map<string, number>();
  for (const c of texto) veces.set(c, (veces.get(c) ?? 0) + 1); // la primera vez, desde 0
  const pares = [...veces].sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)); // más veces primero; si empatan, por letra
  return pares.map(([c, n]) => c + n).join(' ');
}
// @fin

console.log(porFrecuencia('banana'));

export {};
