// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null = null;
  der: Nodo | null = null;
  roja = true; // los nuevos entran en rojo
  constructor(valor: number) {
    this.valor = valor;
  }
}

function esRoja(n: Nodo | null): boolean {
  return n !== null && n.roja; // el vacío cuenta como negro
}

function rotarIzquierda(n: Nodo): Nodo {
  const sube = n.der!;
  n.der = sube.izq;
  sube.izq = n;
  sube.roja = n.roja; // hereda el color
  n.roja = true;
  return sube;
}

function rotarDerecha(n: Nodo): Nodo {
  const sube = n.izq!;
  n.izq = sube.der;
  sube.der = n;
  sube.roja = n.roja;
  n.roja = true;
  return sube;
}

function mete(n: Nodo | null, x: number): Nodo {
  if (n === null) return new Nodo(x);
  if (x < n.valor) n.izq = mete(n.izq, x);
  else if (x > n.valor) n.der = mete(n.der, x);
  if (esRoja(n.der) && !esRoja(n.izq)) n = rotarIzquierda(n); // rojo a la derecha
  if (esRoja(n.izq) && esRoja(n.izq!.izq)) n = rotarDerecha(n); // dos rojos seguidos
  if (esRoja(n.izq) && esRoja(n.der)) {
    n.roja = true; // el rojo sube
    n.izq!.roja = n.der!.roja = false;
  }
  return n;
}

function insertar(raiz: Nodo | null, x: number): Nodo {
  const nueva = mete(raiz, x);
  nueva.roja = false; // la raíz, siempre negra
  return nueva;
}

function negros(n: Nodo | null): number { // por cualquier camino da lo mismo
  return n === null ? 0 : negros(n.izq) + (n.roja ? 0 : 1);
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
console.log(negros(raiz));
console.log(enOrden(raiz).join(' '));

export {};
