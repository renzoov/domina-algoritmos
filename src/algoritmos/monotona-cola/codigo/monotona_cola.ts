// @mostrar
function maximos(xs: number[], k: number): number[] {
  const cola: number[] = [], sale: number[] = []; // posiciones, de mayor a menor valor
  let frente = 0; // en vez de shift, que mueve todo
  xs.forEach((x, i) => {
    while (cola.length > frente && xs[cola.at(-1)!] <= x) cola.pop(); // nunca más será el mayor
    cola.push(i);
    if (cola[frente] === i - k) frente++; // el mayor ha salido de la ventana
    if (i >= k - 1) sale.push(xs[cola[frente]]); // el mayor está siempre delante
  });
  return sale;
}
// @fin

console.log(maximos([4, 2, 1, 5, 3, 2, 1], 3).join(' '));

export {};
