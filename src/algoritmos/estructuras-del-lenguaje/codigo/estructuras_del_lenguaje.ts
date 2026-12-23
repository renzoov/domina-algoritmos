// @mostrar
// Arreglo dinámico
const lista: number[] = [5, 2, 9];
lista.push(4);
lista.sort((a, b) => a - b);         // 2 4 5 9

// Pila: pop puede dar undefined
const pila: number[] = [1, 2];
const cima: number | undefined = pila.pop(); // 2

// Cola: un arreglo y un índice que avanza
const cola: number[] = [1, 2];
let frente = 0;
const primero: number = cola[frente++]; // 1

// Conjunto: sin repetidos
const distintos: number = new Set<number>([1, 2, 2, 3]).size; // 3

// Mapa: de llave a valor
const mapa = new Map<string, number>();
for (const palabra of ['sol', 'mar', 'sol']) {
  mapa.set(palabra, (mapa.get(palabra) ?? 0) + 1);
}
const veces = mapa.get('sol');       // 2, o undefined
// @fin

console.log(lista.join(' '));
console.log(cima);
console.log(primero);
console.log(distintos);
console.log(veces);

export {};
