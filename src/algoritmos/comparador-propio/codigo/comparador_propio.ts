// @mostrar
// Negativo: a va antes. Positivo: b va antes. Cero: empatan
function deMayorAMenor(lista: number[]): number[] {
  return lista.toSorted((a, b) => b - a);
}

function porLargo(palabras: string[]): string[] {
  return palabras.toSorted((a, b) => a.length - b.length);
}
// @fin

console.log(deMayorAMenor([10, 9, 1, 25]).join(' '));
console.log(porLargo(['pera', 'uva', 'sandia', 'melon']).join(' '));

export {};
