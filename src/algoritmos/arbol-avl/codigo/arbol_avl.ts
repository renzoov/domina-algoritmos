// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null = null;
  der: Nodo | null = null;
  alto = 0; // se guarda para no recalcularla
  constructor(valor: number) {
    this.valor = valor;
  }
}

function alto(n: Nodo | null): number {
  return n ? n.alto : -1;
}

function medir(n: Nodo): void {
  n.alto = 1 + Math.max(alto(n.izq), alto(n.der));
}

function rotarDerecha(n: Nodo): Nodo {
  const sube = n.izq!;
  n.izq = sube.der;
  sube.der = n;
  medir(n); // primero el que baja
  medir(sube);
  return sube;
}

function rotarIzquierda(n: Nodo): Nodo {
  const sube = n.der!;
  n.der = sube.izq;
  sube.izq = n;
  medir(n);
  medir(sube);
  return sube;
}

function equilibrar(n: Nodo): Nodo {
  medir(n);
  const resta = alto(n.izq) - alto(n.der);
  if (resta > 1) { // pesa a la izquierda
    const h = n.izq!;
    if (alto(h.izq) < alto(h.der)) n.izq = rotarIzquierda(h); // era un zigzag
    return rotarDerecha(n);
  }
  if (resta < -1) { // pesa a la derecha
    const h = n.der!;
    if (alto(h.der) < alto(h.izq)) n.der = rotarDerecha(h);
    return rotarIzquierda(n);
  }
  return n;
}

function insertar(n: Nodo | null, x: number): Nodo {
  if (n === null) return new Nodo(x);
  if (x < n.valor) n.izq = insertar(n.izq, x);
  else if (x > n.valor) n.der = insertar(n.der, x);
  return equilibrar(n); // lo único nuevo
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
console.log(alto(raiz));
console.log(enOrden(raiz).join(' '));

export {};
