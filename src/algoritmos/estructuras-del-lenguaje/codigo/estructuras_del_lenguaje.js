// @mostrar
// Arreglo dinámico
const lista = [5, 2, 9];
lista.push(4);
lista.sort((a, b) => a - b);         // 2 4 5 9

// Pila: un arreglo, por el final
const pila = [1, 2];
const cima = pila.pop();             // 2

// Cola: un arreglo y un índice que avanza
const cola = [1, 2];
let frente = 0;
const primero = cola[frente++];      // 1

// Conjunto: sin repetidos
const distintos = new Set([1, 2, 2, 3]).size; // 3

// Mapa: de llave a valor
const mapa = new Map();
for (const palabra of ['sol', 'mar', 'sol']) {
  mapa.set(palabra, (mapa.get(palabra) ?? 0) + 1);
}
const veces = mapa.get('sol');       // 2
// @fin

console.log(lista.join(' '));
console.log(cima);
console.log(primero);
console.log(distintos);
console.log(veces);
