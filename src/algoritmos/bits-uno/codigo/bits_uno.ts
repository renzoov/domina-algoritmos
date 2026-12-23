// @mostrar
function unBit(x: number, p: number): number[] {
  return [
    (x >> p) & 1, // consultar: 0 o 1
    x | (1 << p), // encender
    x & ~(1 << p), // apagar
    x ^ (1 << p), // cambiar
  ];
}
// @fin

console.log(unBit(42, 3).join(' '));
console.log(unBit(42, 2).join(' '));

export {};
