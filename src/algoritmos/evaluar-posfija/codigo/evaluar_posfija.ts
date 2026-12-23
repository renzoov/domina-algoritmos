// @mostrar
const OPERA: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => Math.trunc(a / b),
};

function evaluar(expresion: string): number {
  const pila: number[] = [];
  for (const pieza of expresion.split(' ')) {
    if (!(pieza in OPERA)) {
      pila.push(Number(pieza));
      continue;
    }
    const b = pila.pop()!; // el de arriba es el segundo
    const a = pila.pop()!;
    pila.push(OPERA[pieza](a, b));
  }
  return pila.pop()!;
}
// @fin

console.log(evaluar('3 4 2 * +'));
console.log(evaluar('8 2 - 3 /'));

export {};
