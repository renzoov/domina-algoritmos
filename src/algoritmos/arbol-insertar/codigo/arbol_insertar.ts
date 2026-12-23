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

function insertar(n: Nodo | null, x: number): Nodo {
  if (n === null) return new Nodo(x); // aquí hay un hueco: es su sitio
  if (x < n.valor) n.izq = insertar(n.izq, x);
  else if (x > n.valor) n.der = insertar(n.der, x);
  return n; // si ya estaba, no cambia nada
}

function enOrden(n: Nodo | null): number[] {
  return n ? [...enOrden(n.izq), n.valor, ...enOrden(n.der)] : [];
}
// @fin

let raiz: Nodo | null = null;
raiz = insertar(raiz, 8);
raiz = insertar(raiz, 3);
raiz = insertar(raiz, 10);
raiz = insertar(raiz, 1);
raiz = insertar(raiz, 6);
raiz = insertar(raiz, 3);
console.log(enOrden(raiz).join(' '));

export {};
