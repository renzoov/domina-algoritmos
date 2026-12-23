// @mostrar
function cuentaUnos(x: number): number { // JavaScript no lo trae hecho
  let unos = 0;
  while (x !== 0) {
    x &= x - 1; // apaga el último 1
    unos++;
  }
  return unos;
}
// @fin

console.log(cuentaUnos(44));
console.log(cuentaUnos(255));

export {};
