// @mostrar
function siguienteMayor(xs: number[]): number[] {
  const sale: number[] = Array(xs.length).fill(-1); // -1: no hay ninguno
  const esperan: number[] = []; // posiciones que aún no lo han encontrado
  xs.forEach((x, i) => {
    while (esperan.length && xs[esperan.at(-1)!] < x) sale[esperan.pop()!] = x; // x es la respuesta que esperaba
    esperan.push(i);
  });
  return sale;
}
// @fin

console.log(siguienteMayor([2, 1, 5, 3, 4]).join(' '));

export {};
