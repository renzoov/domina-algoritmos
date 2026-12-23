// @mostrar
function medir(tarea: () => void, veces: number): number {
  let mejor = Infinity;
  for (let i = 0; i < veces; i++) {
    const inicio = performance.now();
    tarea();
    mejor = Math.min(mejor, performance.now() - inicio);
  }
  return mejor;
}
// @fin

let total = 0;
const tiempo = medir(() => { for (let i = 0; i < 100_000; i++) total += i; }, 5);
console.log(tiempo >= 0 && tiempo < 10_000 ? 'medido' : 'error');
