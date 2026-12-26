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

function comun(n: Nodo | null, a: number, b: number): Nodo | null {
  if (!n || n.valor === a || n.valor === b) return n; // nada, o uno de los dos
  const izq = comun(n.izq, a, b), der = comun(n.der, a, b);
  if (izq && der) return n; // uno por cada lado: es este
  return izq ?? der; // lo que haya encontrado un lado
}
// @fin

const raiz = new Nodo(3, new Nodo(5, new Nodo(6), new Nodo(2, new Nodo(7), new Nodo(4))), new Nodo(1, new Nodo(0), new Nodo(8)));
console.log([[7, 6], [5, 4], [7, 8]].map(([a, b]) => comun(raiz, a, b)!.valor).join(' '));

export {};
