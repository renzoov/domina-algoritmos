// @mostrar
function esPotencia(x: number): boolean {
  return x > 0 && (x & (x - 1)) === 0; // un solo 1
}

function siguiente(x: number): number { // la menor potencia de dos que llega a x
  let p = 1;
  while (p < x) p *= 2; // con << se rompería a partir de 2 elevado a 31
  return p;
}
// @fin

console.log(esPotencia(64) ? 'si' : 'no');
console.log(esPotencia(40) ? 'si' : 'no');
console.log(siguiente(40));

export {};
