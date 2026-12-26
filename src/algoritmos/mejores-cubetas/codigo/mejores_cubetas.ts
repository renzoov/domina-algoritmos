// @mostrar
function masFrecuentes(xs: number[], k: number): number[] {
  const veces = new Map<number, number>();
  for (const x of xs) veces.set(x, (veces.get(x) ?? 0) + 1);
  const cubetas: number[][] = Array.from({ length: xs.length + 1 }, () => []); // cubetas[v]: los que salen v veces
  for (const [x, v] of veces) cubetas[v].push(x);
  const sale: number[] = [];
  for (let v = xs.length; v > 0 && sale.length < k; v--) sale.push(...cubetas[v]); // de más veces a menos
  return sale.slice(0, k);
}
// @fin

console.log(masFrecuentes([5, 3, 5, 9, 3, 5, 7], 2).join(' '));

export {};
