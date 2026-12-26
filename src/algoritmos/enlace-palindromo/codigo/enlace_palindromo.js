// @mostrar
class Nodo {
  constructor(valor, sig = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function esPalindromo(inicio) {
  let lento = inicio, rapido = inicio, previo = null;
  while (rapido?.sig) { // 1. el nodo del medio
    lento = lento.sig;
    rapido = rapido.sig.sig;
  }
  while (lento) [lento.sig, previo, lento] = [previo, lento, lento.sig]; // 2. la segunda mitad, al revés
  for (; previo; previo = previo.sig, inicio = inicio.sig) { // 3. se comparan las dos mitades
    if (previo.valor !== inicio.valor) return false;
  }
  return true;
}
// @fin

const a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));
const b = new Nodo(1, new Nodo(2, new Nodo(3)));
console.log([a, b].map((x) => (esPalindromo(x) ? 'si' : 'no')).join(' '));
