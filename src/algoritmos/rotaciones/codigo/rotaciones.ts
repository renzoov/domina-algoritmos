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

function rotarDerecha(n: Nodo): Nodo {
  const sube = n.izq;
  if (sube === null) return n;
  n.izq = sube.der; // el del medio cambia de padre
  sube.der = n;
  return sube; // la nueva raíz
}

function rotarIzquierda(n: Nodo): Nodo {
  const sube = n.der;
  if (sube === null) return n;
  n.der = sube.izq;
  sube.izq = n;
  return sube;
}

function preorden(n: Nodo | null): number[] {
  return n ? [n.valor, ...preorden(n.izq), ...preorden(n.der)] : [];
}
// @fin

let raiz: Nodo | null = new Nodo(6, new Nodo(4, new Nodo(2), new Nodo(5)), new Nodo(7));
console.log(preorden(raiz).join(' '));
raiz = rotarDerecha(raiz);
console.log(preorden(raiz).join(' '));
raiz = rotarIzquierda(raiz);
console.log(preorden(raiz).join(' '));

export {};
