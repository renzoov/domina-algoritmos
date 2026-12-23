// @mostrar
function invertir(inicio) {
  let previo = null;
  let nodo = inicio;
  while (nodo !== null) {
    const proximo = nodo.siguiente;
    nodo.siguiente = previo;
    previo = nodo;
    nodo = proximo;
  }
  return previo;
}
// @fin

const lista = { valor: 7, siguiente: { valor: 3, siguiente: { valor: 9, siguiente: { valor: 5, siguiente: null } } } };
for (let n = invertir(lista); n; n = n.siguiente) console.log(n.valor);
