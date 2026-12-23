// @mostrar
interface Nodo {
  valor: number;
  siguiente: Nodo | null;
}

function invertir(inicio: Nodo | null): Nodo | null {
  let previo: Nodo | null = null;
  let nodo = inicio;
  while (nodo !== null) {
    const proximo: Nodo | null = nodo.siguiente;
    nodo.siguiente = previo;
    previo = nodo;
    nodo = proximo;
  }
  return previo;
}
// @fin

const lista = { valor: 7, siguiente: { valor: 3, siguiente: { valor: 9, siguiente: { valor: 5, siguiente: null } } } };
for (let n = invertir(lista); n; n = n.siguiente) console.log(n.valor);

export {};
