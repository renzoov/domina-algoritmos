// @mostrar
interface Nodo {
  valor: number;
  siguiente: Nodo | null;
}

function mitad(inicio: Nodo | null): Nodo | null {
  let lento = inicio, rapido = inicio;
  while (rapido !== null && rapido.siguiente !== null) {
    lento = lento!.siguiente;
    rapido = rapido.siguiente.siguiente;
  }
  return lento;
}

function hayCiclo(inicio: Nodo | null): boolean {
  let lento = inicio, rapido = inicio;
  while (rapido !== null && rapido.siguiente !== null) {
    lento = lento!.siguiente;
    rapido = rapido.siguiente.siguiente;
    if (lento === rapido) return true;
  }
  return false;
}
// @fin

const cinco: Nodo = { valor: 5, siguiente: null };
const tres: Nodo = { valor: 3, siguiente: { valor: 4, siguiente: cinco } };
const lista: Nodo = { valor: 1, siguiente: { valor: 2, siguiente: tres } };
console.log(mitad(lista)!.valor);
console.log(Number(hayCiclo(lista)));
cinco.siguiente = tres;
console.log(Number(hayCiclo(lista)));

export {};
