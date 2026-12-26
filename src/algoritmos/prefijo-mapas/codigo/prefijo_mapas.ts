// @mostrar
function equilibrado(bits: number[]): number {
  const primera = new Map([[0, -1]]); // el balance 0 está antes de empezar
  let balance = 0, mejor = 0;
  bits.forEach((b, i) => {
    balance += b ? 1 : -1; // uno suma, cero resta
    const antes = primera.get(balance);
    if (antes !== undefined) mejor = Math.max(mejor, i - antes);
    else primera.set(balance, i); // solo la primera vez: así sale más largo
  });
  return mejor;
}
// @fin

console.log(equilibrado([1, 0, 1, 1, 1, 0, 0]));

export {};
