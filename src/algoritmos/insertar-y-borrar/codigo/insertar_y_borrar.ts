import { readFileSync } from 'node:fs';

// @mostrar
function insertar(lista: number[], cantidad: number, posicion: number, valor: number): number[] {
  for (let i = cantidad; i > posicion; i--) {
    lista[i] = lista[i - 1];
  }
  lista[posicion] = valor;
  return lista;
}

function borrar(lista: number[], cantidad: number, posicion: number): number[] {
  for (let i = posicion; i < cantidad - 1; i++) {
    lista[i] = lista[i + 1];
  }
  return lista;
}
// @fin

// Cada línea trae «insertar posición valor lista» o «borrar posición lista»
for (const linea of readFileSync(0, 'utf8').trim().split('\n')) {
  const [orden, ...resto] = linea.trim().split(/\s+/);
  const [posicion, ...numeros] = resto.map(Number);
  if (orden === 'insertar') {
    const [valor, ...lista] = numeros;
    console.log(insertar([...lista, 0], lista.length, posicion, valor).join(' '));
  } else {
    console.log(borrar(numeros, numeros.length, posicion).slice(0, -1).join(' '));
  }
}
