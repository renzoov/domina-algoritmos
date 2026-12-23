// @mostrar
const OPERA = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => Math.trunc(a / b),
};

function evaluar(expresion) {
  const pila = [];
  for (const pieza of expresion.split(' ')) {
    if (!(pieza in OPERA)) {
      pila.push(Number(pieza));
      continue;
    }
    const b = pila.pop(); // el de arriba es el segundo
    const a = pila.pop();
    pila.push(OPERA[pieza](a, b));
  }
  return pila.pop();
}
// @fin

console.log(evaluar('3 4 2 * +'));
console.log(evaluar('8 2 - 3 /'));
