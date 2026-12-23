// @mostrar
function ordenar(lista: number[], tope = 100): number[] {
  const n = lista.length;
  const cubetas: number[][] = Array.from({ length: n }, () => []);
  for (const x of lista) cubetas[Math.floor((x * n) / tope)].push(x); // de 0 a n - 1
  return cubetas.flatMap((c) => c.sort((a, b) => a - b)); // son muy pocos
}
// @fin

console.log(ordenar([42, 7, 58, 31, 49, 12, 85, 37]).join(' '));

export {};
