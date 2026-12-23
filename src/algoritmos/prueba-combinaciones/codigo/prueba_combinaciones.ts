// @mostrar
function equipos(n: number, k: number): string[] {
  const hallados: string[] = [], equipo: number[] = [];
  function probar(desde: number): void {
    if (equipo.length === k) {
      hallados.push(equipo.join(''));
      return;
    }
    const faltan = k - equipo.length;
    for (let x = desde; x <= n - faltan + 1; x++) { // deja sitio para los que faltan
      equipo.push(x);
      probar(x + 1); // solo mayores que x
      equipo.pop();
    }
  }
  probar(1);
  return hallados;
}
// @fin

console.log(equipos(4, 2).join(' '));

export {};
