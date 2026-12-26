// @mostrar
class Nodo {
  valor: number;
  sig: Nodo | null;
  constructor(valor: number, sig: Nodo | null = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function esPalindromo(inicio: Nodo | null): boolean {
  let lento = inicio, rapido = inicio, previo: Nodo | null = null;
  while (rapido?.sig) { // 1. el nodo del medio
    lento = lento!.sig;
    rapido = rapido.sig.sig;
  }
  while (lento) { // 2. la segunda mitad, al revés
    const proximo: Nodo | null = lento.sig;
    lento.sig = previo;
    previo = lento;
    lento = proximo;
  }
  for (; previo; previo = previo.sig, inicio = inicio!.sig) { // 3. se comparan las dos mitades
    if (previo.valor !== inicio!.valor) return false;
  }
  return true;
}
// @fin

const a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));
const b = new Nodo(1, new Nodo(2, new Nodo(3)));
console.log([a, b].map((x) => (esPalindromo(x) ? 'si' : 'no')).join(' '));

export {};
