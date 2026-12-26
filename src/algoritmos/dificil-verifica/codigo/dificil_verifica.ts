// @mostrar
const comprueba = (numeros: number[], grupo: number[], objetivo: number): boolean => // rápido: una pasada
  grupo.reduce((s, i) => s + numeros[i], 0) === objetivo;

function busca(numeros: number[], objetivo: number): [number[] | null, number] { // lento: hasta 2^n grupos
  for (let m = 0; m < 2 ** numeros.length; m++) { // cada número en binario es un grupo
    const grupo = [...numeros.keys()].filter((i) => (m >> i) & 1);
    if (comprueba(numeros, grupo, objetivo)) return [grupo, m + 1];
  }
  return [null, 2 ** numeros.length];
}
// @fin

const xs = [14, 23, 8, 31, 17, 42, 5, 29];
const [grupo, probados] = busca(xs, 130);
console.log(grupo!.map((i) => xs[i]).join(' '));
console.log(probados);
console.log(comprueba(xs, grupo!, 130) ? 'si' : 'no');

export {};
