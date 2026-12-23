// @mostrar
function sinCuatro(n: number): number {
  let libres = 0, pegado = true; // los que ya van por debajo, y si el límite sigue valiendo
  for (const letra of String(n)) {
    const cifra = Number(letra);
    libres *= 9; // a los libres les vale cualquiera menos el 4
    if (pegado) libres += cifra > 4 ? cifra - 1 : cifra; // las menores que la del límite, sin el 4
    pegado = pegado && cifra !== 4;
  }
  return pegado ? libres + 1 : libres; // el propio límite, si no lleva ningún 4
}
// @fin

console.log(sinCuatro(2745));
console.log(sinCuatro(1000000000));

export {};
