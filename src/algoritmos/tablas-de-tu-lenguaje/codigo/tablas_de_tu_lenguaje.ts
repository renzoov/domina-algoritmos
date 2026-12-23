// @mostrar
const edades = new Map<string, number>([['ana', 31], ['beto', 25]]);
edades.set('caro', 40);                 // agregar o cambiar
const ana = edades.get('ana');          // 31, o undefined
const falta = edades.get('zoe') ?? 0;   // 0: no está
if (edades.has('beto')) {               // preguntar
  edades.delete('beto');                // quitar
}
const cuantos = edades.size;            // 2
let suma = 0;
for (const edad of edades.values()) {   // recorrer
  suma += edad;                         // 71
}
// @fin

console.log(ana);
console.log(falta);
console.log(cuantos);
console.log(suma);

export {};
