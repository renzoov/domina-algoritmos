// @mostrar
function pareja(numeros: number[], objetivo: number): number[] {
  for (let i = 0; i < numeros.length; i++) {
    for (let j = i + 1; j < numeros.length; j++) { // solo hacia la derecha: sin repetir parejas
      if (numeros[i] + numeros[j] === objetivo) return [numeros[i], numeros[j]];
    }
  }
  return []; // se probaron todas: no existe
}
// @fin

const xs = [2, 9, 5, 1, 7, 4];
console.log(pareja(xs, 12).join(' '));

export {};
