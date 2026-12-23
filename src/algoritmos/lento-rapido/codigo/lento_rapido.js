// @mostrar
function mitad(inicio) {
  let lento = inicio, rapido = inicio;
  while (rapido !== null && rapido.siguiente !== null) {
    lento = lento.siguiente;
    rapido = rapido.siguiente.siguiente;
  }
  return lento;
}

function hayCiclo(inicio) {
  let lento = inicio, rapido = inicio;
  while (rapido !== null && rapido.siguiente !== null) {
    lento = lento.siguiente;
    rapido = rapido.siguiente.siguiente;
    if (lento === rapido) return true;
  }
  return false;
}
// @fin

const cinco = { valor: 5, siguiente: null };
const tres = { valor: 3, siguiente: { valor: 4, siguiente: cinco } };
const lista = { valor: 1, siguiente: { valor: 2, siguiente: tres } };
console.log(mitad(lista).valor);
console.log(Number(hayCiclo(lista)));
cinco.siguiente = tres;
console.log(Number(hayCiclo(lista)));
