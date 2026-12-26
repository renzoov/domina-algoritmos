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

function diametro(raiz: Nodo | null): number {
  let mejor = 0;
  const hondo = (n: Nodo | null): number => { // ramas hasta su hoja más lejana
    if (!n) return -1;
    const izq = hondo(n.izq) + 1, der = hondo(n.der) + 1;
    mejor = Math.max(mejor, izq + der); // el camino que gira en n
    return Math.max(izq, der); // arriba solo puede subir un lado
  };
  hondo(raiz);
  return mejor;
}
// @fin

console.log(diametro(new Nodo(1, new Nodo(2, new Nodo(4, new Nodo(6)), new Nodo(5, null, new Nodo(7))))));

export {};
