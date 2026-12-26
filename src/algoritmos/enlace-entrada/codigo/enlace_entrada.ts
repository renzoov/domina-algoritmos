// @mostrar
class Nodo {
  valor: number;
  sig: Nodo | null;
  constructor(valor: number, sig: Nodo | null = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function entrada(inicio: Nodo): Nodo | null {
  let lento = inicio, rapido: Nodo | null = inicio;
  while (rapido?.sig) {
    lento = lento.sig!;
    rapido = rapido.sig.sig;
    if (lento === rapido) { // hay ciclo
      let otro = inicio;
      while (otro !== lento) [otro, lento] = [otro.sig!, lento.sig!]; // los dos, de uno en uno
      return otro;
    }
  }
  return null;
}
// @fin

const ultimo = new Nodo(6);
const tres = new Nodo(3, new Nodo(4, new Nodo(5, ultimo)));
ultimo.sig = tres;
console.log(entrada(new Nodo(1, new Nodo(2, tres)))!.valor);

export {};
