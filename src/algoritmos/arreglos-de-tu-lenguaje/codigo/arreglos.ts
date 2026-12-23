// @mostrar
const lista: number[] = [5, 8, 2, 6];
const ultimo = lista.at(-1);      // 6
lista.push(9);                    // 5 8 2 6 9
lista.splice(1, 0, 7);            // 5 7 8 2 6 9
lista.splice(0, 1);               // 7 8 2 6 9
const tramo = lista.slice(1, 4);  // 8 2 6
const copia = [...lista];
copia[0] = 0;                     // lista no cambia
// @fin
console.log(ultimo);
for (const x of [tramo, lista, copia]) console.log(x.join(' '));

export {};
