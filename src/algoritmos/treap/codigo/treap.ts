// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null = null;
  der: Nodo | null = null;
  prio: number;
  constructor(valor: number) {
    this.valor = valor;
    // Aquí iría Math.random(). Con esta cuenta sale siempre lo mismo
    this.prio = (valor * 40503) % 65536;
  }
}

function rotarDerecha(n: Nodo): Nodo {
  const sube = n.izq!;
  n.izq = sube.der;
  sube.der = n;
  return sube;
}

function rotarIzquierda(n: Nodo): Nodo {
  const sube = n.der!;
  n.der = sube.izq;
  sube.izq = n;
  return sube;
}

function insertar(n: Nodo | null, x: number): Nodo {
  if (n === null) return new Nodo(x);
  if (x < n.valor) {
    n.izq = insertar(n.izq, x);
    if (n.izq.prio > n.prio) return rotarDerecha(n); // el hijo manda más: sube
  } else if (x > n.valor) {
    n.der = insertar(n.der, x);
    if (n.der.prio > n.prio) return rotarIzquierda(n);
  }
  return n;
}

function altura(n: Nodo | null): number {
  return n === null ? -1 : 1 + Math.max(altura(n.izq), altura(n.der));
}

function enOrden(n: Nodo | null): number[] {
  return n ? [...enOrden(n.izq), n.valor, ...enOrden(n.der)] : [];
}
// @fin

let raiz: Nodo | null = null;
raiz = insertar(raiz, 1);
raiz = insertar(raiz, 2);
raiz = insertar(raiz, 3);
raiz = insertar(raiz, 4);
raiz = insertar(raiz, 5);
raiz = insertar(raiz, 6);
raiz = insertar(raiz, 7);
console.log(altura(raiz));
console.log(enOrden(raiz).join(' '));

export {};
