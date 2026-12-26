// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null;
  der: Nodo | null;
  constructor(valor: number, izq: Nodo | null = null, der: Nodo | null = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function desdeLaDerecha(raiz: Nodo | null): number[] {
  let nivel = raiz ? [raiz] : [];
  const sale: number[] = [];
  while (nivel.length) {
    sale.push(nivel.at(-1)!.valor); // el último del nivel tapa a los demás
    nivel = nivel.flatMap((n) => [n.izq, n.der]).filter((h) => h !== null);
  }
  return sale;
}
// @fin

console.log(desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3))).join(' '));

export {};
